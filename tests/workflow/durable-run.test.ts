import { expect, test } from "bun:test";
import { randomUUID } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { AppendHook } from "../../src/workflow/journal";
import { projectRecord, readJournal } from "../../src/workflow/journal";
import { createOrcaRunner } from "../../src/workflow/orca-runner";
import type { RunRecord } from "../../src/workflow/record";
import { resumeWorkflow, runWorkflow } from "../../src/workflow/script-host";
import { fakeOrca } from "./support/fake-orca";

// The host, the Orca runner and the fake CLI together: the path a real run takes. The other
// durability tests cover each half with a stand-in for the other.

const SCRIPT = `export const meta = { name: "pair" };
phase("Work");
const [a, b] = await parallel(
  [() => agent("Do A", { label: "a" }), () => agent("Do B", { label: "b" })],
  { minOk: "all" },
);
phase("Wrap up");
const c = await agent(\`Join \${a} and \${b}\`, { label: "c", effort: "low" });
return { deliverables: [{ filename: "out.md", markdown: [a, b, c].join("\\n") }] };
`;

class Crashed extends Error {}

/** One Orca with workers that report as soon as they are started, and one run folder. */
function world() {
  const root = mkdtempSync(join(tmpdir(), "durable-run-"));
  const file = join(root, "pair.js");
  writeFileSync(file, SCRIPT);
  const fake = fakeOrca(root);
  const reported = new Set<string>();
  const workers = setInterval(() => {
    let started: ReturnType<typeof fake.state>["workers"];
    try {
      started = fake.state().workers;
    } catch {
      return; // the fake was writing its state file; the next tick reads it whole
    }
    for (const w of Object.values(started)) {
      if (reported.has(w.dispatchId)) continue;
      reported.add(w.dispatchId);
      fake.report(w.dispatchId, "succeeded", `reply to ${w.title}`);
    }
  }, 10);
  return {
    fake,
    file,
    directory: join(root, "run"),
    workspace: root,
    done() {
      clearInterval(workers);
      fake.remove();
      rmSync(root, { recursive: true, force: true });
    },
  };
}
type World = ReturnType<typeof world>;

/** One engine process. It dies right after its `dieAt`-th journal line reached disk. */
async function engine(w: World, mode: "start" | "resume", dieAt?: number) {
  let appends = 0;
  let dead = false;
  const onAppend: AppendHook = (_event, stage) => {
    // A dead process writes nothing more, so its runner cannot note and therefore cannot act.
    if (dead) throw new Crashed();
    if (stage === "after" && ++appends === dieAt) {
      dead = true;
      throw new Crashed();
    }
  };
  const options = {
    runner: (notebook: Parameters<typeof createOrcaRunner>[0]["notebook"]) =>
      createOrcaRunner({
        orca: w.fake.bin,
        title: "pair",
        notebook,
        group: { repo: w.workspace, name: "wf-pair-durable" },
      }),
    signal: new AbortController().signal,
    onAppend,
  };
  let record: RunRecord | undefined;
  try {
    record =
      mode === "start"
        ? await runWorkflow({
            ...options,
            file: w.file,
            runId: randomUUID(),
            workspace: w.workspace,
            directory: w.directory,
          })
        : await resumeWorkflow({ ...options, directory: w.directory });
  } catch (error) {
    if (!dead) throw error;
  }
  return { record: dead ? undefined : record, appends };
}

function outcome(w: World, record: RunRecord | undefined) {
  const state = w.fake.state();
  return {
    state: record?.state,
    failure: record?.failure,
    file: readFileSync(join(w.directory, "files", "out.md"), "utf8"),
    runs: Object.keys(state.runs).length,
    workers: Object.values(state.workers)
      .map((x) => x.title)
      .sort(),
    steps: record?.phases.flatMap((p) =>
      p.steps.map((s) => [s.id, s.title, s.state, s.agent, s.notApplied]),
    ),
  };
}

test("a run through the Orca runner survives the engine dying after any journal line", async () => {
  const clean = world();
  const first = await engine(clean, "start");
  const expected = outcome(clean, first.record);
  clean.done();
  expect(expected.state).toBe("passed");
  expect(expected.file).toBe("reply to a\nreply to b\nreply to c");
  expect(expected.runs).toBe(1);
  expect(expected.workers).toEqual(["a", "b", "c"]);
  // Effort without a model cannot be passed to Orca; the record says so (docs/orca-cli/s3.md C10).
  expect(JSON.stringify(expected.steps)).toContain("effort");

  const cases = Array.from({ length: first.appends - 1 }, (_, i) => i + 1);
  const failures: string[] = [];
  const one = async (dieAt: number) => {
    const w = world();
    try {
      await engine(w, "start", dieAt);
      // A journal that never got its first line holds no run to resume: that one is started again.
      // One that already holds the run's end has nothing left to do but be read.
      const journal = () => readJournal(w.directory);
      let record: RunRecord | undefined;
      for (let i = 0; i < 3 && !record; i++)
        record = journal().some((e) => e.type === "run.ended")
          ? projectRecord(journal(), w.directory)
          : (
              await engine(
                w,
                journal().some((e) => e.type === "run.accepted")
                  ? "resume"
                  : "start",
              )
            ).record;
      const got = outcome(w, record);
      if (JSON.stringify(got) !== JSON.stringify(expected))
        failures.push(`died after line ${dieAt}: ${JSON.stringify(got)}`);
    } catch (error) {
      failures.push(`died after line ${dieAt}: ${String(error)}`);
    } finally {
      w.done();
    }
  };
  for (let i = 0; i < cases.length; i += 6)
    await Promise.all(cases.slice(i, i + 6).map(one));
  expect(failures).toEqual([]);
}, 180_000);
