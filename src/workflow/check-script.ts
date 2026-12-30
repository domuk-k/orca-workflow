import { parse } from "@babel/parser";
import type * as t from "@babel/types";
import { MetaRefused, readMeta } from "./meta-literal";
import { type AgentOptions, hostNames, type WorkflowMeta } from "./script-api";

type Finding = {
  severity: "error" | "warning";
  rule: RuleId;
  line: number;
  column: number;
  message: string;
  fix: string;
};

/**
 * A static picture of the script, read without running it. Steps are call sites in source order,
 * with calls into helper functions of the same file followed. It cannot know how many copies a
 * `map` or a loop makes (`repeated` only says "more than one, maybe"), which branch of an `if`
 * runs (both appear), or a label built from run-time values (its `${…}` parts stay as source text;
 * a label that is not a literal or a template is `null`). Steps before the first `phase()` sit
 * under a phase titled "".
 */
type Outline = {
  phases: { title: string; line: number; steps: OutlineStep[] }[];
};
type OutlineStep = {
  kind: "agent" | "command";
  label: string | null;
  line: number;
  parallel: boolean;
  repeated: boolean;
  hasSchema: boolean;
};
/**
 * Whether a run of this script can continue after a crash. A resumed run re-executes the script
 * and must make the same calls, so in the first release a script that calls `exec` or `fetch`
 * cannot be resumed. `blockers` are those call sites, with calls into helper functions followed.
 */
export type Resume = {
  supported: boolean;
  blockers: { line: number; column: number; call: "exec" | "fetch" }[];
};
export type CheckReport = {
  ok: boolean;
  meta: WorkflowMeta | null;
  findings: Finding[];
  outline: Outline;
  resume: Resume;
};

type Severity = Finding["severity"];
export const rules = {
  parse: ["error", "The file is not valid JavaScript or TypeScript."],
  "meta-first": [
    "error",
    "The first statement is not `export const meta = { … }`.",
  ],
  "meta-literal": [
    "error",
    "`meta` holds something other than plain literals.",
  ],
  "meta-name": ["error", "`meta.name` is missing or not a non-empty string."],
  "meta-description": ["error", "`meta.description` is not a string."],
  "meta-input": [
    "error",
    "`meta.input` is not a JSON Schema of `type: object`.",
  ],
  "meta-unknown-key": ["warning", "`meta` has a key the host does not read."],
  "retired-host-name": [
    "error",
    "The script uses a host function this host does not provide.",
  ],
  "module-load": [
    "error",
    "The script loads a module (`import`, `require`, `createRequire`).",
  ],
  "agent-prompt": [
    "error",
    "`agent()` has no prompt, or its prompt is not text.",
  ],
  "parallel-job": [
    "error",
    "`parallel()` gets something that is not a function, so the work starts before `parallel` sees it.",
  ],
  "missing-await": [
    "error",
    "A call that starts work is used as a value without `await`.",
  ],
  "no-return": ["error", "The top level does not end with `return`."],
  "agent-label": ["warning", "`agent()` has no `label`."],
  "agent-option": ["warning", "`agent()` gets an option the host ignores."],
  "duplicate-label": ["warning", "Two steps outside a loop share one label."],
  "reply-without-schema": [
    "warning",
    "An agent's reply is read by property but the agent has no `schema`.",
  ],
  nondeterminism: [
    "error",
    "`Date.now()`, `new Date()` or `Math.random()` makes a resumed run call differently.",
  ],
  "parallel-null": [
    "warning",
    '`parallel()` results are read without a null check and without `minOk: "all"`.',
  ],
  "exec-shell-template": [
    "warning",
    "`exec()` runs a shell string built from a template with values in it.",
  ],
} as const satisfies Record<string, readonly [Severity, string]>;
export type RuleId = keyof typeof rules;

const retired: Record<string, string> = {
  pipeline:
    "run the stages one after another with `await` inside each job of `parallel(items.map((item) => async () => { … }))`",
  budget:
    "remove it and bound loops and fan-outs with fixed counts; this host keeps no budget",
  workflow:
    "copy the other workflow's steps into this file; a workflow cannot start another one here",
  validate: "remove it; the host checks the script before it runs",
  checkpoint:
    "remove it; this host cannot pause for a person, so end the run with the draft and start a second workflow with the approved input",
};

const agentOptions: Record<keyof AgentOptions, true> = {
  label: true,
  schema: true,
  agent: true,
  model: true,
  effort: true,
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const metaFields: {
  [K in keyof WorkflowMeta]-?: {
    rule: RuleId;
    required: boolean;
    valid: (value: unknown) => boolean;
    message: string;
    fix: string;
  };
} = {
  name: {
    rule: "meta-name",
    required: true,
    valid: (value) => typeof value === "string" && value.trim() !== "",
    message: "`meta.name` is missing or is not a non-empty string.",
    fix: 'Give `meta` a `name` string such as `name: "review-changes"`.',
  },
  description: {
    rule: "meta-description",
    required: false,
    valid: (value) => typeof value === "string",
    message: "`meta.description` is not a string.",
    fix: "Make `description` one sentence in a string, or remove it.",
  },
  input: {
    rule: "meta-input",
    required: false,
    valid: (value) => isRecord(value) && value.type === "object",
    message:
      '`meta.input` is not a JSON Schema object with `type: "object"`, so the panel cannot build a form from it.',
    fix: 'Write `input: { type: "object", properties: { … }, required: [ … ] }`.',
  },
};

const workStarters = new Set(["agent", "parallel", "exec", "fetch"]);
const arrayMethods = new Set([
  "map",
  "flatMap",
  "forEach",
  "filter",
  "some",
  "every",
  "find",
  "findIndex",
  "reduce",
]);
const promiseMethods = new Set(["then", "catch", "finally"]);

type Call = t.CallExpression | t.OptionalCallExpression;
type Helper =
  | t.FunctionDeclaration
  | t.ArrowFunctionExpression
  | t.FunctionExpression;
type Binding = { node: t.Node | undefined; env: Env };

function children(node: t.Node, visit: (child: t.Node) => void) {
  const child = (value: unknown) => {
    if (
      value &&
      typeof value === "object" &&
      "type" in value &&
      typeof value.type === "string"
    )
      visit(value as t.Node);
  };
  for (const value of Object.values(node)) {
    if (Array.isArray(value)) value.forEach(child);
    else child(value);
  }
}
type Env = Map<string, Binding>;
type Frame = {
  env: Env;
  parallel: boolean;
  repeated: boolean;
  site: t.Node | undefined;
  stack: string[];
  blockers?: Set<Call>;
};
type Phase = Outline["phases"][number];

const unwrap = (node: t.Node): t.Node =>
  node.type === "ParenthesizedExpression" ? unwrap(node.expression) : node;
const isFunction = (node: t.Node) =>
  node.type === "ArrowFunctionExpression" || node.type === "FunctionExpression";
const isFunctionLike = (node: t.Node) =>
  isFunction(node) ||
  node.type === "FunctionDeclaration" ||
  node.type === "ObjectMethod" ||
  node.type === "ClassMethod" ||
  node.type === "ClassPrivateMethod";
const isCall = (node: t.Node) =>
  node.type === "CallExpression" || node.type === "OptionalCallExpression";
const isLoop = (node: t.Node) =>
  node.type === "ForStatement" ||
  node.type === "ForOfStatement" ||
  node.type === "ForInStatement" ||
  node.type === "WhileStatement" ||
  node.type === "DoWhileStatement";
const isMember = (node: t.Node) =>
  node.type === "MemberExpression" || node.type === "OptionalMemberExpression";
const memberName = (node: t.Node) =>
  isMember(node) && !node.computed && node.property.type === "Identifier"
    ? node.property.name
    : undefined;
const calleeName = (call: Call | t.NewExpression) => {
  const target = unwrap(call.callee);
  return target.type === "Identifier" ? target.name : undefined;
};
const propName = (p: t.ObjectExpression["properties"][number]) => {
  if (p.type === "SpreadElement" || p.computed) return;
  if (p.key.type === "Identifier") return p.key.name;
  if (p.key.type === "StringLiteral") return p.key.value;
};
const prop = (object: t.ObjectExpression | undefined, key: string) => {
  const found = object?.properties.find((p) => propName(p) === key);
  return found?.type === "ObjectProperty" ? found.value : undefined;
};
const objectArg = (node: t.Node | undefined) => {
  const value = node && unwrap(node);
  return value?.type === "ObjectExpression" ? value : undefined;
};
const exits = (s: t.Statement | null | undefined): boolean =>
  !!s &&
  (s.type === "ReturnStatement" ||
    s.type === "ThrowStatement" ||
    (s.type === "BlockStatement" && exits(s.body.at(-1))) ||
    (s.type === "IfStatement" && exits(s.consequent) && exits(s.alternate)));
const bindingNames = (n: t.Node | null): string[] => {
  if (!n) return [];
  switch (n.type) {
    case "Identifier":
      return [n.name];
    case "RestElement":
      return bindingNames(n.argument);
    case "AssignmentPattern":
      return bindingNames(n.left);
    case "ArrayPattern":
      return n.elements.flatMap(bindingNames);
    case "ObjectPattern":
      return n.properties.flatMap((p) =>
        bindingNames(p.type === "ObjectProperty" ? p.value : p),
      );
    default:
      return [];
  }
};
export function checkScript(source: string, fileName: string): CheckReport {
  const findings: Finding[] = [];
  const at = (node: t.Node) => ({
    line: node.loc?.start.line ?? 1,
    column: (node.loc?.start.column ?? 0) + 1,
  });
  const raw = (n: t.Node) => source.slice(n.start ?? 0, n.end ?? 0);
  const add = (rule: RuleId, node: t.Node, message: string, fix: string) =>
    findings.push({
      severity: rules[rule][0],
      rule,
      ...at(node),
      message,
      fix,
    });
  const report = (
    meta: WorkflowMeta | null,
    phases: Phase[],
    blockers: Resume["blockers"],
  ): CheckReport => ({
    ok: !findings.some((f) => f.severity === "error"),
    meta,
    findings: findings.sort((a, b) => a.line - b.line || a.column - b.column),
    outline: { phases },
    resume: {
      supported:
        blockers.length === 0 && findings.every((f) => f.rule !== "parse"),
      blockers: blockers.sort((a, b) => a.line - b.line || a.column - b.column),
    },
  });

  let sf: t.Program;
  try {
    sf = parse(source, {
      sourceFilename: fileName,
      sourceType: "script",
      allowImportExportEverywhere: true,
      allowAwaitOutsideFunction: true,
      allowNewTargetOutsideFunction: true,
      plugins: ["typescript"],
      allowReturnOutsideFunction: true,
      createParenthesizedExpressions: true,
      attachComment: false,
      createImportExpressions: true,
    }).program;
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    const loc = (
      error as SyntaxError & { loc?: { line: number; column: number } }
    ).loc;
    findings.push({
      severity: "error",
      rule: "parse",
      line: loc?.line ?? 1,
      column: (loc?.column ?? 0) + 1,
      message: error.message.replace(/ \(\d+:\d+\)$/, "."),
      fix: "Correct the syntax at this position.",
    });
    return report(null, [], []);
  }
  const parents = new WeakMap<t.Node, t.Node>();
  const parent = (n: t.Node) => parents.get(n) ?? sf;
  const helpers = new Map<string, Helper>();
  const declared = new Set<string>();
  const refs = new Map<string, t.Identifier[]>();
  const prewalk = (node: t.Node): void => {
    if (node.type === "FunctionDeclaration" && node.id)
      helpers.set(node.id.name, node);
    if (node.type === "VariableDeclarator") {
      for (const name of bindingNames(node.id)) declared.add(name);
      if (node.id.type === "Identifier" && node.init && isFunction(node.init))
        helpers.set(node.id.name, node.init);
    }
    if (node.type === "CatchClause" && node.param)
      for (const name of bindingNames(node.param)) declared.add(name);
    if (isFunctionLike(node)) {
      if ("id" in node && node.id) declared.add(node.id.name);
      for (const param of node.params)
        for (const name of bindingNames(param)) declared.add(name);
    }
    if (node.type === "ClassDeclaration" && node.id) declared.add(node.id.name);
    if (node.type === "Identifier") {
      const p = parent(node);
      if (
        !(isMember(p) && p.property === node && !p.computed) &&
        !("key" in p && p.key === node) &&
        !("id" in p && p.id === node)
      ) {
        const list = refs.get(node.name) ?? [];
        list.push(node);
        refs.set(node.name, list);
      }
    }
    children(node, (child) => {
      parents.set(child, node);
      prewalk(child);
    });
  };
  prewalk(sf);

  // A helper starts work when it is async or calls something that does.
  const working = new Set<string>(workStarters);
  const callsWork = (fn: Helper): boolean => {
    let found = false;
    const look = (n: t.Node): void => {
      if (isCall(n) && working.has(calleeName(n) ?? "")) found = true;
      if (!found) children(n, look);
    };
    if (fn.body) look(fn.body);
    return found;
  };
  for (let changed = true; changed; ) {
    changed = false;
    for (const [name, fn] of helpers) {
      if (!working.has(name) && (fn.async || callsWork(fn))) {
        working.add(name);
        changed = true;
      }
    }
  }
  const startsWork = (node: t.Node) => {
    const n = unwrap(node);
    const name = isCall(n) ? calleeName(n) : undefined;
    return name !== undefined && working.has(name) && !declaredHost(name);
  };
  const declaredHost = (name: string) =>
    workStarters.has(name) && helpers.has(name);
  const refsOf = (name: string, within: t.Node) =>
    (refs.get(name) ?? []).filter(
      (r) =>
        (r.start ?? 0) >= (within.start ?? 0) &&
        (r.end ?? 0) <= (within.end ?? 0),
    );

  // --- meta ---
  let meta: WorkflowMeta | null = null;
  const first = sf.directives[0] ?? sf.body[0];
  const declaration =
    first?.type === "ExportNamedDeclaration" ? first.declaration : undefined;
  const only =
    declaration?.type === "VariableDeclaration" &&
    declaration.kind === "const" &&
    declaration.declarations.length === 1
      ? declaration.declarations[0]
      : undefined;
  const metaDecl =
    only?.id.type === "Identifier" && only.id.name === "meta"
      ? only
      : undefined;
  if (!metaDecl?.init) {
    add(
      "meta-first",
      first ?? sf,
      "The first statement is not `export const meta = { … }`, so the host cannot read the workflow's name and input.",
      'Start the file with `export const meta = { name: "…", description: "…" };`.',
    );
  } else {
    let value: unknown;
    try {
      value = readMeta(source).meta;
    } catch (error) {
      if (!(error instanceof MetaRefused)) throw error;
      const start = at(metaDecl.init);
      findings.push({
        rule: "meta-literal",
        severity: "error",
        line: error.line ?? start.line,
        column: error.column ?? start.column,
        message: rules["meta-literal"][1],
        fix: "Write the value out as a string, number, boolean, null, array or object literal.",
      });
    }
    const object = objectArg(metaDecl.init);
    if (value !== undefined && !isRecord(value)) {
      add(
        "meta-literal",
        metaDecl.init,
        "`meta` is not an object literal.",
        'Write `export const meta = { name: "…" };`.',
      );
    } else if (isRecord(value) && object) {
      let valid = true;
      for (const [key, field] of Object.entries(metaFields)) {
        const present = key in value;
        if (present ? field.valid(value[key]) : !field.required) continue;
        valid = false;
        add(field.rule, prop(object, key) ?? object, field.message, field.fix);
      }
      for (const p of object.properties) {
        const key = propName(p);
        if (key === undefined || key in metaFields) continue;
        add(
          "meta-unknown-key",
          p,
          `\`meta.${key}\` is not read by the host.`,
          `Remove \`${key}\`; \`meta\` takes ${Object.keys(metaFields).join(", ")}.`,
        );
      }
      if (valid) meta = value as WorkflowMeta;
    }
  }

  // --- rules ---

  const isValueUse = (node: t.Node): boolean => {
    let n = node;
    while (parent(n).type === "ParenthesizedExpression") n = parent(n);
    const p = parent(n);
    if (isMember(p) && p.object === n)
      return !promiseMethods.has(memberName(p) ?? "");
    if (p.type === "AssignmentExpression")
      return !(p.operator === "=" && p.left === n);
    return (
      p.type === "LogicalExpression" ||
      p.type === "BinaryExpression" ||
      p.type === "TemplateLiteral" ||
      p.type === "SpreadElement" ||
      p.type === "ObjectProperty"
    );
  };
  const resultOf = (call: Call) => {
    let n: t.Node = call;
    while (
      parent(n).type === "ParenthesizedExpression" ||
      parent(n).type === "AwaitExpression"
    )
      n = parent(n);
    const decl = parent(n);
    return {
      node: n,
      decl: decl.type === "VariableDeclarator" ? decl : undefined,
    };
  };
  const readsProperty = (n: t.Node, optionalOk: boolean) => {
    const p = parent(n);
    return isMember(p) && p.object === n && !(optionalOk && p.optional);
  };
  // Known limit: guards are matched by expression text, not data flow, so a guard on `rs[i]` still
  // counts after `i` changes. That is enough for the guards scripts write; a real data-flow analysis
  // would lift it.
  const same = (a: t.Node, b: t.Node) =>
    raw(unwrap(a)).replace(/\s+/g, "") === raw(unwrap(b)).replace(/\s+/g, "");

  const nullish = (e: t.Node) =>
    e.type === "NullLiteral" ||
    (e.type === "Identifier" && e.name === "undefined");
  const rulesOut = (cond: t.Node, x: t.Node, when: boolean): boolean => {
    const c = unwrap(cond);
    if (same(c, x)) return when;
    if (c.type === "UnaryExpression" && c.operator === "!")
      return rulesOut(c.argument, x, !when);
    if (c.type === "LogicalExpression" && c.operator !== "??") {
      const left = rulesOut(c.left, x, when),
        right = rulesOut(c.right, x, when);
      return (c.operator === "&&") === when ? left || right : left && right;
    }
    if (c.type !== "BinaryExpression") return false;
    const side = nullish(c.right) ? c.left : nullish(c.left) ? c.right : null;
    if (!side || !same(side, x)) return false;
    const literal = nullish(c.right) ? c.right : c.left;
    const op = c.operator;
    if (op !== "==" && op !== "!=" && literal.type !== "NullLiteral")
      return false;
    if (op === "!=" || op === "!==") return when;
    return (op === "==" || op === "===") && !when;
  };
  const leaves = (s: t.Statement | undefined): boolean =>
    !!s &&
    (s.type === "ContinueStatement" ||
      s.type === "BreakStatement" ||
      exits(s) ||
      (s.type === "BlockStatement" && leaves(s.body.at(-1))));
  const guarded = (read: t.Node, within: t.Node) => {
    for (let n = read; n !== within && n !== sf; n = parent(n)) {
      const p = parent(n);
      if (
        ((p.type === "IfStatement" || p.type === "ConditionalExpression") &&
          n !== p.test &&
          rulesOut(p.test, read, n === p.consequent)) ||
        (p.type === "LogicalExpression" &&
          n === p.right &&
          p.operator !== "??" &&
          rulesOut(p.left, read, p.operator === "&&"))
      )
        return true;
      const statements =
        p.type === "BlockStatement" || p.type === "Program"
          ? p.body
          : p.type === "SwitchCase"
            ? p.consequent
            : undefined;
      if (
        statements?.some(
          (s) =>
            (s.end ?? 0) <= (n.start ?? 0) &&
            s.type === "IfStatement" &&
            !s.alternate &&
            leaves(s.consequent) &&
            rulesOut(s.test, read, false),
        )
      )
        return true;
    }
    return false;
  };
  const readUnguarded = (read: t.Node, within: t.Node) =>
    readsProperty(read, true) && !guarded(read, within);
  const unguarded = (names: string[], within: t.Node) =>
    names.some((name) =>
      refsOf(name, within).some((r) => readUnguarded(r, within)),
    );

  const blockOf = (node: t.Node) => {
    let n = parent(node);
    while (n.type !== "BlockStatement" && n.type !== "Program") n = parent(n);
    return n;
  };
  const itemsUnguarded = (call: Call) => {
    const { decl } = resultOf(call);
    if (!decl) return false;
    if (decl.id.type !== "Identifier")
      return unguarded(bindingNames(decl.id), sf);
    return refsOf(decl.id.name, sf).some((r) => {
      const p = parent(r),
        bound = parent(p);
      if (isMember(p) && p.computed && p.object === r) {
        if (
          bound.type === "VariableDeclarator" &&
          bound.init === p &&
          bound.id.type === "Identifier"
        )
          return unguarded([bound.id.name], blockOf(bound));
        return readUnguarded(p, sf);
      }
      if (p.type === "ForOfStatement" && p.right === r) {
        return (
          p.left.type === "VariableDeclaration" &&
          p.left.declarations.some((d) => unguarded(bindingNames(d.id), p.body))
        );
      }
      const method = memberName(p);
      if (!method || !arrayMethods.has(method) || !isCall(bound)) return false;
      const cb = bound.arguments[0];
      if (!cb || !isFunction(cb)) return false;
      const param = cb.params[method === "reduce" ? 1 : 0];
      return !!param && unguarded(bindingNames(param), cb.body);
    });
  };
  const readsField = (n: t.Node) => {
    const p = parent(n),
      key = memberName(p);
    return (
      key !== undefined &&
      isMember(p) &&
      p.object === n &&
      !(key in String.prototype)
    );
  };
  const replyRead = (call: Call) => {
    const { node, decl } = resultOf(call);
    if (readsField(node)) return true;
    if (!decl) return false;
    return (
      decl.id.type !== "Identifier" || refsOf(decl.id.name, sf).some(readsField)
    );
  };
  const notAFunction = (node: t.Node) => {
    const n = unwrap(node);
    return (
      n.type === "AwaitExpression" ||
      n.type.endsWith("Literal") ||
      n.type === "ObjectExpression" ||
      n.type === "ArrayExpression" ||
      startsWork(n)
    );
  };
  const returnsOf = (body: t.Node) => {
    const found: t.Node[] = [];
    const visit = (n: t.Node): void => {
      if (n.type === "ReturnStatement" && n.argument) found.push(n.argument);
      if (!isFunctionLike(n)) children(n, visit);
    };
    children(body, visit);
    return found;
  };
  const jobFix =
    "Wrap each job in a function, as in `parallel(items.map((item) => () => agent(…)))`.";
  const checkJobs = (jobs: t.Node) => {
    const n = unwrap(jobs);
    if (n.type === "ArrayExpression") {
      for (const e of n.elements)
        if (e && e.type !== "SpreadElement" && notAFunction(e))
          add(
            "parallel-job",
            e,
            `\`${raw(e).slice(0, 40)}\` is not a function, so it starts before \`parallel()\` can run the jobs side by side or catch their failures.`,
            jobFix,
          );
      return;
    }

    if (isCall(n) && ["map", "flatMap"].includes(memberName(n.callee) ?? "")) {
      const cb = n.arguments[0];
      if (!cb || !isFunction(cb)) return;
      const bodies =
        cb.body.type === "BlockStatement" ? returnsOf(cb.body) : [cb.body];
      const bad = cb.async ? [cb] : bodies.filter(notAFunction);
      for (const b of bad)
        add(
          "parallel-job",
          b,
          "The `map` callback returns a started call or a promise instead of a function, so the work starts before `parallel()` sees it.",
          jobFix,
        );
    }
  };

  const visit = (node: t.Node): void => {
    if (node.type === "ImportExpression")
      add(
        "module-load",
        node,
        "`import()` loads a module, and a workflow runs with only the host's names in scope.",
        "Remove it and put what the module did into this file, or into an `exec()` command.",
      );
    if (
      node.type === "ImportDeclaration" ||
      node.type === "TSImportEqualsDeclaration"
    )
      add(
        "module-load",
        node,
        "The script imports a module, and a workflow runs with only the host's names in scope.",
        `Remove the import and use the host's names (${hostNames.join(", ")}) or plain JavaScript.`,
      );

    const p = parent(node);
    if (
      node.type === "Identifier" &&
      node.name in retired &&
      !declared.has(node.name) &&
      ((isCall(p) && p.callee === node) || (isMember(p) && p.object === node))
    )
      add(
        "retired-host-name",
        node,
        `\`${node.name}\` came from the old host and this host does not provide it, so the run fails here.`,
        `Instead, ${retired[node.name]}.`,
      );
    if (
      node.type === "NewExpression" &&
      calleeName(node) === "Date" &&
      !node.arguments?.length
    )
      add(
        "nondeterminism",
        node,
        "`new Date()` reads the clock, so a resumed run, which runs the script again, would not make the same calls.",
        "Pass the time in through `args` and use `new Date(args.…)`, so a resumed run gets the same value.",
      );
    if (isCall(node)) visitCall(node);
    children(node, visit);
  };

  const visitCall = (call: Call) => {
    const callee = call.callee;
    const name = calleeName(call);
    const [first, second] = call.arguments;
    if (
      (name === "require" && !declared.has("require")) ||
      memberName(callee) === "createRequire" ||
      name === "createRequire"
    )
      add(
        "module-load",
        call,
        `\`${raw(callee)}()\` loads a module, and a workflow runs with only the host's names in scope.`,
        `Remove it and put what the module did into this file, or into an \`exec()\` command.`,
      );
    for (const [object, member] of [
      ["Date", "now"],
      ["Math", "random"],
    ] as const)
      if (
        isMember(callee) &&
        callee.object.type === "Identifier" &&
        callee.object.name === object &&
        memberName(callee) === member
      )
        add(
          "nondeterminism",
          call,
          `\`${object}.${member}()\` gives a different value on every run, so a resumed run, which runs the script again, would not make the same calls.`,
          member === "now"
            ? "Pass the time in through `args`, so a resumed run gets the same value."
            : "Vary jobs by their index instead of by chance, or pass a seed in through `args`.",
        );
    if (!name || declaredHost(name)) return;

    if (working.has(name) && resultOf(call).node.type !== "AwaitExpression") {
      const { decl } = resultOf(call);
      const used =
        isValueUse(call) ||
        (decl &&
          (decl.id.type !== "Identifier" ||
            refsOf(decl.id.name, sf).some(isValueUse)));
      if (used)
        add(
          "missing-await",
          call,
          `\`${name}()\` returns a promise and its result is used as a value without \`await\`.`,
          `Write \`await ${name}(…)\`.`,
        );
    }
    if (name === "agent") {
      const prompt = first && unwrap(first);
      if (
        !prompt ||
        prompt.type === "NumericLiteral" ||
        prompt.type === "ObjectExpression" ||
        prompt.type === "ArrayExpression" ||
        isFunction(prompt) ||
        prompt.type === "BooleanLiteral" ||
        prompt.type === "NullLiteral" ||
        (prompt.type === "Identifier" && prompt.name === "undefined")
      )
        add(
          "agent-prompt",
          prompt ?? call,
          prompt
            ? "The first argument of `agent()` is not text, and it is the prompt."
            : "`agent()` has no prompt.",
          'Pass the prompt as a string first: `agent("…", { label: "…" })`.',
        );
      const options = objectArg(second);
      const literalOptions =
        !second ||
        (options &&
          !options.properties.some((p) => p.type === "SpreadElement"));
      if (first && literalOptions) {
        if (!prop(options, "label"))
          add(
            "agent-label",
            call,
            "This `agent()` has no `label`, and the run record and recorded test replies are keyed by label.",
            'Add `label: "…"` naming the step.',
          );
      }
      for (const p of options?.properties ?? []) {
        const key = propName(p);
        if (key !== undefined && !(key in agentOptions))
          add(
            "agent-option",
            p,
            `\`${key}\` is not an \`agent()\` option, and the host ignores it.`,
            key === "phase"
              ? "Remove it and call `phase(title)` before the step."
              : `Remove it; \`agent()\` takes ${Object.keys(agentOptions).join(", ")}.`,
          );
      }
    }
    if (name === "parallel" && first) {
      checkJobs(first);
      const minOk = prop(objectArg(second), "minOk");
      const all =
        minOk && minOk.type === "StringLiteral" && minOk.value === "all";
      if (!all && itemsUnguarded(call))
        add(
          "parallel-null",
          call,
          "A failed job leaves `null` in the results, and the results are read here without a null check.",
          'Pass `{ minOk: "all" }`, or check each result before reading it, as in `if (!r) continue;`, `r ? r.x : …` or `r?.x`.',
        );
    }
    const command = name === "exec" && first ? unwrap(first) : undefined;
    if (command?.type === "TemplateLiteral" && command.expressions.length > 0)
      add(
        "exec-shell-template",
        command,
        "This shell string is built from values, so a space or quote in a value changes the command.",
        'Pass the command as an array, as in `exec(["ls", dir])`.',
      );
    if (name === "agent" || helpers.has(name)) {
      const steps = stepsOf(call);
      const only = steps[0];
      if (
        steps.length === 1 &&
        only?.kind === "agent" &&
        !only.hasSchema &&
        replyRead(call)
      )
        add(
          "reply-without-schema",
          call,
          "The reply is read by property, but without `schema` it is plain text.",
          "Pass a `schema` for the reply so it arrives as a checked object.",
        );
    }
  };

  // --- outline ---
  const stepNodes = new WeakMap<OutlineStep, t.Node>();
  const resolve = (expr: t.Node | undefined, env: Env) => {
    let e = expr && unwrap(expr);
    let scope = env;
    for (
      let b = e && e.type === "Identifier" ? scope.get(e.name) : undefined;
      b;
    ) {
      e = b.node && unwrap(b.node);
      scope = b.env;
      b = e && e.type === "Identifier" ? scope.get(e.name) : undefined;
    }
    return { expr: e, env: scope };
  };

  const text = (expr: t.Node, env: Env): string | null => {
    if (expr.type === "StringLiteral" || expr.type === "NumericLiteral")
      return String(expr.value);
    if (expr.type !== "TemplateLiteral") return null;
    let out = expr.quasis[0]?.value.cooked ?? "";
    expr.expressions.forEach((part, i) => {
      const r = resolve(part, env);
      const value = r.expr && text(r.expr, r.env);
      out += value ?? "${" + raw(r.expr ?? part) + "}";
      out += expr.quasis[i + 1]?.value.cooked ?? "";
    });
    return out;
  };
  const isHelperDecl = (node: t.Node) =>
    node.type === "FunctionDeclaration" ||
    (node.type === "VariableDeclarator" &&
      !!node.init &&
      isFunction(node.init));

  const walk = (node: t.Node, frame: Frame, phases: Phase[]): void => {
    if (isHelperDecl(node)) return;
    const f = isLoop(node) ? { ...frame, repeated: true } : frame;
    if (isCall(node)) return flowCall(node, f, phases);
    children(node, (child) => walk(child, f, phases));
  };
  const flowCall = (call: Call, f: Frame, phases: Phase[]) => {
    walk(call.callee, f, phases);
    const name = calleeName(call);
    const method = arrayMethods.has(memberName(call.callee) ?? "");
    for (const arg of call.arguments)
      walk(
        arg,
        {
          ...f,
          parallel: f.parallel || name === "parallel",
          repeated: f.repeated || (method && isFunction(arg)),
        },
        phases,
      );
    if (!name) return;
    if ((name === "exec" || name === "fetch") && !declaredHost(name))
      f.blockers?.add(call);
    if (name === "phase") {
      const r = resolve(call.arguments[0], f.env);
      phases.push({
        title: (r.expr && (text(r.expr, r.env) ?? raw(r.expr))) ?? "",
        line: at(call).line,
        steps: [],
      });
    } else if ((name === "agent" || name === "exec") && !declaredHost(name)) {
      const options = objectArg(call.arguments[1]);
      const label =
        prop(options, "label") && resolve(prop(options, "label"), f.env);
      const schema =
        name === "agent" &&
        prop(options, "schema") &&
        resolve(prop(options, "schema"), f.env).expr;
      const origin =
        label?.expr ?? (f.stack.length ? f.site : undefined) ?? call;
      const step: OutlineStep = {
        kind: name === "agent" ? "agent" : "command",
        label: label?.expr ? text(label.expr, label.env) : null,
        line: at(origin).line,
        parallel: f.parallel,
        repeated: f.repeated,
        hasSchema:
          !!schema &&
          !(schema.type === "Identifier" && schema.name === "undefined"),
      };
      stepNodes.set(step, origin);
      let current = phases.at(-1);
      if (!current) {
        current = { title: "", line: step.line, steps: [] };
        phases.push(current);
      }
      current.steps.push(step);
    } else {
      const helper = helpers.get(name);
      if (!helper?.body || f.stack.includes(name)) return;
      const env: Env = new Map();
      helper.params.forEach((param, i) => {
        const id = param.type === "AssignmentPattern" ? param.left : param;
        if (id.type === "Identifier")
          env.set(id.name, {
            node:
              call.arguments[i] ??
              (param.type === "AssignmentPattern" ? param.right : undefined),
            env: call.arguments[i] ? f.env : env,
          });
      });
      walk(
        helper.body,
        { ...f, env, site: call, stack: [...f.stack, name] },
        phases,
      );
    }
  };
  const emptyFrame: Frame = {
    env: new Map(),
    parallel: false,
    repeated: false,
    site: undefined,
    stack: [],
  };
  const stepsOf = (call: Call) => {
    const phases: Phase[] = [];
    flowCall(call, emptyFrame, phases);
    return phases.flatMap((p) => p.steps);
  };

  visit(sf);

  if (!exits(sf.body.at(-1)))
    add(
      "no-return",
      sf.body.at(-1) ?? sf,
      "The top level does not end with `return`, so the run has no result on this path.",
      "End the file with `return { … }` holding the run's result.",
    );

  const phases: Phase[] = [];
  const blockers = new Set<Call>();
  for (const s of sf.body.slice(metaDecl ? 1 : 0))
    walk(s, { ...emptyFrame, blockers }, phases);

  const seen = new Map<string, OutlineStep>();
  for (const step of phases.flatMap((p) => p.steps)) {
    if (step.kind !== "agent" || step.label === null || step.repeated) continue;
    const earlier = seen.get(step.label);
    const node = stepNodes.get(step);
    if (earlier && node)
      add(
        "duplicate-label",
        node,
        `The label "${step.label}" is also used by the step at line ${earlier.line}, so their records and recorded replies collide.`,
        "Give each step its own label.",
      );
    else seen.set(step.label, step);
  }

  return report(
    meta,
    phases,
    [...blockers].map((call) => ({
      ...at(call),
      call: calleeName(call) as "exec" | "fetch",
    })),
  );
}
