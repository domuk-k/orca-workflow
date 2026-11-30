import { randomUUID } from "node:crypto";
import {
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  statSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { type CheckReport, checkScript } from "./check-script";
import { type Fixture, FixtureSchema, replayRunner } from "./replay-runner";
import { driveRun } from "./run-engine";
import { testFileOf } from "./run-service";
import { resultFile } from "./run-store";
import { readWorkflowFile } from "./workflow-file";

/** What one authoring command prints and exits with: 0 clean, 1 the file needs work, 2 usage. */
type Outcome = { exitCode: 0 | 1 | 2; output: string };

const TEST_FILE_SHAPE = `It must hold JSON like
  { "cases": [ { "name": "happy path", "args": { ... },
      "replies": [ { "label": "<agent label, * and ? allowed>", "reply": <text or JSON> } ] } ] }
Each agent call takes the first reply whose label (and optional "phase", "prompt") matches.
A case may add "expect": { "files": { "<result file>": ["<text it holds>"] } }, or { "fails": "<text of the failure>" } for a run that must fail.`;

function read(file: string): { source: string } | Outcome {
  try {
    return { source: readWorkflowFile(file) };
  } catch (error) {
    return {
      exitCode: 2,
      output: `Cannot read ${file}: ${error instanceof Error ? error.message : String(error)}. Give the path of a regular .js file of at most 256 KiB (not a symlink).`,
    };
  }
}

function checkText(file: string, report: CheckReport) {
  const lines = report.findings.flatMap((f) => [
    `${file}:${f.line}:${f.column} ${f.severity} ${f.rule}: ${f.message}`,
    `  fix: ${f.fix}`,
  ]);
  const errors = report.findings.filter((f) => f.severity === "error").length;
  const warnings = report.findings.length - errors;
  lines.push(
    report.findings.length
      ? `${errors} error${errors === 1 ? "" : "s"}, ${warnings} warning${warnings === 1 ? "" : "s"}.`
      : "No findings.",
  );
  const { supported, blockers } = report.resume;
  lines.push(
    supported
      ? "Resume: a crashed run of this script can be resumed."
      : blockers.length
        ? `Resume: a crashed run of this script cannot be resumed, because it calls ${blockers
            .map((b) => `${b.call}() at ${file}:${b.line}:${b.column}`)
            .join(", ")}.`
        : "Resume: a crashed run of this script cannot be resumed until it parses.",
  );
  return lines.join("\n");
}

/** `workflow-check`: the static check, without running the script. */
export function checkCommand(file: string, json = false): Outcome {
  const got = read(file);
  if ("exitCode" in got) return got;
  const report = checkScript(got.source, file);
  return {
    exitCode: report.ok ? 0 : 1,
    output: json ? JSON.stringify(report, null, 2) : checkText(file, report),
  };
}

/**
 * `workflow-test`: every recorded case (or the one named) run through the real script host with
 * the replay runner, each in its own temporary run folder that is removed afterwards.
 */
export async function testCommand(
  file: string,
  caseName?: string,
  show = false,
): Promise<Outcome> {
  const got = read(file);
  if ("exitCode" in got) return got;
  const report = checkScript(got.source, file);
  if (!report.ok)
    return {
      exitCode: 1,
      output: `${checkText(file, report)}\nThe cases were not run: fix the errors above first.`,
    };

  const script = resolve(file);
  if (
    basename(dirname(script)) !== "workflows" ||
    basename(dirname(dirname(script))) !== ".odw"
  )
    return {
      exitCode: 2,
      output: `${file} is not in a .odw/workflows/ folder. workflow-test runs <project>/.odw/workflows/<name>.js against <project>/.odw/tests/<name>.json.`,
    };
  const testFile = testFileOf(script);
  let fixture: Fixture;
  try {
    const parsed = FixtureSchema.safeParse(
      JSON.parse(readWorkflowFile(testFile)),
    );
    if (!parsed.success)
      return {
        exitCode: 1,
        output: `${testFile} is not a valid test file: ${parsed.error.issues
          .map((i) => `${i.path.join(".") || "(top)"} ${i.message}`)
          .join("; ")}\n${TEST_FILE_SHAPE}`,
      };
    fixture = parsed.data;
  } catch (error) {
    const missing = (error as NodeJS.ErrnoException).code === "ENOENT";
    return {
      exitCode: 1,
      output: missing
        ? `No test file at ${testFile}.\n${TEST_FILE_SHAPE}`
        : `Cannot read ${testFile}: ${error instanceof Error ? error.message : String(error)}\n${TEST_FILE_SHAPE}`,
    };
  }

  const cases = caseName
    ? fixture.cases.filter((c) => c.name === caseName)
    : fixture.cases;
  if (!cases.length)
    return {
      exitCode: caseName ? 2 : 1,
      output: caseName
        ? `${testFile} has no case named "${caseName}". Its cases: ${fixture.cases.map((c) => `"${c.name}"`).join(", ") || "none"}.`
        : `${testFile} has no cases.\n${TEST_FILE_SHAPE}`,
    };

  // The project the script belongs to, as the panel's workspace would name it.
  const workspace = realpathSync(dirname(dirname(dirname(script))));
  const lines: string[] = [];
  let passed = 0;
  for (const testCase of cases) {
    const expected = testCase.expect;
    const directory = mkdtempSync(join(tmpdir(), "workflow-test-"));
    try {
      const driven = await driveRun(directory, {
        runner: (notebook) => replayRunner(fixture, testCase.name, notebook),
        start: {
          file: script,
          args: testCase.args,
          runId: randomUUID(),
          workspace,
        },
      });
      if ("refused" in driven) {
        lines.push(`fail ${testCase.name}`, `  refused: ${driven.refused}`);
        continue;
      }
      const { record } = driven;
      if (expected?.fails !== undefined) {
        const ended = `${record.state}${record.failure ? `: ${record.failure}` : ""}`;
        if (
          record.state === "failed" &&
          record.failure?.includes(expected.fails)
        ) {
          passed += 1;
          lines.push(
            `pass ${testCase.name}`,
            `  failed as expected: ${record.failure}`,
          );
        } else
          lines.push(
            `fail ${testCase.name}`,
            `  expected the run to fail with "${expected.fails}", but it ${record.state === "passed" ? "passed" : `ended ${ended}`}`,
          );
        continue;
      }
      if (record.state === "passed") {
        const result = (name: string) => resultFile(directory, name);
        const unmet = Object.entries(expected?.files ?? {}).flatMap(
          ([name, wanted]) => {
            if (!record.files.includes(name))
              return [
                `  expected a result file ${name}, but the run wrote ${record.files.join(", ") || "none"}`,
              ];
            const content = readFileSync(result(name), "utf8");
            return wanted
              .filter((text) => !content.includes(text))
              .map(
                (text) =>
                  `  expected ${name} to contain "${text}", but it does not`,
              );
          },
        );
        if (unmet.length) lines.push(`fail ${testCase.name}`, ...unmet);
        else {
          passed += 1;
          const files = record.files.map(
            (name) => `${name} (${statSync(result(name)).size} bytes)`,
          );
          lines.push(
            `pass ${testCase.name}`,
            `  files: ${files.join(", ") || "none"}`,
          );
        }
        // The run folder is removed below, so this is the only place an author can read a result.
        if (show)
          for (const name of record.files)
            lines.push(
              `--- ${name}`,
              readFileSync(result(name), "utf8").trimEnd(),
              "---",
            );
        continue;
      }
      lines.push(
        `fail ${testCase.name}`,
        `  run ended ${record.state}${record.failure ? `: ${record.failure}` : ""}`,
      );
      for (const phase of record.phases)
        for (const step of phase.steps)
          if (step.state !== "done")
            lines.push(
              `  step ${step.id} "${step.title}" in phase "${phase.title}" ${step.state}${step.failure ? `: ${step.failure}` : ""}`,
            );
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  }
  lines.push(`${passed} of ${cases.length} cases passed.`);
  return {
    exitCode: passed === cases.length ? 0 : 1,
    output: lines.join("\n"),
  };
}
