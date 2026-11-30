import { afterEach, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { checkCommand, testCommand } from "../../src/workflow/authoring";

const FIXTURES = join(import.meta.dir, "fixtures", "workflows");
const CLEAN = `export const meta = { name: "one" };
const a = await agent("Say hi", { label: "hi" });
return { deliverables: [{ filename: "out.md", markdown: a }] };
`;

const cleanups: string[] = [];
afterEach(() => {
  for (const path of cleanups.splice(0))
    rmSync(path, { recursive: true, force: true });
});

/** A project folder with the `.odw/workflows` + `.odw/tests` layout the engine reads. */
function project(name: string, script: string, cases?: unknown) {
  const root = realpathSync(mkdtempSync(join(tmpdir(), "authoring-")));
  cleanups.push(root);
  mkdirSync(join(root, ".odw", "workflows"), { recursive: true });
  mkdirSync(join(root, ".odw", "tests"), { recursive: true });
  const file = join(root, ".odw", "workflows", `${name}.js`);
  writeFileSync(file, script);
  if (cases !== undefined)
    writeFileSync(
      join(root, ".odw", "tests", `${name}.json`),
      JSON.stringify(cases),
    );
  return { root, file };
}
const runFolders = () =>
  readdirSync(tmpdir()).filter((n) => n.startsWith("workflow-test-"));

test("a clean file checks clean and exits 0", () => {
  const { file } = project("one", CLEAN);
  expect(checkCommand(file)).toEqual({
    exitCode: 0,
    output:
      "No findings.\nResume: a crashed run of this script can be resumed.",
  });
});

test("an error names file:line:column, the rule and a fix, and exits 1", () => {
  const { exitCode, output } = checkCommand(
    join(FIXTURES, "create-require.js"),
  );
  expect(exitCode).toBe(1);
  const [first, fix] = output.split("\n");
  expect(first).toBe(
    `${join(FIXTURES, "create-require.js")}:2:16 error module-load: \`process.getBuiltinModule("module").createRequire()\` loads a module, and a workflow runs with only the host's names in scope.`,
  );
  expect(fix).toStartWith("  fix: ");
  expect(output).toContain("\n1 error, 4 warnings.\n");
});

test("--json prints the report and nothing else", () => {
  const { file } = project("one", CLEAN);
  const report = JSON.parse(checkCommand(file, true).output);
  expect(report.ok).toBe(true);
  expect(report.resume).toEqual({ supported: true, blockers: [] });
});

test("an unreadable file is a usage problem", () => {
  const { output, exitCode } = checkCommand("/nonexistent/x.js");
  expect(exitCode).toBe(2);
  expect(output).toStartWith("Cannot read /nonexistent/x.js");
});

test("workflow-test passes the recorded fixture pair and leaves no run folder", async () => {
  const before = runFolders();
  const { file } = project(
    "reference-survey",
    readFileSync(join(FIXTURES, "reference-survey.js"), "utf8"),
  );
  copyFileSync(
    join(FIXTURES, "reference-survey.json"),
    join(file, "..", "..", "tests", "reference-survey.json"),
  );
  const { exitCode, output } = await testCommand(file);
  expect(output).toMatch(/^pass 기록된 응답\n {2}files: .+\.md \(\d+ bytes\)/);
  expect(output).toEndWith("1 of 1 cases passed.");
  expect(exitCode).toBe(0);
  expect(runFolders()).toEqual(before);
});

test("--show prints what each result file holds, since the run folder is gone afterwards", async () => {
  const { file } = project("one", CLEAN, {
    cases: [{ name: "answered", replies: [{ label: "hi", reply: "hello" }] }],
  });
  expect((await testCommand(file, undefined, true)).output).toBe(
    [
      "pass answered",
      "  files: out.md (5 bytes)",
      "--- out.md",
      "hello",
      "---",
      "1 of 1 cases passed.",
    ].join("\n"),
  );
});

test("an agent no reply answers fails its case and names the step", async () => {
  const { file, root } = project("one", CLEAN, {
    cases: [
      { name: "answered", replies: [{ label: "hi", reply: "hello" }] },
      { name: "silent", replies: [{ label: "other", reply: "x" }] },
    ],
  });
  const { exitCode, output } = await testCommand(file);
  expect(exitCode).toBe(1);
  expect(output).toBe(
    [
      "pass answered",
      "  files: out.md (5 bytes)",
      "fail silent",
      '  run ended failed: agent "hi" failed: unscripted agent `hi`: no reply entry matches it and the case has no default (line 2)',
      '  step 1 "hi" in phase "Workflow steps" failed: unscripted agent `hi`: no reply entry matches it and the case has no default',
      "1 of 2 cases passed.",
    ].join("\n"),
  );
  expect(readdirSync(root)).toEqual([".odw"]);
  expect((await testCommand(file, "answered")).exitCode).toBe(0);
  expect((await testCommand(file, "nope")).exitCode).toBe(2);
});

test("expect.files passes when each named file holds each string, and names what is missing", async () => {
  const hello = [{ label: "hi", reply: "hello world" }];
  const { file } = project("one", CLEAN, {
    cases: [
      {
        name: "holds",
        replies: hello,
        expect: { files: { "out.md": ["hello", "world"] } },
      },
      {
        name: "lacks",
        replies: hello,
        expect: { files: { "out.md": ["hello", "moon", "sun"] } },
      },
      {
        name: "elsewhere",
        replies: hello,
        expect: { files: { "brief.md": ["hello"] } },
      },
    ],
  });
  const { exitCode, output } = await testCommand(file);
  expect(exitCode).toBe(1);
  expect(output).toBe(
    [
      "pass holds",
      "  files: out.md (11 bytes)",
      "fail lacks",
      '  expected out.md to contain "moon", but it does not',
      '  expected out.md to contain "sun", but it does not',
      "fail elsewhere",
      "  expected a result file brief.md, but the run wrote out.md",
      "1 of 3 cases passed.",
    ].join("\n"),
  );
});

test("expect.fails passes only a run that fails with that text", async () => {
  const { file } = project("one", CLEAN, {
    cases: [
      {
        name: "fails by design",
        replies: [{ label: "hi", fail: "no network" }],
        expect: { fails: "no network" },
      },
      {
        name: "fails otherwise",
        replies: [{ label: "hi", fail: "disk full" }],
        expect: { fails: "no network" },
      },
      {
        name: "passes",
        replies: [{ label: "hi", reply: "hello" }],
        expect: { fails: "no network" },
      },
    ],
  });
  const { exitCode, output } = await testCommand(file);
  expect(exitCode).toBe(1);
  expect(output).toBe(
    [
      "pass fails by design",
      '  failed as expected: agent "hi" failed: recorded failure: no network (line 2)',
      "fail fails otherwise",
      '  expected the run to fail with "no network", but it ended failed: agent "hi" failed: recorded failure: disk full (line 2)',
      "fail passes",
      '  expected the run to fail with "no network", but it passed',
      "1 of 3 cases passed.",
    ].join("\n"),
  );
  expect((await testCommand(file, "fails by design")).exitCode).toBe(0);
});

test("a malformed expect is refused with its path before any case runs", async () => {
  for (const [expectation, message] of [
    [{ fails: "x", files: { "out.md": ["y"] } }, "`fails` cannot be combined"],
    [{ contains: "x" }, 'Unrecognized key: "contains"'],
  ] as const) {
    const { file } = project("one", CLEAN, {
      cases: [{ name: "c", replies: [], expect: expectation }],
    });
    const { exitCode, output } = await testCommand(file);
    expect(exitCode).toBe(1);
    expect(output).toContain("is not a valid test file: cases.0.expect ");
    expect(output).toContain(message);
  }
});

test("input that fails meta.input fails the case with the validation message", async () => {
  const { file } = project(
    "typed",
    CLEAN.replace(
      '{ name: "one" }',
      '{ name: "typed", input: { type: "object", properties: { n: { type: "number" } }, required: ["n"] } }',
    ),
    { cases: [{ name: "bad", args: { n: "x" }, replies: [] }] },
  );
  const { exitCode, output } = await testCommand(file);
  expect(exitCode).toBe(1);
  expect(output).toContain(
    "  run ended failed: The input does not match meta.input:",
  );
});

test("a missing test file says where it looked and what it must hold", async () => {
  const { file, root } = project("one", CLEAN);
  const { exitCode, output } = await testCommand(file);
  expect(exitCode).toBe(1);
  expect(output).toStartWith(
    `No test file at ${join(root, ".odw", "tests", "one.json")}.\nIt must hold JSON like`,
  );
});

test("a file with check errors is refused before any case runs", async () => {
  const { file } = project("broken", "const x = ;", { cases: [] });
  const { exitCode, output } = await testCommand(file);
  expect(exitCode).toBe(1);
  expect(output).toContain(" error parse: ");
  expect(output).toEndWith(
    "The cases were not run: fix the errors above first.",
  );
});

test("the CLI entry runs workflow-check with no manifest", () => {
  const { file } = project("one", CLEAN);
  const cli = spawnSync(
    process.execPath,
    [
      join(import.meta.dir, "..", "..", "src", "cli", "main.ts"),
      "workflow-check",
      file,
    ],
    { encoding: "utf8" },
  );
  expect(cli.status).toBe(0);
  expect(cli.stdout).toBe(
    "No findings.\nResume: a crashed run of this script can be resumed.\n",
  );
});

test("the guide's own example checks clean and passes its own test file", async () => {
  const guide = readFileSync(
    join(import.meta.dir, "../../docs/WRITING-WORKFLOWS.md"),
    "utf8",
  );
  const block = (language: string) => {
    const found = guide.match(
      new RegExp(
        `\`\`\`${language}\\n(export const meta|\\{\\n {2}"workflow")[\\s\\S]*?\`\`\``,
      ),
    );
    if (!found) throw new Error(`The guide has no ${language} example`);
    return found[0].slice(language.length + 4, -3);
  };
  const { file } = project(
    "compare-notes",
    block("js"),
    JSON.parse(block("json")),
  );
  expect(checkCommand(file).output).toStartWith("No findings.");
  expect((await testCommand(file)).output).toMatch(
    /(\d+) of \1 cases passed\.$/,
  );
});
