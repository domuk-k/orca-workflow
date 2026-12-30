import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { checkScript, type RuleId } from "../../src/workflow/check-script";

const meta = 'export const meta = { name: "t" };';
const s = 'const s = { type: "object" };';
const wrap = (body: string) => `${meta}\n${s}\n${body}\nreturn {};`;

// `/*@*/` marks where each finding must point: the start of the node right after it.
const marks = (source: string) =>
  source
    .split("\n")
    .flatMap((text, i) =>
      [...text.matchAll(/\/\*@\*\//g)].map(
        (m) => `${i + 1}:${(m.index ?? 0) + 6}`,
      ),
    );

type Row = { rule: RuleId; bad: string[]; good: string[] };
const rows: Row[] = [
  {
    rule: "parse",
    bad: [wrap("const /*@*/= ;")],
    good: [wrap("const a = 1;")],
  },
  {
    rule: "meta-first",
    bad: [
      `/*@*/const x = 1;\n${meta}\nreturn {};`,
      `/*@*/export let meta = { name: "t" };\nreturn {};`,
    ],
    good: [`${meta}\nconst x = 1;\nreturn {};`],
  },
  {
    rule: "meta-literal",
    bad: [
      'export const meta = { name: "t", description: /*@*/describe() };\nreturn {};',
      "export const meta = { name: /*@*/name };\nreturn {};",
      'export const meta = { name: "t", /*@*/...base };\nreturn {};',
      'export const meta = { name: "t", description: /*@*/`v${n}` };\nreturn {};',
      'export const meta = /*@*/["t"];\nreturn {};',
    ],
    good: [
      'export const meta = { name: "t", description: `plain`, input: { type: "object", properties: { n: { type: "integer", minimum: -1 } }, required: [] } };\nreturn {};',
    ],
  },
  {
    rule: "meta-name",
    bad: [
      'export const meta = /*@*/{ description: "d" };\nreturn {};',
      "export const meta = { name: /*@*/3 };\nreturn {};",
    ],
    good: ['export const meta = { name: "t", description: "d" };\nreturn {};'],
  },
  {
    rule: "meta-description",
    bad: [
      'export const meta = { name: "t", description: /*@*/["d"] };\nreturn {};',
    ],
    good: ['export const meta = { name: "t", description: "d" };\nreturn {};'],
  },
  {
    rule: "meta-input",
    bad: [
      'export const meta = { name: "t", input: /*@*/{ type: "string" } };\nreturn {};',
      'export const meta = { name: "t", input: /*@*/"text" };\nreturn {};',
    ],
    good: [
      'export const meta = { name: "t", input: { type: "object" } };\nreturn {};',
    ],
  },
  {
    rule: "meta-unknown-key",
    bad: ['export const meta = { name: "t", /*@*/phases: [] };\nreturn {};'],
    good: [`${meta}\nreturn {};`],
  },
  {
    rule: "retired-host-name",
    bad: [
      wrap("const r = await /*@*/pipeline([1], (x) => x);"),
      wrap("log(/*@*/budget.remaining());"),
      wrap('await /*@*/checkpoint("ok?");'),
      wrap('await /*@*/workflow("other");'),
      wrap('/*@*/validate("x");'),
    ],
    good: [
      wrap("const pipeline = (x) => x;\nlog(pipeline(1));"),
      wrap("log({ budget: 1 }.budget);"),
    ],
  },
  {
    rule: "module-load",
    bad: [
      wrap('/*@*/import fs from "node:fs";'),
      wrap('const fs = /*@*/require("node:fs");'),
      wrap('const fs = await /*@*/import("node:fs");'),
      wrap(
        'const h = /*@*/process.getBuiltinModule("module").createRequire(args.p)(args.p);',
      ),
    ],
    good: [wrap('const fs = process.getBuiltinModule("node:fs");')],
  },
  {
    rule: "agent-prompt",
    bad: [
      wrap("await /*@*/agent();"),
      wrap('await agent(/*@*/42, { label: "a" });'),
      wrap('await agent(/*@*/{ prompt: "p" }, { label: "a" });'),
    ],
    good: [
      wrap('await agent("p", { label: "a" });'),
      wrap('const p = "x";\nawait agent(p, { label: "a" });'),
    ],
  },
  {
    rule: "parallel-job",
    bad: [
      wrap(
        'await parallel([/*@*/agent("a", { label: "a" }), /*@*/agent("b", { label: "b" })]);',
      ),
      wrap(
        "await parallel(args.items.map((x) => /*@*/agent(x, { label: `a ${x}` })));",
      ),
      wrap(
        "await parallel(args.items.map(/*@*/async (x) => { await agent(x, { label: `a ${x}` }); }));",
      ),
      wrap(
        "await parallel(args.items.map((x) => { return /*@*/agent(x, { label: `a ${x}` }); }));",
      ),
    ],
    good: [
      wrap(
        'await parallel([() => agent("a", { label: "a" }), () => agent("b", { label: "b" })]);',
      ),
      wrap(
        "await parallel(args.items.map((x) => () => agent(x, { label: `a ${x}` })));",
      ),
      wrap(
        "await parallel(args.items.map((x) => async () => { await agent(x, { label: `a ${x}` }); }));",
      ),
    ],
  },
  {
    rule: "missing-await",
    bad: [
      wrap('const r = /*@*/agent("a", { label: "a", schema: s });\nlog(r.x);'),
      wrap(
        'log(`${/*@*/parallel([() => agent("a", { label: "a" })], { minOk: "all" })}`);',
      ),
      wrap(
        'const ask = (p) => agent(p, { label: "a", schema: s });\nconst { x } = /*@*/ask("p");',
      ),
    ],
    good: [
      wrap('const r = await agent("a", { label: "a", schema: s });\nlog(r.x);'),
      wrap('const p = agent("a", { label: "a" });\nlog(await p);'),
      wrap(
        'const ask = (p) => agent(p, { label: "a", schema: s });\nconst { x } = await ask("p");',
      ),
    ],
  },
  {
    rule: "no-return",
    bad: [`${meta}\n/*@*/log(1);`, `${meta}\n/*@*/if (args.a) return 1;`],
    good: [
      `${meta}\nlog(1);\nreturn {};`,
      `${meta}\nif (args.a) return 1;\nelse throw new Error("no");`,
    ],
  },
  {
    rule: "agent-label",
    bad: [
      wrap('await /*@*/agent("p");'),
      wrap('await /*@*/agent("p", { effort: "low" });'),
    ],
    good: [
      wrap('await agent("p", { label: "a" });'),
      wrap('const o = { label: "a" };\nawait agent("p", o);'),
    ],
  },
  {
    rule: "agent-option",
    bad: [
      wrap('await agent("p", { label: "a", /*@*/phase: "x" });'),
      wrap('await agent("p", { label: "a", /*@*/permissions: "read" });'),
    ],
    good: [
      wrap('phase("x");\nawait agent("p", { label: "a", effort: "low" });'),
    ],
  },
  {
    rule: "duplicate-label",
    bad: [
      wrap(
        'await agent("p", { label: "same" });\nawait agent("q", { label: /*@*/"same" });',
      ),
      wrap(
        'const ask = (label, p) => agent(p, { label });\nawait ask("same", "p");\nawait ask(/*@*/"same", "q");',
      ),
    ],
    good: [
      wrap(
        'await agent("p", { label: "one" });\nawait agent("q", { label: "two" });',
      ),
      wrap('for (const x of args.xs) await agent(x, { label: "same" });'),
    ],
  },
  {
    rule: "reply-without-schema",
    bad: [
      wrap('const r = await /*@*/agent("p", { label: "a" });\nlog(r.items);'),
      wrap(
        'const ask = (label, p, schema) => agent(p, { label, schema });\nconst r = await /*@*/ask("a", "p");\nlog(r.items);',
      ),
      wrap('log((await /*@*/agent("p", { label: "a" })).items);'),
    ],
    good: [
      wrap(
        'const r = await agent("p", { label: "a", schema: s });\nlog(r.items);',
      ),
      wrap(
        'const ask = (label, p, schema) => agent(p, { label, schema });\nconst r = await ask("a", "p", s);\nlog(r.items);',
      ),
      wrap('const r = await agent("p", { label: "a" });\nlog(r);'),
      wrap(
        'const r = await agent("p", { label: "a" });\nlog(r.trim().length);',
      ),
    ],
  },
  {
    rule: "nondeterminism",
    bad: [wrap("log(/*@*/Date.now(), /*@*/new Date(), /*@*/Math.random());")],
    good: [wrap("log(new Date(args.at));")],
  },
  {
    rule: "parallel-null",
    bad: [
      wrap(
        'const rs = await /*@*/parallel([() => agent("a", { label: "a", schema: s })]);\nlog(rs.map((r) => r.x));',
      ),
      wrap(
        'const [a] = await /*@*/parallel([() => agent("a", { label: "a", schema: s })], { minOk: 1 });\nlog(a.x);',
      ),
      wrap(
        'const rs = await /*@*/parallel([() => agent("a", { label: "a", schema: s })]);\nlog(rs[0].x);',
      ),
      wrap(
        'const rs = await /*@*/parallel([() => agent("a", { label: "a", schema: s })]);\nfor (const r of rs) log(r.x);',
      ),
      ...[
        "for (let i = 0; i < 2; i++) log(rs[i].x);",
        "if (rs[0]) log(rs[1].x);",
        "if (rs[0]) log(1); else log(rs[0].x);",
        "log(rs.map((r) => r || r.x));",
        "log(rs.map((r) => (r.ok ? r.x : null)));",
        "rs.forEach((r, i) => { if (rs[i]) log(r.x); });",
        "for (const r of rs) { log(r.x); if (!r) continue; }",
        "for (let i = 0; i < 2; i++) { const r = rs[i]; log(r.x); }",
        "if (rs[0] !== undefined) log(rs[0].x);",
        "const ok = rs.filter(Boolean);\nlog(ok, rs[0].x);",
      ].map((read) =>
        wrap(
          `const rs = await /*@*/parallel([() => agent("a", { label: "a", schema: s })]);\n${read}`,
        ),
      ),
    ],
    good: [
      wrap(
        'const rs = await parallel([() => agent("a", { label: "a", schema: s })], { minOk: "all" });\nlog(rs.map((r) => r.x));',
      ),
      ...[
        "log(rs.map((r) => r?.x));",
        // The trial's own line, inside a loop over the angles.
        "const ok = [];\nconst failed = [];\nfor (const [i, angle] of args.angles.entries()) {\n  rs[i] ? ok.push({ angle, points: rs[i].points }) : failed.push(angle);\n}",
        "if (rs[0]) log(rs[0].x);",
        "if (rs[0] && rs[0].ok) log(rs[0].x);",
        "if (rs[0] !== null) log(rs[0].x);",
        "if (rs[0] != undefined) log(rs[0].x);",
        "if (!rs[0]) log(1); else log(rs[0].x);",
        "log(rs.map((r) => r && r.x));",
        "log(rs.map((r) => (r ? r.x : null)));",
        "log(rs.map((r) => (!r ? null : r.x)));",
        "log(rs.map((r) => !r || r.x));",
        "for (const r of rs) { if (!r) continue; log(r.x); }",
        'for (const r of rs) { if (r === null) { log("skip"); continue; } log(r.x); }',
        "rs.forEach((r) => { if (r == null) return; log(r.x); });",
        "if (!rs[0]) return {};\nlog(rs[0].x);",
        "for (let i = 0; i < 2; i++) { const r = rs[i]; if (!r) continue; log(r.points); }",
        "log(rs.filter(Boolean).map((r) => r.x));",
        "log(rs.filter((r) => r).map((r) => r.x));",
        "log(rs.filter((r) => r !== null).map((r) => r.x));",
        "log(rs.filter((r) => r != null).map((r) => r.x));",
        "const ok = rs.filter(Boolean);\nlog(ok.map((r) => r.x));",
      ].map((read) =>
        wrap(
          `const rs = await parallel([() => agent("a", { label: "a", schema: s })]);\n${read}`,
        ),
      ),
    ],
  },
  {
    rule: "exec-shell-template",
    bad: [wrap("await exec(/*@*/`ls ${args.dir}`);")],
    good: [
      wrap('await exec(["ls", args.dir]);'),
      wrap('await exec("ls -la");'),
    ],
  },
];

describe("each rule", () => {
  for (const row of rows) {
    test.each(row.bad)(`${row.rule} fires where marked: %s`, (source) => {
      const { findings, ok } = checkScript(source, "t.js");
      expect(findings.map((f) => f.rule)).toEqual(
        marks(source).map(() => row.rule),
      );
      expect(findings.map((f) => `${f.line}:${f.column}`)).toEqual(
        marks(source),
      );
      expect(ok).toBe(findings[0]?.severity !== "error");
      for (const f of findings) {
        expect(f.message).toMatch(/[^.]\.$/);
        expect(f.fix).toMatch(/\.$/);
      }
    });
    test.each(row.good)(`${row.rule} fixed: %s`, (source) => {
      expect(checkScript(source, "t.js").findings).toEqual([]);
    });
  }
});

test("TypeScript syntax parses", () => {
  const report = checkScript(
    wrap(
      'type Reply = { x: string };\nconst r = (await agent("p", { label: "a", schema: s })) as Reply;\nconst n: number = r.x.length;\nlog(n);',
    ),
    "t.ts",
  );
  expect(report).toMatchObject({ ok: true, findings: [] });
});

const repo = resolve(import.meta.dir, "../..");
const check = (path: string) =>
  checkScript(readFileSync(resolve(repo, path), "utf8"), path);

test("reference-survey passes with its meta and outline", () => {
  const report = check("tests/workflow/fixtures/workflows/reference-survey.js");
  expect(report.ok).toBe(true);
  expect(report.findings).toEqual([]);
  expect(report.meta?.name).toBe("reference-survey");
  expect(report.meta?.input?.required).toEqual(["product", "perspectives"]);
  const [find, write, bundle] = report.outline.phases;
  expect(report.outline.phases.map((p) => p.title)).toEqual([
    "참고 대상 찾기",
    "원페이저 작성",
    "묶기",
  ]);
  expect(find?.steps).toEqual([
    {
      kind: "agent",
      label: "스카우트 · 후보 5개",
      line: 47,
      parallel: false,
      repeated: false,
      hasSchema: true,
    },
  ]);
  expect(write?.steps).toEqual([
    {
      kind: "agent",
      label: "분석가 · ${candidate.name}",
      line: 61,
      parallel: true,
      repeated: true,
      hasSchema: true,
    },
  ]);
  expect(bundle?.steps).toEqual([]);
});

test("harness-shorts passes with its meta and outline", () => {
  const report = check("tests/workflow/fixtures/workflows/harness-shorts.js");
  expect(report.ok).toBe(true);
  expect(report.findings).toEqual([]);
  expect(report.meta?.name).toBe("harness-shorts");
  expect(report.meta?.input?.required).toEqual(["requirements", "drafts"]);
  const phases = report.outline.phases;
  expect(phases[0]).toMatchObject({ title: "제작 브리프", line: 143 });
  expect(phases[0]?.steps.map((s) => s.label)).toEqual(["총괄 · 제작 브리프"]);
  const pilot = phases.find((p) => p.title === "파일럿 훅과 장면표");
  expect(pilot?.steps.map((s) => [s.label, s.repeated])).toEqual([
    ["작가 · 1편 훅", false],
    ["작가 · 1편", false],
  ]);
  const rest = phases.find((p) => p.title === "나머지 4편 병렬 작성");
  expect(rest?.steps).toEqual([
    {
      kind: "agent",
      label: "작가 · ${episode}편",
      line: 211,
      parallel: true,
      repeated: true,
      hasSchema: true,
    },
  ]);
  const commands = phases
    .flatMap((p) => p.steps)
    .filter((s) => s.kind === "command");
  expect(commands.length).toBeGreaterThan(0);
  expect(
    commands.every((s) => s.repeated && s.line >= 108 && s.line <= 135),
  ).toBe(true);
  expect(phases.at(-1)).toMatchObject({ title: "총괄 편집과 납품", steps: [] });
});

test("a script that loads modules with createRequire fails only on that", () => {
  const report = check("tests/workflow/fixtures/workflows/create-require.js");
  expect(report.findings.filter((f) => f.severity === "error")).toMatchObject([
    { rule: "module-load", line: 2 },
  ]);
});

test("Date.now(), new Date() and Math.random() make the check fail", () => {
  for (const call of ["Date.now()", "new Date()", "Math.random()"])
    expect(checkScript(wrap(`log(${call});`), "t.js")).toMatchObject({
      ok: false,
      findings: [{ rule: "nondeterminism", severity: "error" }],
    });
});

test("a method parameter can use a former host name", () => {
  const report = checkScript(
    wrap(
      "const f={run(workflow){return workflow(1)}}; class C{ run(budget){return budget.remaining()} } try {} catch (pipeline) {log(pipeline.message)}",
    ),
    "t.js",
  );
  expect(report.findings).toEqual([]);
});
describe("resume", () => {
  test.each([
    "with ({folder: '.'}) { log(folder); }",
    "function label(s,s) {}",
    "function odd(await) {return await;}",
    "const y = new.target;",
  ])("host syntax stays visible to the command check: %s", (body) => {
    const report = checkScript(
      wrap(body + "\nawait (exec)(['pwd']);\nawait fetch?.(args.url);"),
      "t.js",
    );
    expect(report.resume).toEqual({
      supported: false,
      blockers: [
        { line: 4, column: 7, call: "exec" },
        { line: 5, column: 7, call: "fetch" },
      ],
    });
  });

  test("reference-survey can be resumed", () => {
    expect(
      check("tests/workflow/fixtures/workflows/reference-survey.js").resume,
    ).toEqual({ supported: true, blockers: [] });
  });

  test("harness-shorts cannot, because of its fetch and both its exec calls", () => {
    const report = check("tests/workflow/fixtures/workflows/harness-shorts.js");
    expect(report.ok).toBe(true);
    expect(report.resume).toEqual({
      supported: false,
      blockers: [
        { line: 84, column: 28, call: "fetch" },
        { line: 119, column: 27, call: "exec" },
        { line: 123, column: 26, call: "exec" },
      ],
    });
  });

  test("each exec or fetch site the run can reach is a blocker, once", () => {
    const source = wrap(
      [
        "const sh = (cmd) => exec(cmd);",
        "function unused() { return fetch(args.url); }",
        'await sh("a");',
        'await sh("b");',
        "await parallel([() => fetch(args.url)]);",
      ].join("\n"),
    );
    expect(checkScript(source, "t.js").resume).toEqual({
      supported: false,
      blockers: [
        { line: 3, column: 21, call: "exec" },
        { line: 7, column: 23, call: "fetch" },
      ],
    });
  });

  test("a script that defines its own exec has no blocker", () => {
    const source = wrap('function exec(x) { return x; }\nlog(exec("a"));');
    expect(checkScript(source, "t.js").resume).toEqual({
      supported: true,
      blockers: [],
    });
  });
});
