import { expect, test } from "bun:test";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { checkCommand, testCommand } from "../../src/workflow/authoring";

const examples = join(import.meta.dir, "../../examples");

for (const name of ["code-review", "release-notes", "research-compare"]) {
  test(`the ${name} example checks clean and replays after copying it into a project`, async () => {
    const root = mkdtempSync(join(tmpdir(), "workflow-example-"));
    try {
      const workflows = join(root, ".odw", "workflows");
      const tests = join(root, ".odw", "tests");
      mkdirSync(workflows, { recursive: true });
      mkdirSync(tests, { recursive: true });
      const script = join(workflows, `${name}.js`);
      copyFileSync(join(examples, "workflows", `${name}.js`), script);
      copyFileSync(
        join(examples, "tests", `${name}.json`),
        join(tests, `${name}.json`),
      );

      expect(checkCommand(script)).toEqual({
        exitCode: 0,
        output:
          "No findings.\nResume: a crashed run of this script can be resumed.",
      });
      const replay = await testCommand(script);
      expect(replay.output).toMatch(/\b([1-9]\d*) of \1 cases passed\.$/);
      expect(replay.exitCode).toBe(0);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
}
