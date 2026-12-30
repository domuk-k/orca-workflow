import { afterAll, describe, expect, test } from "bun:test";
import { randomUUID } from "node:crypto";
import {
  appendFileSync,
  mkdtempSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type {
  AgentRunner,
  RunnerNotebook,
} from "../../src/workflow/agent-runner";
import {
  type AppendHook,
  JOURNAL_FILE,
  JOURNAL_LOCK,
  type JournalEvent,
  JournalRefused,
  readJournal,
  takeLock,
} from "../../src/workflow/journal";
import { replayRunner } from "../../src/workflow/replay-runner";
import { readRunState } from "../../src/workflow/run-state";
import { scriptCopy } from "../../src/workflow/run-store";
import { resumeWorkflow, runWorkflow } from "../../src/workflow/script-host";

const repo = join(import.meta.dir, "../..");
const folder = () => mkdtempSync(join(tmpdir(), "run-state-"));
class Crashed extends Error {}

const replies = (notebook?: RunnerNotebook) =>
  replayRunner(
    { cases: [{ name: "c", replies: [], default: { reply: "ok" } }] },
    "c",
    notebook,
  );
const dies =
  (at: (event: JournalEvent) => boolean): AppendHook =>
  (event, stage) => {
    if (stage === "after" && at(event)) throw new Crashed();
  };

/** One run of a small script. With `onAppend` throwing, the process stands for one that died. */
async function run(
  body: string,
  options: {
    onAppend?: AppendHook;
    runner?: (notebook: RunnerNotebook) => AgentRunner;
    signal?: AbortSignal;
  } = {},
) {
  const file = join(folder(), "workflow.js");
  writeFileSync(file, `export const meta = { name: "t" };\n${body}\n`);
  const directory = folder();
  await runWorkflow({
    file,
    runId: randomUUID(),
    workspace: repo,
    directory,
    runner: options.runner ?? replies,
    signal: options.signal ?? new AbortController().signal,
    onAppend: options.onAppend,
  }).catch((error) => {
    if (!(error instanceof Crashed)) throw error;
  });
  return directory;
}
const TWO = `await agent("a", { label: "a" });\nreturn await agent("b", { label: "b" });`;
const died = () =>
  run(TWO, { onAppend: dies((e) => e.type === "step.attached") });

const children: { kill(): void }[] = [];
afterAll(() => {
  for (const child of children) child.kill();
});
/** A real process that is alive, named in the run's lock as its engine. */
function heldByLiveProcess(directory: string) {
  const child = Bun.spawn(["sleep", "30"]);
  children.push(child);
  writeFileSync(join(directory, JOURNAL_LOCK), String(child.pid));
  return child.pid;
}
/** The pid of a process that has ended. */
const deadPid = () => Bun.spawnSync(["true"]).pid;

/** What `resumeWorkflow` says when it refuses, or undefined when it took the run. */
const resumeSays = (directory: string) =>
  resumeWorkflow({
    directory,
    runner: replies,
    signal: new AbortController().signal,
  }).then(
    () => undefined,
    (error: Error) => error.message,
  );

describe("readRunState", () => {
  test("a run that ended: its record, last write and why it cannot be resumed", async () => {
    const directory = await run(TWO);
    const entries = readJournal(directory);
    const state = readRunState(directory);
    expect(state.engine).toBe("ended");
    expect(state.pid).toBeUndefined();
    expect(state.record.state).toBe("passed");
    expect(state.lastWrittenAt).toBe(entries.at(-1)?.at ?? -1);
    expect(state.resume).toEqual({
      possible: false,
      reason: "the run already ended passed",
    });
    expect(state.stopRequested).toBe(false);
    expect(state.workspace).toBeUndefined();
  });

  test("a live process in the lock is a running engine, and reading changes nothing", async () => {
    const directory = await died();
    const pid = heldByLiveProcess(directory);
    const journal = readFileSync(join(directory, JOURNAL_FILE), "utf8");
    const state = readRunState(directory);
    expect(state.engine).toBe("running");
    expect(state.pid).toBe(pid);
    expect(state.resume.possible).toBe(false);
    expect(state.resume.reason).toContain(`is held by process ${pid}`);
    expect(readFileSync(join(directory, JOURNAL_FILE), "utf8")).toBe(journal);
    expect(readFileSync(join(directory, JOURNAL_LOCK), "utf8")).toBe(
      String(pid),
    );
  });

  test("a lock left by a dead process is an interrupted run that can be resumed", async () => {
    const directory = await died();
    writeFileSync(join(directory, JOURNAL_LOCK), String(deadPid()));
    const state = readRunState(directory);
    expect(state.engine).toBe("interrupted");
    expect(state.pid).toBeUndefined();
    expect(state.resume).toEqual({ possible: true });
    expect(state.record.state).toBe("running");
  });

  test("cleanup excludes the engine even when it attempts to resume directly", async () => {
    const directory = await died();
    const release = takeLock(join(directory, JOURNAL_LOCK), "cleanup");
    try {
      const state = readRunState(directory);
      expect(state.engine).toBe("interrupted");
      expect(state.pid).toBeUndefined();
      expect(state.resume.possible).toBe(false);
      expect(await resumeSays(directory)).toBe(state.resume.reason);
    } finally {
      release();
    }
    expect(await resumeSays(directory)).toBeUndefined();
    expect(readRunState(directory).record.state).toBe("passed");
  });

  test("a run reopened after an unknown end and then killed is interrupted, not ended", async () => {
    const lost = (): AgentRunner => ({
      ...replies(),
      wait: async () => ({ outcome: "unknown", reason: "Orca is not running" }),
    });
    const directory = await run(TWO, { runner: lost });
    expect(readRunState(directory)).toMatchObject({
      engine: "ended",
      resume: { possible: true },
      record: { state: "unknown" },
    });
    await resumeWorkflow({
      directory,
      runner: replies,
      signal: new AbortController().signal,
      onAppend: dies((e) => e.type === "engine.started"),
    }).catch((error) => {
      if (!(error instanceof Crashed)) throw error;
    });
    const state = readRunState(directory);
    expect(state.engine).toBe("interrupted");
    expect(state.record.state).toBe("running");
    expect(state.record.endedAt).toBeUndefined();
    expect(state.resume).toEqual({ possible: true });
  });

  test("every reason a resume is refused reads the same as resumeWorkflow says it", async () => {
    const stopped = new AbortController();
    stopped.abort();
    const edited = await died();
    appendFileSync(scriptCopy(edited), "\n// edited\n");
    const running = await died();
    heldByLiveProcess(running);
    const cases: [string, string][] = [
      [
        "no accepted run",
        await run(TWO, {
          onAppend: dies((e) => e.type === "run.accepted"),
        }).then((d) => {
          writeFileSync(join(d, JOURNAL_FILE), "");
          return d;
        }),
      ],
      ["passed", await run(TWO)],
      ["failed", await run(`throw new Error("boom");`)],
      ["stopped", await run(TWO, { signal: stopped.signal })],
      [
        "exec",
        await run(`await exec("true");\nreturn 1;`, {
          onAppend: dies((e) => e.type === "external.used"),
        }),
      ],
      ["edited script", edited],
      ["running", running],
    ];
    for (const [name, directory] of cases) {
      const state = readRunState(directory);
      expect(state.resume.possible, name).toBe(false);
      expect(state.resume.reason, name).toBeDefined();
      expect(await resumeSays(directory), name).toBe(state.resume.reason);
    }
  });

  test("a run that can be resumed is one resumeWorkflow takes", async () => {
    const directory = await died();
    expect(readRunState(directory).resume.possible).toBe(true);
    expect(await resumeSays(directory)).toBeUndefined();
    expect(readRunState(directory).record.state).toBe("passed");
  });

  test("the workspace is the last one the runner noted, with only its path and branch", async () => {
    const noting = (notebook: RunnerNotebook): AgentRunner => {
      const inner = replies(notebook);
      return {
        ...inner,
        start: async (request, signal) => {
          notebook.note(
            request.title === "a"
              ? { kind: "workspace", path: "/old", branch: "wf-old" }
              : {
                  kind: "workspace",
                  path: "/shared",
                  branch: "wf-t",
                  extra: 1,
                },
          );
          notebook.note({ kind: "dispatch", path: "/not-a-workspace" });
          return inner.start(request, signal);
        },
      };
    };
    const directory = await run(TWO, { runner: noting });
    expect(readRunState(directory).workspace).toEqual({
      path: "/shared",
      branch: "wf-t",
      noted: expect.any(Number),
      // No folder at /shared, and nothing here removed it.
      state: "gone",
    });
  });

  test("a stop the run was asked for shows", async () => {
    const stopped = new AbortController();
    stopped.abort();
    const state = readRunState(await run(TWO, { signal: stopped.signal }));
    expect(state.stopRequested).toBe(true);
    expect(state.record.state).toBe("stopped");
  });

  test("a folder with no journal, or a broken one, is an error", async () => {
    expect(() => readRunState(folder())).toThrow("holds no run journal");
    const directory = await died();
    const lines = readFileSync(join(directory, JOURNAL_FILE), "utf8").split(
      "\n",
    );
    lines[1] = "not json";
    writeFileSync(join(directory, JOURNAL_FILE), lines.join("\n"));
    expect(() => readRunState(directory)).toThrow(JournalRefused);
  });
});
