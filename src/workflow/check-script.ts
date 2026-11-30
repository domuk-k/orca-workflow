import * as ts from "typescript";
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

type Helper = ts.FunctionDeclaration | ts.ArrowFunction | ts.FunctionExpression;
type Binding = { node: ts.Expression | undefined; env: Env };
type Env = Map<string, Binding>;
type Frame = {
  env: Env;
  parallel: boolean;
  repeated: boolean;
  site: ts.Node | undefined;
  stack: string[];
  blockers?: Set<ts.CallExpression>;
};
type Phase = Outline["phases"][number];

const unwrap = (node: ts.Expression): ts.Expression =>
  ts.isParenthesizedExpression(node) ? unwrap(node.expression) : node;
const isFunction = (
  node: ts.Node,
): node is ts.ArrowFunction | ts.FunctionExpression =>
  ts.isArrowFunction(node) || ts.isFunctionExpression(node);
const isLoop = (node: ts.Node) =>
  ts.isForStatement(node) ||
  ts.isForOfStatement(node) ||
  ts.isForInStatement(node) ||
  ts.isWhileStatement(node) ||
  ts.isDoStatement(node);
const isAsync = (fn: Helper) =>
  ts.getCombinedModifierFlags(fn) & ts.ModifierFlags.Async;
const isDeclaration = (node: ts.Node) =>
  ts.isVariableDeclaration(node) ||
  ts.isBindingElement(node) ||
  ts.isParameter(node) ||
  ts.isFunctionDeclaration(node) ||
  ts.isFunctionExpression(node) ||
  ts.isClassDeclaration(node);
const calleeName = (call: ts.CallExpression | ts.NewExpression) =>
  ts.isIdentifier(call.expression) ? call.expression.text : undefined;
const isMember = (node: ts.Expression, object: string, member: string) =>
  ts.isPropertyAccessExpression(node) &&
  ts.isIdentifier(node.expression) &&
  node.expression.text === object &&
  node.name.text === member;

const propName = (prop: ts.ObjectLiteralElementLike) =>
  prop.name && (ts.isIdentifier(prop.name) || ts.isStringLiteral(prop.name))
    ? prop.name.text
    : undefined;
const prop = (object: ts.ObjectLiteralExpression | undefined, key: string) => {
  const found = object?.properties.find((p) => propName(p) === key);
  if (!found) return undefined;
  if (ts.isPropertyAssignment(found)) return found.initializer;
  if (ts.isShorthandPropertyAssignment(found)) return found.name;
  return undefined;
};
const objectArg = (node: ts.Expression | undefined) =>
  node && ts.isObjectLiteralExpression(unwrap(node))
    ? (unwrap(node) as ts.ObjectLiteralExpression)
    : undefined;

const exits = (s: ts.Statement | undefined): boolean =>
  !!s &&
  (ts.isReturnStatement(s) ||
    ts.isThrowStatement(s) ||
    (ts.isBlock(s) && exits(s.statements.at(-1))) ||
    (ts.isIfStatement(s) && exits(s.thenStatement) && exits(s.elseStatement)));

export function checkScript(source: string, fileName: string): CheckReport {
  // Parsed as TypeScript so TS syntax is accepted; a top-level `return` is not a parse error.
  const sf = ts.createSourceFile(
    fileName,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );
  const findings: Finding[] = [];
  const at = (node: ts.Node) => {
    const { line, character } = sf.getLineAndCharacterOfPosition(
      node.getStart(sf),
    );
    return { line: line + 1, column: character + 1 };
  };
  const add = (rule: RuleId, node: ts.Node, message: string, fix: string) =>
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

  // `parseDiagnostics` is internal but holds exactly the syntax errors, without a Program.
  const syntax = (sf as unknown as { parseDiagnostics: ts.Diagnostic[] })
    .parseDiagnostics;
  for (const d of syntax) {
    const { line, character } = sf.getLineAndCharacterOfPosition(d.start ?? 0);
    findings.push({
      severity: "error",
      rule: "parse",
      line: line + 1,
      column: character + 1,
      message: `${ts.flattenDiagnosticMessageText(d.messageText, " ").replace(/\.?$/, ".")}`,
      fix: "Correct the syntax at this position.",
    });
  }
  if (findings.length) return report(null, [], []);

  const helpers = new Map<string, Helper>();
  const declared = new Set<string>();
  const refs = new Map<string, ts.Identifier[]>();
  const prewalk = (node: ts.Node): void => {
    if (ts.isFunctionDeclaration(node) && node.name && node.body)
      helpers.set(node.name.text, node);
    if (
      ts.isVariableDeclaration(node) &&
      ts.isIdentifier(node.name) &&
      node.initializer &&
      isFunction(node.initializer)
    )
      helpers.set(node.name.text, node.initializer);
    if (ts.isIdentifier(node)) {
      const p = node.parent;
      const isName =
        "name" in p && p.name === node && !ts.isShorthandPropertyAssignment(p);
      if (isName && isDeclaration(p)) declared.add(node.text);
      if (!isName) refs.set(node.text, [...(refs.get(node.text) ?? []), node]);
    }
    ts.forEachChild(node, prewalk);
  };
  prewalk(sf);

  // A helper starts work when it is async or calls something that does.
  const working = new Set<string>(workStarters);
  const callsWork = (fn: Helper): boolean => {
    let found = false;
    const look = (n: ts.Node): void => {
      if (ts.isCallExpression(n) && working.has(calleeName(n) ?? ""))
        found = true;
      if (!found) ts.forEachChild(n, look);
    };
    if (fn.body) look(fn.body);
    return found;
  };
  for (let changed = true; changed; ) {
    changed = false;
    for (const [name, fn] of helpers) {
      if (!working.has(name) && (isAsync(fn) || callsWork(fn))) {
        working.add(name);
        changed = true;
      }
    }
  }
  const startsWork = (node: ts.Expression) => {
    const n = unwrap(node);
    const name = ts.isCallExpression(n) ? calleeName(n) : undefined;
    return name !== undefined && working.has(name) && !declaredHost(name);
  };
  const declaredHost = (name: string) =>
    workStarters.has(name) && helpers.has(name);
  const refsOf = (name: string, within: ts.Node) =>
    (refs.get(name) ?? []).filter(
      (r) => r.pos >= within.pos && r.end <= within.end,
    );

  // --- meta ---
  let meta: WorkflowMeta | null = null;
  const first = sf.statements[0];
  const [onlyDecl, ...otherDecls] =
    first && ts.isVariableStatement(first)
      ? first.declarationList.declarations
      : [];
  const metaDecl =
    first &&
    ts.isVariableStatement(first) &&
    first.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword) &&
    first.declarationList.flags & ts.NodeFlags.Const &&
    otherDecls.length === 0 &&
    onlyDecl &&
    ts.isIdentifier(onlyDecl.name) &&
    onlyDecl.name.text === "meta"
      ? onlyDecl
      : undefined;
  if (!metaDecl?.initializer) {
    add(
      "meta-first",
      first ?? sf,
      "The first statement is not `export const meta = { … }`, so the host cannot read the workflow's name and input.",
      'Start the file with `export const meta = { name: "…", description: "…" };`.',
    );
  } else {
    const bad = Symbol();
    const literal = (n: ts.Expression): unknown => {
      if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n))
        return n.text;
      if (ts.isNumericLiteral(n)) return Number(n.text);
      if (
        ts.isPrefixUnaryExpression(n) &&
        n.operator === ts.SyntaxKind.MinusToken &&
        ts.isNumericLiteral(n.operand)
      )
        return -Number(n.operand.text);
      if (n.kind === ts.SyntaxKind.TrueKeyword) return true;
      if (n.kind === ts.SyntaxKind.FalseKeyword) return false;
      if (n.kind === ts.SyntaxKind.NullKeyword) return null;
      if (ts.isArrayLiteralExpression(n)) {
        const items = n.elements.map(literal);
        return items.includes(bad) ? bad : items;
      }
      if (ts.isObjectLiteralExpression(n)) {
        const entries = n.properties.map((p) => {
          const key =
            p.name && ts.isNumericLiteral(p.name) ? p.name.text : propName(p);
          if (ts.isPropertyAssignment(p) && key !== undefined)
            return [key, literal(p.initializer)] as const;
          notLiteral(p);
          return [key, bad] as const;
        });
        return entries.some(([, v]) => v === bad)
          ? bad
          : Object.fromEntries(entries);
      }
      notLiteral(n);
      return bad;
    };
    const notLiteral = (node: ts.Node) =>
      add(
        "meta-literal",
        node,
        `\`${node.getText(sf).slice(0, 40)}\` in \`meta\` is not a plain literal, and the host reads \`meta\` without running the script.`,
        "Write the value out as a string, number, boolean, null, array or object literal.",
      );
    const value = literal(metaDecl.initializer);
    const object = objectArg(metaDecl.initializer);
    if (value !== bad && !isRecord(value)) {
      add(
        "meta-literal",
        metaDecl.initializer,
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
  const isValueUse = (node: ts.Expression): boolean => {
    let n: ts.Node = node;
    while (ts.isParenthesizedExpression(n.parent)) n = n.parent;
    const p = n.parent;
    if (
      (ts.isPropertyAccessExpression(p) || ts.isElementAccessExpression(p)) &&
      p.expression === n
    )
      return !(
        ts.isPropertyAccessExpression(p) && promiseMethods.has(p.name.text)
      );
    if (ts.isBinaryExpression(p))
      return (
        p.operatorToken.kind !== ts.SyntaxKind.CommaToken &&
        !(p.operatorToken.kind === ts.SyntaxKind.EqualsToken && p.left === n)
      );
    return (
      ts.isTemplateSpan(p) ||
      ts.isSpreadElement(p) ||
      ts.isSpreadAssignment(p) ||
      ts.isPropertyAssignment(p) ||
      ts.isShorthandPropertyAssignment(p)
    );
  };
  // The node a call's value lands in: past an `await`, and the declaration it initializes.
  const resultOf = (call: ts.CallExpression) => {
    let n: ts.Node = call;
    while (
      ts.isParenthesizedExpression(n.parent) ||
      ts.isAwaitExpression(n.parent)
    )
      n = n.parent;
    const decl = ts.isVariableDeclaration(n.parent) ? n.parent : undefined;
    return { node: n as ts.Expression, decl };
  };
  const readsProperty = (node: ts.Node, optionalOk: boolean) => {
    const p = node.parent;
    return (
      (ts.isPropertyAccessExpression(p) || ts.isElementAccessExpression(p)) &&
      p.expression === node &&
      !(optionalOk && p.questionDotToken)
    );
  };
  // Known limit: guards are matched by expression text, not data flow, so a guard on `rs[i]` still
  // counts after `i` changes. That is enough for the guards scripts write; a real data-flow analysis
  // would lift it.
  const same = (a: ts.Expression, b: ts.Expression) =>
    unwrap(a).getText(sf).replace(/\s+/g, "") ===
    unwrap(b).getText(sf).replace(/\s+/g, "");
  const nullish = (e: ts.Expression) =>
    e.kind === ts.SyntaxKind.NullKeyword ||
    (ts.isIdentifier(e) && e.text === "undefined");
  // Whether `cond` evaluating to `when` means `x` is not null.
  const rulesOut = (
    cond: ts.Expression,
    x: ts.Expression,
    when: boolean,
  ): boolean => {
    const c = unwrap(cond);
    if (same(c, x)) return when;
    if (
      ts.isPrefixUnaryExpression(c) &&
      c.operator === ts.SyntaxKind.ExclamationToken
    )
      return rulesOut(c.operand, x, !when);
    if (!ts.isBinaryExpression(c)) return false;
    const op = c.operatorToken.kind;
    if (
      op === ts.SyntaxKind.AmpersandAmpersandToken ||
      op === ts.SyntaxKind.BarBarToken
    ) {
      const left = rulesOut(c.left, x, when);
      const right = rulesOut(c.right, x, when);
      return (op === ts.SyntaxKind.AmpersandAmpersandToken) === when
        ? left || right
        : left && right;
    }
    const side = nullish(c.right) ? c.left : nullish(c.left) ? c.right : null;
    if (!side || !same(side, x)) return false;
    const literal = nullish(c.right) ? c.right : c.left;
    // `x !== undefined` still lets the `null` a failed job leaves through.
    const loose =
      op === ts.SyntaxKind.EqualsEqualsToken ||
      op === ts.SyntaxKind.ExclamationEqualsToken;
    if (!loose && literal.kind !== ts.SyntaxKind.NullKeyword) return false;
    if (
      op === ts.SyntaxKind.ExclamationEqualsToken ||
      op === ts.SyntaxKind.ExclamationEqualsEqualsToken
    )
      return when;
    if (loose || op === ts.SyntaxKind.EqualsEqualsEqualsToken) return !when;
    return false;
  };
  const leaves = (s: ts.Statement | undefined): boolean =>
    !!s &&
    (ts.isContinueStatement(s) ||
      ts.isBreakStatement(s) ||
      exits(s) ||
      (ts.isBlock(s) && leaves(s.statements.at(-1))));
  // Whether an enclosing `if`, `?:`, `&&`/`||` or an earlier `if (!x) continue;` rules out null.
  const guarded = (read: ts.Expression, within: ts.Node) => {
    for (let n: ts.Node = read; n !== within && n.parent; n = n.parent) {
      const p = n.parent;
      if (
        (ts.isIfStatement(p) &&
          n !== p.expression &&
          rulesOut(p.expression, read, n === p.thenStatement)) ||
        (ts.isConditionalExpression(p) &&
          n !== p.condition &&
          rulesOut(p.condition, read, n === p.whenTrue)) ||
        (ts.isBinaryExpression(p) &&
          n === p.right &&
          (p.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken ||
            p.operatorToken.kind === ts.SyntaxKind.BarBarToken) &&
          rulesOut(
            p.left,
            read,
            p.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken,
          ))
      )
        return true;
      if (ts.isBlock(p) || ts.isSourceFile(p) || ts.isCaseClause(p)) {
        const before = p.statements.slice(
          0,
          p.statements.indexOf(n as ts.Statement),
        );
        if (
          before.some(
            (s) =>
              ts.isIfStatement(s) &&
              !s.elseStatement &&
              leaves(s.thenStatement) &&
              rulesOut(s.expression, read, false),
          )
        )
          return true;
      }
    }
    return false;
  };
  const readUnguarded = (read: ts.Expression, within: ts.Node) =>
    readsProperty(read, true) && !guarded(read, within);
  const unguarded = (names: string[], within: ts.Node) =>
    names.some((name) =>
      refsOf(name, within).some((r) => readUnguarded(r, within)),
    );
  const blockOf = (node: ts.Node) => {
    let n = node.parent;
    while (!ts.isBlock(n) && !ts.isSourceFile(n)) n = n.parent;
    return n;
  };
  const bindingNames = (name: ts.BindingName): string[] =>
    ts.isIdentifier(name)
      ? [name.text]
      : name.elements.flatMap((e) =>
          ts.isBindingElement(e) ? bindingNames(e.name) : [],
        );
  const itemsUnguarded = (call: ts.CallExpression) => {
    const { decl } = resultOf(call);
    if (!decl) return false;
    if (!ts.isIdentifier(decl.name))
      return unguarded(bindingNames(decl.name), sf);
    return refsOf(decl.name.text, sf).some((r) => {
      const p = r.parent;
      if (ts.isElementAccessExpression(p) && p.expression === r) {
        const bound = p.parent;
        if (
          ts.isVariableDeclaration(bound) &&
          bound.initializer === p &&
          ts.isIdentifier(bound.name)
        )
          return unguarded([bound.name.text], blockOf(bound));
        return readUnguarded(p, sf);
      }
      if (ts.isForOfStatement(p) && p.expression === r) {
        const init = p.initializer;
        return (
          ts.isVariableDeclarationList(init) &&
          init.declarations.some((d) =>
            unguarded(bindingNames(d.name), p.statement),
          )
        );
      }
      if (
        !ts.isPropertyAccessExpression(p) ||
        !arrayMethods.has(p.name.text) ||
        !ts.isCallExpression(p.parent)
      )
        return false;
      const callback = p.parent.arguments[0];
      const param =
        callback &&
        isFunction(callback) &&
        callback.parameters[p.name.text === "reduce" ? 1 : 0];
      return !!param && unguarded(bindingNames(param.name), callback.body);
    });
  };
  // A text reply may use string members (`trim`, `length`); any other property needs an object.
  const readsField = (node: ts.Node) =>
    ts.isPropertyAccessExpression(node.parent) &&
    node.parent.expression === node &&
    !(node.parent.name.text in String.prototype);
  const replyRead = (call: ts.CallExpression) => {
    const { node, decl } = resultOf(call);
    if (readsField(node)) return true;
    if (!decl) return false;
    if (!ts.isIdentifier(decl.name)) return true;
    return refsOf(decl.name.text, sf).some(readsField);
  };
  const notAFunction = (node: ts.Expression) => {
    const n = unwrap(node);
    return (
      ts.isAwaitExpression(n) ||
      ts.isLiteralExpression(n) ||
      ts.isTemplateExpression(n) ||
      ts.isObjectLiteralExpression(n) ||
      ts.isArrayLiteralExpression(n) ||
      n.kind === ts.SyntaxKind.NullKeyword ||
      startsWork(n)
    );
  };
  const returnsOf = (body: ts.Node): ts.Expression[] => {
    const found: ts.Expression[] = [];
    const visit = (n: ts.Node): void => {
      if (ts.isReturnStatement(n) && n.expression) found.push(n.expression);
      if (!ts.isFunctionLike(n)) ts.forEachChild(n, visit);
    };
    ts.forEachChild(body, visit);
    return found;
  };
  const jobFix =
    "Wrap each job in a function, as in `parallel(items.map((item) => () => agent(…)))`.";
  const checkJobs = (jobs: ts.Expression) => {
    const n = unwrap(jobs);
    if (ts.isArrayLiteralExpression(n)) {
      for (const e of n.elements)
        if (!ts.isSpreadElement(e) && notAFunction(e))
          add(
            "parallel-job",
            e,
            `\`${e.getText(sf).slice(0, 40)}\` is not a function, so it starts before \`parallel()\` can run the jobs side by side or catch their failures.`,
            jobFix,
          );
      return;
    }
    if (
      ts.isCallExpression(n) &&
      ts.isPropertyAccessExpression(n.expression) &&
      ["map", "flatMap"].includes(n.expression.name.text)
    ) {
      const cb = n.arguments[0];
      if (!cb || !isFunction(cb)) return;
      const bodies = ts.isBlock(cb.body) ? returnsOf(cb.body) : [cb.body];
      const bad = isAsync(cb) ? [cb] : bodies.filter(notAFunction);
      for (const b of bad)
        add(
          "parallel-job",
          b,
          "The `map` callback returns a started call or a promise instead of a function, so the work starts before `parallel()` sees it.",
          jobFix,
        );
    }
  };

  const visit = (node: ts.Node): void => {
    if (ts.isImportDeclaration(node) || ts.isImportEqualsDeclaration(node))
      add(
        "module-load",
        node,
        "The script imports a module, and a workflow runs with only the host's names in scope.",
        `Remove the import and use the host's names (${hostNames.join(", ")}) or plain JavaScript.`,
      );
    if (
      ts.isIdentifier(node) &&
      node.text in retired &&
      !declared.has(node.text) &&
      (ts.isCallExpression(node.parent) ||
        ts.isPropertyAccessExpression(node.parent)) &&
      node.parent.expression === node
    )
      add(
        "retired-host-name",
        node,
        `\`${node.text}\` came from the old host and this host does not provide it, so the run fails here.`,
        `Instead, ${retired[node.text]}.`,
      );
    if (
      ts.isNewExpression(node) &&
      calleeName(node) === "Date" &&
      !node.arguments?.length
    )
      add(
        "nondeterminism",
        node,
        "`new Date()` reads the clock, so a resumed run, which runs the script again, would not make the same calls.",
        "Pass the time in through `args` and use `new Date(args.…)`, so a resumed run gets the same value.",
      );
    if (ts.isCallExpression(node)) visitCall(node);
    ts.forEachChild(node, visit);
  };

  const visitCall = (call: ts.CallExpression) => {
    const callee = call.expression;
    const name = calleeName(call);
    const [first, second] = call.arguments;
    if (
      callee.kind === ts.SyntaxKind.ImportKeyword ||
      (name === "require" && !declared.has("require")) ||
      (ts.isPropertyAccessExpression(callee) &&
        callee.name.text === "createRequire") ||
      name === "createRequire"
    )
      add(
        "module-load",
        call,
        `\`${callee.getText(sf)}()\` loads a module, and a workflow runs with only the host's names in scope.`,
        `Remove it and put what the module did into this file, or into an \`exec()\` command.`,
      );
    for (const [object, member] of [
      ["Date", "now"],
      ["Math", "random"],
    ] as const)
      if (isMember(callee, object, member))
        add(
          "nondeterminism",
          call,
          `\`${object}.${member}()\` gives a different value on every run, so a resumed run, which runs the script again, would not make the same calls.`,
          member === "now"
            ? "Pass the time in through `args`, so a resumed run gets the same value."
            : "Vary jobs by their index instead of by chance, or pass a seed in through `args`.",
        );
    if (!name || declaredHost(name)) return;

    if (working.has(name) && !ts.isAwaitExpression(resultOf(call).node)) {
      const { decl } = resultOf(call);
      const used =
        isValueUse(call) ||
        (decl &&
          (!ts.isIdentifier(decl.name) ||
            refsOf(decl.name.text, sf).some(isValueUse)));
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
        ts.isNumericLiteral(prompt) ||
        ts.isObjectLiteralExpression(prompt) ||
        ts.isArrayLiteralExpression(prompt) ||
        isFunction(prompt) ||
        [
          ts.SyntaxKind.TrueKeyword,
          ts.SyntaxKind.FalseKeyword,
          ts.SyntaxKind.NullKeyword,
        ].includes(prompt.kind) ||
        (ts.isIdentifier(prompt) && prompt.text === "undefined")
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
        !second || (options && !options.properties.some(ts.isSpreadAssignment));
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
      const all = minOk && ts.isStringLiteral(minOk) && minOk.text === "all";
      if (!all && itemsUnguarded(call))
        add(
          "parallel-null",
          call,
          "A failed job leaves `null` in the results, and the results are read here without a null check.",
          'Pass `{ minOk: "all" }`, or check each result before reading it, as in `if (!r) continue;`, `r ? r.x : …` or `r?.x`.',
        );
    }
    if (name === "exec" && first && ts.isTemplateExpression(unwrap(first)))
      add(
        "exec-shell-template",
        first,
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
  const stepNodes = new WeakMap<OutlineStep, ts.Node>();
  const resolve = (expr: ts.Expression | undefined, env: Env) => {
    let e = expr && unwrap(expr);
    let scope = env;
    for (let b = e && ts.isIdentifier(e) ? scope.get(e.text) : undefined; b; ) {
      e = b.node && unwrap(b.node);
      scope = b.env;
      b = e && ts.isIdentifier(e) ? scope.get(e.text) : undefined;
    }
    return { expr: e, env: scope };
  };
  const text = (expr: ts.Expression, env: Env): string | null => {
    if (
      ts.isStringLiteral(expr) ||
      ts.isNoSubstitutionTemplateLiteral(expr) ||
      ts.isNumericLiteral(expr)
    )
      return expr.text;
    if (!ts.isTemplateExpression(expr)) return null;
    return expr.templateSpans.reduce((out, span) => {
      const r = resolve(span.expression, env);
      const value = r.expr && text(r.expr, r.env);
      return `${out}${value ?? `\${${(r.expr ?? span.expression).getText(sf)}}`}${span.literal.text}`;
    }, expr.head.text);
  };
  const isHelperDecl = (node: ts.Node) =>
    ts.isFunctionDeclaration(node) ||
    (ts.isVariableDeclaration(node) &&
      !!node.initializer &&
      isFunction(node.initializer));

  const walk = (node: ts.Node, frame: Frame, phases: Phase[]): void => {
    if (isHelperDecl(node)) return;
    const f = isLoop(node) ? { ...frame, repeated: true } : frame;
    if (ts.isCallExpression(node)) return flowCall(node, f, phases);
    ts.forEachChild(node, (child) => walk(child, f, phases));
  };
  const flowCall = (call: ts.CallExpression, f: Frame, phases: Phase[]) => {
    walk(call.expression, f, phases);
    const name = calleeName(call);
    const method =
      ts.isPropertyAccessExpression(call.expression) &&
      arrayMethods.has(call.expression.name.text);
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
        title: (r.expr && (text(r.expr, r.env) ?? r.expr.getText(sf))) ?? "",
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
          !!schema && !(ts.isIdentifier(schema) && schema.text === "undefined"),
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
      helper.parameters.forEach((param, i) => {
        if (ts.isIdentifier(param.name))
          env.set(param.name.text, {
            node: call.arguments[i] ?? param.initializer,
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
  const stepsOf = (call: ts.CallExpression) => {
    const phases: Phase[] = [];
    flowCall(call, emptyFrame, phases);
    return phases.flatMap((p) => p.steps);
  };

  visit(sf);

  if (!exits(sf.statements.at(-1)))
    add(
      "no-return",
      sf.statements.at(-1) ?? sf,
      "The top level does not end with `return`, so the run has no result on this path.",
      "End the file with `return { … }` holding the run's result.",
    );

  const phases: Phase[] = [];
  const blockers = new Set<ts.CallExpression>();
  for (const s of sf.statements.slice(metaDecl ? 1 : 0))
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
