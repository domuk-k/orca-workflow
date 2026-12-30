import { describe, expect, test } from "bun:test";
import { createHash, randomUUID } from "node:crypto";
import {
  appendFileSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  type AgentRequest,
  type AgentResult,
  type AgentRunner,
  type RunnerNotebook,
  StartUnconfirmed,
} from "../../src/workflow/agent-runner";
import {
  type AppendHook,
  JOURNAL_FILE,
  JOURNAL_LOCK,
  type JournalEvent,
  JournalRefused,
  openJournal,
  projectRecord,
  readJournal,
} from "../../src/workflow/journal";
import type { RunRecord } from "../../src/workflow/record";
import {
  type Fixture,
  FixtureSchema,
  replayRunner,
} from "../../src/workflow/replay-runner";
import { readRunState } from "../../src/workflow/run-state";
import { scriptCopy } from "../../src/workflow/run-store";
import {
  ResumeRefused,
  resumeWorkflow,
  runWorkflow,
} from "../../src/workflow/script-host";

const repo = join(import.meta.dir, "../..");
const workflows = join(import.meta.dir, "fixtures/workflows");
const survey = join(workflows, "reference-survey.js");
const surveyFixture = FixtureSchema.parse(
  JSON.parse(readFileSync(join(workflows, "reference-survey.json"), "utf8")),
);
const surveyCase = surveyFixture.cases[0] as Fixture["cases"][number];
const RUN_ID = "6f1c2a3b-4d5e-4f60-8a7b-9c0d1e2f3a4b";

class Crashed extends Error {}

const folder = () => mkdtempSync(join(tmpdir(), "resume-"));
const journalText = (directory: string) =>
  readFileSync(join(directory, JOURNAL_FILE), "utf8");
/** Ended for good: a run ended `unknown` may still be resumed. */
const ended = (directory: string) => {
  const last = readJournal(directory).at(-1);
  return last?.type === "run.ended" && last.state !== "unknown";
};
const sha256 = (content: string | Buffer) =>
  createHash("sha256").update(content).digest("hex");
/** The request digest as the journal contract defines it: sha256 of the canonical request. */
const requestDigest = (r: AgentRequest) =>
  sha256(
    JSON.stringify(
      {
        title: r.title,
        phase: r.phase,
        prompt: r.prompt,
        output: r.output,
        agent: r.agent,
        model: r.model,
        effort: r.effort,
        workspace: r.workspace,
      },
      (_, v) =>
        v && typeof v === "object" && !Array.isArray(v)
          ? Object.fromEntries(
              Object.entries(v).sort(([a], [b]) =>
                a < b ? -1 : a > b ? 1 : 0,
              ),
            )
          : v,
    ),
  );

/**
 * Everything every engine process of one run did, in order, across processes. With the run's
 * folder, every start and every result line is also checked against what is on disk then.
 */
function history(directory?: string) {
  return {
    directory,
    // Write-first rules seen broken, in words.
    broken: [] as string[],
    seq: 0,
    calls: [] as {
      seq: number;
      kind: string;
      requestId: string;
      args?: string;
    }[],
    stepRequest: new Map<string, string>(),
    // When a step's `done` end reached disk, by request id.
    doneAt: new Map<string, number>(),
  };
}
type History = ReturnType<typeof history>;

/**
 * One engine process. `crash` picks the append at which it dies: thrown from the journal's hook,
 * after which neither the journal nor the runner does anything more, as if the process were gone.
 */
function engine(
  world: History,
  crash?: (
    event: JournalEvent,
    stage: "before" | "after",
    n: number,
  ) => boolean,
  make: (notebook: RunnerNotebook) => AgentRunner = (notebook) =>
    replayRunner(surveyFixture, surveyCase.name, notebook),
) {
  let appends = 0;
  let dead = false;
  const die = () => {
    dead = true;
    throw new Crashed();
  };
  const onAppend: AppendHook = (event, stage) => {
    if (dead) die();
    if (stage === "before") {
      appends += 1;
      if (world.directory) writtenFirst(world, event);
    }
    if (stage === "before" && crash?.(event, stage, appends)) die();
    if (stage === "after") {
      world.seq += 1;
      if (event.type === "step.attached")
        world.stepRequest.set(event.id, event.handle.requestId ?? "");
      if (event.type === "step.ended" && event.state === "done") {
        const request = world.stepRequest.get(event.id) ?? "";
        // The first time counts: a later end of the same step must not hide a call before it.
        if (!world.doneAt.has(request)) world.doneAt.set(request, world.seq);
      }
      if (crash?.(event, stage, appends)) die();
    }
  };
  const runner = (notebook: RunnerNotebook): AgentRunner => {
    const inner = make(notebook);
    const log = (kind: string, requestId = "", args?: string) => {
      if (dead) die();
      world.seq += 1;
      world.calls.push({ seq: world.seq, kind, requestId, args });
    };
    return {
      start: async (request, signal) => {
        log("start", request.requestId, JSON.stringify(request));
        if (
          world.directory &&
          !readJournal(world.directory).some(
            (e) =>
              e.type === "step.started" && e.request === requestDigest(request),
          )
        )
          world.broken.push(
            `start of "${request.title}" before its step.started`,
          );
        return inner.start(request, signal);
      },
      wait: async (handle, signal) => (
        log("wait", handle.requestId), inner.wait(handle, signal)
      ),
      stop: async (handle) => (
        log("stop", handle.requestId), inner.stop(handle)
      ),
      close: () => inner.close(),
    };
  };
  return {
    runner,
    onAppend,
    appends: () => appends,
    signal: new AbortController().signal,
  };
}

/** Result files: none before they are declared, all of them, as declared, before the run passes. */
function writtenFirst(world: History, event: JournalEvent) {
  const files = join(world.directory ?? "", "files");
  if (
    event.type === "result.declared" &&
    existsSync(files) &&
    readdirSync(files).length
  )
    world.broken.push("result files written before result.declared");
  if (event.type === "run.ended" && event.state === "passed") {
    const declared = readJournal(world.directory ?? "")
      .filter((e) => e.type === "result.declared")
      .at(-1);
    for (const { filename, sha256: hash } of declared?.type ===
    "result.declared"
      ? declared.files
      : [])
      if (
        !existsSync(join(files, filename)) ||
        sha256(readFileSync(join(files, filename))) !== hash
      )
        world.broken.push(
          `run.ended before ${filename} was written as declared`,
        );
  }
}

const start = (
  directory: string,
  process: ReturnType<typeof engine>,
  file = survey,
) =>
  runWorkflow({
    file,
    args: surveyCase.args,
    runId: RUN_ID,
    workspace: repo,
    directory,
    ...process,
  });
const resume = (
  directory: string,
  process: ReturnType<typeof engine>,
  file?: string,
) => resumeWorkflow({ directory, file, ...process });
const crashed = (run: Promise<unknown>) =>
  run.then(
    () => {
      throw new Error("the process was meant to die");
    },
    (error) => {
      if (!(error instanceof Crashed)) throw error;
    },
  );

function results(directory: string) {
  const files = join(directory, "files");
  return Object.fromEntries(
    readdirSync(files)
      .sort()
      .map((name) => [name, readFileSync(join(files, name), "utf8")]),
  );
}
/** Every time a panel shows is there: the run's start and end, each step's start and end. */
function timed(directory: string) {
  const record = projectRecord(readJournal(directory), directory);
  const steps = record.phases.flatMap((p) => p.steps);
  return (
    record.createdAt > 0 &&
    (record.endedAt ?? 0) >= record.createdAt &&
    steps.length > 0 &&
    steps.every((s) => s.startedAt > 0 && (s.endedAt ?? 0) >= s.startedAt)
  );
}

/** The record with every time and the run's folder taken out. */
function timeless(directory: string) {
  return JSON.parse(
    JSON.stringify(projectRecord(readJournal(directory), ""), (key, value) =>
      ["createdAt", "startedAt", "endedAt"].includes(key) ? undefined : value,
    ),
  );
}

async function cleanRun() {
  const directory = folder();
  const world = history(directory);
  const process = engine(world);
  const record = await start(directory, process);
  expect(record.state).toBe("passed");
  expect(world.broken).toEqual([]);
  return {
    directory,
    appends: process.appends(),
    files: results(directory),
    record: timeless(directory),
  };
}

/** A survey run that died at an append the predicate picks. */
async function diedAt(
  crash: (event: JournalEvent, stage: "before" | "after", n: number) => boolean,
) {
  const directory = folder();
  const world = history(directory);
  await crashed(start(directory, engine(world, crash)));
  return { directory, world };
}

describe("resuming a run that died", () => {
  test("dying right after or right before any append, then resuming, gives the clean run's result", async () => {
    const clean = await cleanRun();
    expect(clean.appends).toBeGreaterThan(20);
    for (const stage of ["after", "before"] as const)
      for (let n = 1; n <= clean.appends; n += 1) {
        const where = `${stage} append ${n}`;
        const { directory, world } = await diedAt(
          (_, s, count) => s === stage && count === n,
        );
        if (stage === "before" && n === 1) {
          // Nothing was accepted, so there is no run to resume.
          await expect(resume(directory, engine(world))).rejects.toBeInstanceOf(
            ResumeRefused,
          );
          continue;
        }
        for (let tries = 0; !ended(directory); tries += 1) {
          expect(tries, where).toBeLessThan(3);
          await resume(directory, engine(world));
        }

        expect(results(directory), where).toEqual(clean.files);
        expect(timeless(directory), where).toEqual(clean.record);
        const argsById = new Map<string, Set<string>>();
        for (const call of world.calls.filter((c) => c.kind === "start"))
          argsById.set(
            call.requestId,
            (argsById.get(call.requestId) ?? new Set()).add(call.args ?? ""),
          );
        expect(
          [...argsById.values()].every((args) => args.size === 1),
          where,
        ).toBe(true);
        const late = world.calls.filter(
          (c) => c.seq > (world.doneAt.get(c.requestId) ?? Infinity),
        );
        expect(late, where).toEqual([]);
        expect(world.broken, where).toEqual([]);
        expect(timed(directory), where).toBe(true);
      }
  });

  test("dying while the result files are written: a resume writes all of them again", async () => {
    const clean = await cleanRun();
    const { directory } = clean;
    const lines = journalText(directory).trimEnd().split("\n");
    expect(JSON.parse(lines.at(-1) ?? "").type).toBe("run.ended");
    writeFileSync(
      join(directory, JOURNAL_FILE),
      `${lines.slice(0, -1).join("\n")}\n`,
    );
    const names = Object.keys(clean.files);
    for (const name of names.slice(2)) rmSync(join(directory, "files", name));
    writeFileSync(join(directory, "files", `${names[3]}.partial`), "half");

    const world = history();
    const record = await resume(directory, engine(world));
    expect(record.state).toBe("passed");
    expect(results(directory)).toEqual(clean.files);
    expect(world.calls.filter((c) => c.kind === "start")).toEqual([]);
  });

  test("a resumed script that would return other files fails the run instead of writing them", async () => {
    const { directory } = await cleanRun();
    const all = journalText(directory).trimEnd().split("\n");
    // Cut after the declared files: the run died before its end.
    const lines = all.slice(
      0,
      all.findIndex((line) => line.includes('"result.declared"')) + 1,
    );
    const declared = JSON.parse(lines.at(-1) ?? "");
    declared.files[0].sha256 = "0".repeat(64);
    lines[lines.length - 1] = JSON.stringify(declared);
    writeFileSync(join(directory, JOURNAL_FILE), `${lines.join("\n")}\n`);

    const record = await resume(directory, engine(history()));
    expect(record.state).toBe("failed");
    expect(record.failure).toContain("does not give the same result");
  });

  test("two resumes of the same run at once: one runs, the other is refused", async () => {
    const { directory, world } = await diedAt(
      (e, s) => s === "after" && e.type === "step.attached",
    );
    const [a, b] = await Promise.allSettled([
      resume(directory, engine(world)),
      resume(directory, engine(world)),
    ]);
    expect([a.status, b.status].sort()).toEqual(["fulfilled", "rejected"]);
    const refused = [a, b].find((r) => r.status === "rejected");
    expect((refused as PromiseRejectedResult).reason).toBeInstanceOf(
      JournalRefused,
    );
    expect(ended(directory)).toBe(true);
  });

  test("a lock left by a process that is gone is taken over", async () => {
    const { directory, world } = await diedAt(
      (e, s) => s === "after" && e.type === "step.attached",
    );
    const gone = Bun.spawnSync(["true"]).pid;
    writeFileSync(join(directory, JOURNAL_LOCK), String(gone));
    expect((await resume(directory, engine(world))).state).toBe("passed");
  });

  test("a held workflow lock refuses a new run", async () => {
    const lock = join(folder(), "workflow.lock");
    writeFileSync(lock, String(process.pid));
    await expect(
      runWorkflow({
        file: survey,
        args: surveyCase.args,
        runId: randomUUID(),
        workspace: repo,
        directory: folder(),
        workflowLock: lock,
        ...engine(history()),
      }),
    ).rejects.toThrow(/held by process/);
  });

  test("an edited script copy, or a changed file passed in, refuses the resume and leaves the journal as it was", async () => {
    const { directory, world } = await diedAt(
      (e, s) => s === "after" && e.type === "phase.opened",
    );
    const before = journalText(directory);
    const changed = join(folder(), "survey.js");
    writeFileSync(changed, `${readFileSync(survey, "utf8")}\n// edited\n`);
    await expect(resume(directory, engine(world), changed)).rejects.toThrow(
      "the script changed since this run began",
    );
    expect(journalText(directory)).toBe(before);

    const copy = scriptCopy(directory);
    const original = readFileSync(copy);
    appendFileSync(copy, "\n// edited\n");
    await expect(resume(directory, engine(world))).rejects.toThrow(
      "is not the script this run began with",
    );
    expect(journalText(directory)).toBe(before);

    writeFileSync(copy, original);
    expect((await resume(directory, engine(world), survey)).state).toBe(
      "passed",
    );
  });

  test("a recorded step that now asks for something else refuses the resume", async () => {
    const file = join(folder(), "workflow.js");
    writeFileSync(
      file,
      `export const meta = { name: "t" };
await agent(globalThis.__resumePrompt ?? "first", { label: "a" });
return await agent("second", { label: "b" });
`,
    );
    const world = history();
    const make = () =>
      replayRunner(
        { cases: [{ name: "c", replies: [], default: { reply: "ok" } }] },
        "c",
      );
    const directory = folder();
    await crashed(
      runWorkflow({
        file,
        runId: randomUUID(),
        workspace: repo,
        directory,
        ...engine(
          world,
          (e, s) => s === "after" && e.type === "step.ended",
          make,
        ),
      }),
    );
    const starts = world.calls.length;
    (globalThis as { __resumePrompt?: string }).__resumePrompt = "changed";
    try {
      await expect(
        resume(directory, engine(world, undefined, make)),
      ).rejects.toBeInstanceOf(ResumeRefused);
    } finally {
      delete (globalThis as { __resumePrompt?: string }).__resumePrompt;
    }
    expect(world.calls.slice(starts)).toEqual([]);
    expect(ended(directory)).toBe(false);
  });

  test("a run that used exec cannot be resumed", async () => {
    const file = join(folder(), "workflow.js");
    writeFileSync(
      file,
      `export const meta = { name: "t" };
await exec("true");
return await agent("x", { label: "x" });
`,
    );
    const directory = folder();
    await crashed(
      runWorkflow({
        file,
        runId: randomUUID(),
        workspace: repo,
        directory,
        exec: async () => ({
          stdout: "",
          stderr: "",
          exitCode: 0,
          timedOut: false,
        }),
        ...engine(
          history(),
          (e) => e.type === "step.started" && e.kind === "agent",
        ),
      }),
    );
    await expect(resume(directory, engine(history()))).rejects.toThrow(
      "this run used exec or fetch and cannot be resumed",
    );
  });

  test("a run asked to stop starts nothing when resumed: it stops its started agents and ends stopped", async () => {
    const file = join(folder(), "workflow.js");
    writeFileSync(
      file,
      `export const meta = { name: "t" };
await parallel(["a", "b"].map((label) => () => agent(label, { label })));
`,
    );
    const controller = new AbortController();
    let attached = 0;
    const hanging = (): AgentRunner => ({
      start: async (request) => ({
        handle: { requestId: request.requestId },
        launched: { agent: "t" },
      }),
      wait: () => new Promise<AgentResult>(() => {}),
      stop: async () => ({ confirmed: true }),
      close: async () => {},
    });
    const world = history();
    const first = engine(
      world,
      (e, s) => {
        if (s === "after" && e.type === "step.attached" && ++attached === 2)
          queueMicrotask(() => controller.abort());
        return s === "after" && e.type === "stop.requested";
      },
      hanging,
    );
    const directory = folder();
    await crashed(
      runWorkflow({
        file,
        runId: randomUUID(),
        workspace: repo,
        directory,
        ...first,
        signal: controller.signal,
      }),
    );
    // The stop was written before any runner was asked to stop: the process died on that line.
    expect(world.calls.some((c) => c.kind === "stop")).toBe(false);
    const handled = world.calls.length;

    const record = await resume(directory, engine(world, undefined, hanging));
    const calls = world.calls.slice(handled);
    expect(calls.map((c) => c.kind)).toEqual(["stop", "stop"]);
    expect(new Set(calls.map((c) => c.requestId)).size).toBe(2);
    expect(record.state).toBe("stopped");
    expect(record.phases.flatMap((p) => p.steps).map((s) => s.state)).toEqual([
      "stopped",
      "stopped",
    ]);
  });
  test("an attached step that ended unknown is waited on again, never started again", async () => {
    const file = join(folder(), "workflow.js");
    writeFileSync(
      file,
      `export const meta = { name: "t" };
try { await agent("x", { label: "x" }); } catch {}
return await agent("x", { label: "x" });
`,
    );
    let outcome: AgentResult = { outcome: "unknown", reason: "lost it" };
    const lost = (): AgentRunner => ({
      start: async (request) => ({
        handle: { requestId: request.requestId },
        launched: { agent: "t" },
      }),
      wait: async () => outcome,
      stop: async () => ({ confirmed: true }),
      close: async () => {},
    });
    const world = history();
    const directory = folder();
    await crashed(
      runWorkflow({
        file,
        runId: randomUUID(),
        workspace: repo,
        directory,
        ...engine(
          world,
          (e, s) => s === "after" && e.type === "step.ended",
          lost,
        ),
      }),
    );
    const handled = world.calls.length;
    outcome = { outcome: "succeeded", body: "found" };
    const record = await resume(directory, engine(world, undefined, lost));
    expect(world.calls.slice(handled).map((c) => c.kind)).toEqual([
      "wait",
      "start",
      "wait",
    ]);
    expect(record.state).toBe("passed");
    expect(
      record.phases.flatMap((p) => p.steps).map((s) => [s.id, s.state]),
    ).toEqual([
      ["1", "done"],
      ["2", "done"],
    ]);
  });
});

describe("resuming a run that ended unknown", () => {
  const LOST = "분석가 · Beta Desk";
  /** The survey's replies, except that the agent for LOST cannot be followed to its end, or to its start. */
  async function endedUnknown(at: "wait" | "start" = "wait") {
    const directory = folder();
    const world = history(directory);
    const lost = new Set<string>();
    const record = await start(
      directory,
      engine(world, undefined, (notebook) => {
        const inner = replayRunner(surveyFixture, surveyCase.name, notebook);
        return {
          ...inner,
          start: async (request, signal) => {
            if (request.title === LOST) {
              lost.add(request.requestId);
              if (at === "start")
                throw new StartUnconfirmed("Orca shows no record of the start");
            }
            return inner.start(request, signal);
          },
          wait: async (handle, signal) =>
            lost.has(handle.requestId ?? "")
              ? { outcome: "unknown", reason: "Orca is not running" }
              : inner.wait(handle, signal),
        };
      }),
    );
    expect(record.state).toBe("unknown");
    expect(lost.size).toBe(1);
    const requestId = [...lost][0] ?? "";
    return { directory, world, requestId, handled: world.calls.length };
  }
  const resumeWatched = async (directory: string, world: History) => {
    const records: RunRecord[] = [];
    const record = await resumeWorkflow({
      directory,
      ...engine(world),
      onRecord: (r) => records.push(r),
    });
    expect(records[0]?.state).toBe("running");
    expect(records[0]?.endedAt).toBeUndefined();
    expect(records[0]?.failure).toBeUndefined();
    return record;
  };

  test("an attached step is waited on again, and nothing else is touched", async () => {
    const clean = await cleanRun();
    const { directory, world, requestId, handled } = await endedUnknown();
    const record = await resumeWatched(directory, world);
    expect(record.state).toBe("passed");
    expect(results(directory)).toEqual(clean.files);
    expect(timeless(directory)).toEqual(clean.record);
    expect(
      world.calls.slice(handled).map((c) => [c.kind, c.requestId]),
    ).toEqual([["wait", requestId]]);
    expect(timed(directory)).toBe(true);
    expect(world.broken).toEqual([]);
  });

  test("a step whose start was never confirmed is started again under the same request id", async () => {
    const clean = await cleanRun();
    const { directory, world, requestId, handled } =
      await endedUnknown("start");
    expect(
      readJournal(directory).some(
        (e) => e.type === "step.attached" && e.handle.requestId === requestId,
      ),
    ).toBe(false);

    const record = await resumeWatched(directory, world);
    expect(record.state).toBe("passed");
    expect(results(directory)).toEqual(clean.files);
    const calls = world.calls.slice(handled);
    expect(calls.map((c) => [c.kind, c.requestId])).toEqual([
      ["start", requestId],
      ["wait", requestId],
    ]);
    const first = world.calls.find(
      (c) => c.kind === "start" && c.requestId === requestId,
    );
    expect(calls[0]?.args).toBe(first?.args);
    expect(world.broken).toEqual([]);
  });

  test("a run that ended passed, failed or stopped is still refused", async () => {
    const { directory: passed } = await cleanRun();
    const file = (body: string) => {
      const path = join(folder(), "workflow.js");
      writeFileSync(path, `export const meta = { name: "t" };\n${body}\n`);
      return path;
    };
    const failed = folder();
    await runWorkflow({
      file: file(`throw new Error("boom");`),
      runId: randomUUID(),
      workspace: repo,
      directory: failed,
      ...engine(history()),
    });
    const stopped = folder();
    const controller = new AbortController();
    controller.abort();
    await runWorkflow({
      file: file(`return await agent("x", { label: "x" });`),
      runId: randomUUID(),
      workspace: repo,
      directory: stopped,
      ...engine(history()),
      signal: controller.signal,
    });
    for (const [directory, state] of [
      [passed, "passed"],
      [failed, "failed"],
      [stopped, "stopped"],
    ] as const) {
      const before = journalText(directory);
      await expect(resume(directory, engine(history()))).rejects.toThrow(
        `the run already ended ${state}`,
      );
      expect(journalText(directory)).toBe(before);
    }
  });
});

describe("the journal file", () => {
  test("a torn last line is dropped and the run resumes", async () => {
    const { directory, world } = await diedAt(
      (e, s) => s === "after" && e.type === "step.ended",
    );
    appendFileSync(join(directory, JOURNAL_FILE), '{"v":1,"at":17');
    const torn = journalText(directory);
    readJournal(directory);
    expect(journalText(directory)).toBe(torn);
    expect((await resume(directory, engine(world))).state).toBe("passed");
    expect(readJournal(directory).at(-1)?.type).toBe("run.ended");
  });

  test("a broken middle line, or an unknown version, is refused and the file left byte-identical", async () => {
    const { directory, world } = await diedAt(
      (e, s) => s === "after" && e.type === "step.ended",
    );
    const good = journalText(directory).split("\n");
    for (const broken of [
      [...good.slice(0, 3), "not json", ...good.slice(4)],
      [
        ...good.slice(0, 3),
        good[3]?.replace('"v":2', '"v":3'),
        ...good.slice(4),
      ],
      [...good.slice(0, -2), good.at(-2)?.replace('"v":2', '"v":3'), ""],
    ]) {
      const text = broken.join("\n");
      writeFileSync(join(directory, JOURNAL_FILE), text);
      expect(() => readJournal(directory)).toThrow(JournalRefused);
      await expect(resume(directory, engine(world))).rejects.toBeInstanceOf(
        JournalRefused,
      );
      expect(journalText(directory)).toBe(text);
    }
  });

  test("a version 1 journal written by an earlier engine still reads", () => {
    const directory = folder();
    copyFileSync(
      join(import.meta.dir, "fixtures/journal-v1.ndjson"),
      join(directory, JOURNAL_FILE),
    );
    const record = projectRecord(readJournal(directory), directory);
    expect(record).toMatchObject({
      workflow: { name: "journal-v1" },
      inputs: { topic: "tea" },
      state: "passed",
      files: ["summary.md"],
    });
    expect(
      record.phases.map((p) => [
        p.title,
        p.steps.map((s) => [s.id, s.title, s.state, s.agent, s.group]),
      ]),
    ).toEqual([
      ["Ask", [["1", "scout", "done", "replay", undefined]]],
      [
        "Write",
        [
          ["2.1.1", "writer a", "done", "replay", "2"],
          ["2.2.1", "writer b", "failed", "replay", "2"],
        ],
      ],
    ]);
  });
});

describe("limits", () => {
  const replies = () =>
    replayRunner(
      { cases: [{ name: "c", replies: [], default: { reply: "ok" } }] },
      "c",
    );

  const LIMIT =
    "This run is limited to 2 agent calls, so this one was not started.";
  const SEQUENTIAL = `export const meta = { name: "t" };
const out = [];
for (const label of ["a", "b", "c"])
  try { out.push(await agent(label, { label })); } catch (error) { out.push(error.message); }
return out;
`;
  /** A run limited to two agent calls; `crash` picks where its first process dies, if it does. */
  async function limited(source: string, crash?: Parameters<typeof engine>[1]) {
    const file = join(folder(), "workflow.js");
    writeFileSync(file, source);
    const world = history();
    const directory = folder();
    const run = runWorkflow({
      file,
      runId: RUN_ID,
      workspace: repo,
      directory,
      limits: { agentCalls: 2, concurrentAgents: 4 },
      ...engine(world, crash, replies),
    });
    const record = crash ? (await crashed(run), undefined) : await run;
    return { world, directory, record };
  }
  const steps = (record: RunRecord) =>
    record.phases
      .flatMap((p) => p.steps)
      // Record order is write order; a refused call is written before a started one gets a slot.
      .sort((a, b) => (a.id < b.id ? -1 : 1))
      .map((s) => [s.title, s.state, s.failure, s.handle]);

  test("the agent call over the run's limit is a failed step, and nothing starts for it", async () => {
    const { world, directory, record } = await limited(SEQUENTIAL);
    expect(record?.state).toBe("passed");
    expect(world.calls.filter((c) => c.kind === "start")).toHaveLength(2);
    expect(steps(record as RunRecord)).toEqual([
      ["a", "done", undefined, expect.anything()],
      ["b", "done", undefined, expect.anything()],
      ["c", "failed", LIMIT, undefined],
    ]);
    const result = JSON.parse(
      readFileSync(join(directory, "files/workflow-result.json"), "utf8"),
    );
    expect(result[2]).toBe(`agent "c" failed: ${LIMIT}`);
  });

  test("in a parallel, every call over the limit is a failed step that says so", async () => {
    const { world, record } = await limited(`export const meta = { name: "t" };
return await parallel(["a", "b", "c", "d", "e"].map((label) => () => agent(label, { label })), { minOk: "all" });
`);
    expect(record?.state).toBe("failed");
    expect(record?.failure).toContain("parallel(): 2 of 5 ok");
    expect(world.calls.filter((c) => c.kind === "start")).toHaveLength(2);
    expect(steps(record as RunRecord)).toEqual([
      ["a", "done", undefined, expect.anything()],
      ["b", "done", undefined, expect.anything()],
      ["c", "failed", LIMIT, undefined],
      ["d", "failed", LIMIT, undefined],
      ["e", "failed", LIMIT, undefined],
    ]);
  });

  test("a legacy parallel refusal can be the first intent recorded before a crash", async () => {
    const { directory } = await limited(`export const meta = { name: "t" };
return await parallel(["a", "b", "c"].map((label) => () => agent(label, { label })));
`);
    const legacy = readJournal(directory).flatMap((event) => {
      if (
        event.type === "run.accepted" ||
        event.type === "engine.started" ||
        (event.type === "workspace.status" && event.when === "before")
      )
        return [JSON.stringify(event)];
      if (event.type !== "step.started" || event.title !== "c") return [];
      const { admission: _admission, ...intent } = event;
      return [JSON.stringify(intent)];
    });
    writeFileSync(join(directory, JOURNAL_FILE), `${legacy.join("\n")}\n`);
    const world = history();
    const record = await resume(directory, engine(world, undefined, replies));
    expect(steps(record)).toEqual([
      ["a", "done", undefined, expect.anything()],
      ["b", "done", undefined, expect.anything()],
      ["c", "failed", LIMIT, undefined],
    ]);
    expect(world.calls.filter((call) => call.kind === "start")).toHaveLength(2);
  });

  test("a resumed run replays the refused call with the same message and counts each call once", async () => {
    const clean = await limited(SEQUENTIAL);
    // Also die between the start and end records of the refused call.
    for (const [id, type] of [
      ["1", "step.ended"],
      ["3", "step.started"],
      ["3", "step.ended"],
    ]) {
      const { world, directory } = await limited(
        SEQUENTIAL,
        (e, s) =>
          s === "after" &&
          (e.type === "step.started" || e.type === "step.ended") &&
          e.type === type &&
          e.id === id,
      );
      const before = world.calls.length;
      const record = await resume(directory, engine(world, undefined, replies));
      expect(
        world.calls.slice(before).filter((c) => c.kind === "start"),
        id,
      ).toHaveLength(id === "1" ? 1 : 0);
      expect(results(directory), id).toEqual(results(clean.directory));
      expect(timeless(directory), id).toEqual(timeless(clean.directory));
      expect(
        readJournal(directory).filter(
          (e) => e.type === "step.started" && e.id === "3",
        ),
        id,
      ).toHaveLength(1);
      expect(record.state, id).toBe("passed");
    }
  });

  test.each(["attachment", "legacy runner note"] as const)(
    "a parallel replay preserves a start recorded by %s when a new call reaches the cap first",
    async (evidence) => {
      const file = join(folder(), "workflow.js");
      writeFileSync(
        file,
        `export const meta = { name: "t" };
for (let i = 0; i < 27; i++) await agent("prefix");
return await parallel([
  async () => { await agent("A1", { label: "A1" }); return agent("A2", { label: "A2" }); },
  async () => { await agent("B1", { label: "B1" }); return agent("B2", { label: "B2" }); },
]);`,
      );
      const directory = folder();
      const world = history();
      const a1 = Promise.withResolvers<void>();
      const b2 = Promise.withResolvers<void>();
      const runner = (replaying: boolean): AgentRunner => ({
        start: async ({ requestId, title }) => ({
          handle: { requestId, title },
          launched: { agent: "t" },
        }),
        wait: async ({ title }) => {
          if (!replaying && title === "A1") await a1.promise;
          if (!replaying && title === "B2") {
            a1.resolve();
            await b2.promise;
          }
          return { outcome: "succeeded", body: title ?? "" };
        },
        stop: async () => ({ confirmed: true }),
        close: async () => {},
      });
      await crashed(
        runWorkflow({
          file,
          runId: RUN_ID,
          workspace: repo,
          directory,
          ...engine(
            world,
            (event, stage) => {
              if (
                stage !== "after" ||
                event.type !== "step.ended" ||
                event.id !== "28.1.1"
              )
                return false;
              b2.resolve();
              return true;
            },
            () => runner(false),
          ),
        }),
      );
      const starts = world.calls.filter((call) => call.kind === "start");
      expect(starts).toHaveLength(30);
      const b2RequestId = starts.at(-1)?.requestId ?? "";
      if (evidence === "legacy runner note") {
        const legacy = readJournal(directory).map((event) => {
          if (event.type === "step.started") {
            const { admission: _admission, ...intent } = event;
            return JSON.stringify(intent);
          }
          if (
            event.type === "step.attached" &&
            event.handle.requestId === b2RequestId
          )
            return JSON.stringify({
              v: event.v,
              at: event.at,
              type: "runner.note",
              note: { requestId: b2RequestId },
            });
          return JSON.stringify(event);
        });
        writeFileSync(join(directory, JOURNAL_FILE), `${legacy.join("\n")}\n`);
      }
      const before = world.calls.length;
      const record = await resume(
        directory,
        engine(world, undefined, () => runner(true)),
      );
      expect(
        world.calls
          .slice(before)
          .map(({ kind, requestId }) => [kind, requestId]),
      ).toEqual(
        evidence === "attachment"
          ? [["wait", b2RequestId]]
          : [
              ["start", b2RequestId],
              ["wait", b2RequestId],
            ],
      );
      expect(record.state).toBe("passed");
      expect(
        steps(record).filter(([title]) => title === "A2" || title === "B2"),
      ).toEqual([
        [
          "A2",
          "failed",
          "This run is limited to 30 agent calls, so this one was not started.",
          undefined,
        ],
        ["B2", "done", undefined, expect.anything()],
      ]);
    },
  );

  test("at most concurrentAgents agents run at once, and step ids do not change", async () => {
    const file = join(folder(), "workflow.js");
    writeFileSync(
      file,
      `export const meta = { name: "t" };
return await parallel(["a", "b", "c", "d", "e"].map((label) => () => agent(label, { label })));
`,
    );
    const stepsWith = async (concurrentAgents: number) => {
      let running = 0;
      let most = 0;
      const slow = (): AgentRunner => ({
        start: async (request) => {
          running += 1;
          most = Math.max(most, running);
          return {
            handle: { requestId: request.requestId },
            launched: { agent: "t" },
          };
        },
        wait: async () => {
          await new Promise((done) => setTimeout(done, 5));
          running -= 1;
          return { outcome: "succeeded", body: "ok" };
        },
        stop: async () => ({ confirmed: true }),
        close: async () => {},
      });
      const record = await runWorkflow({
        file,
        runId: RUN_ID,
        workspace: repo,
        directory: folder(),
        limits: { agentCalls: 30, concurrentAgents },
        ...engine(history(), undefined, slow),
      });
      expect(record.state).toBe("passed");
      return {
        most,
        ids: record.phases.flatMap((p) => p.steps.map((s) => [s.id, s.title])),
      };
    };
    const limited = await stepsWith(2);
    const free = await stepsWith(5);
    expect(limited.most).toBe(2);
    expect(free.most).toBe(5);
    expect(limited.ids.sort()).toEqual(free.ids.sort());
  });
});

/** A runner for one script: each label answers as told, after `ms` milliseconds. */
function scripted(
  answers: Record<string, { result: AgentResult; ms?: number }>,
  calls: string[] = [],
): () => AgentRunner {
  return () => ({
    start: async (request) => (
      calls.push(`start ${request.title}`),
      { handle: { title: request.title }, launched: { agent: "t" } }
    ),
    wait: async (handle) => {
      calls.push(`wait ${handle.title}`);
      const answer = answers[handle.title ?? ""];
      await new Promise((done) => setTimeout(done, answer?.ms ?? 0));
      return answer?.result ?? { outcome: "succeeded", body: "ok" };
    },
    stop: async (handle) => (
      calls.push(`stop ${handle.title}`), { confirmed: true }
    ),
    close: async () => {},
  });
}
const lostReply: AgentResult = {
  outcome: "unknown",
  reason: "Orca is not running",
};
async function runScript(
  body: string,
  runner: () => AgentRunner,
  extra: { signal?: AbortSignal } = {},
) {
  const file = join(folder(), "workflow.js");
  writeFileSync(file, `export const meta = { name: "t" };\n${body}\n`);
  const directory = folder();
  const record = await runWorkflow({
    file,
    runId: randomUUID(),
    workspace: repo,
    directory,
    runner,
    signal: extra.signal ?? new AbortController().signal,
  });
  return { directory, record };
}
const types = (directory: string) => readJournal(directory).map((e) => e.type);
const lastStates = (directory: string) =>
  projectRecord(readJournal(directory), directory)
    .phases.flatMap((p) => p.steps)
    .map((s) => [s.title, s.state]);

describe("a run ends only when every step it started has ended", () => {
  test("a step still running when the script throws is followed to its end first", async () => {
    const { directory, record } = await runScript(
      `await Promise.all([agent("a", { label: "a" }), agent("b", { label: "b" })]);`,
      scripted({
        a: { result: { outcome: "failed", reason: "no" } },
        b: { result: { outcome: "succeeded", body: "late" }, ms: 60 },
      }),
    );
    expect(record.state).toBe("failed");
    expect(lastStates(directory)).toEqual([
      ["a", "failed"],
      ["b", "done"],
    ]);
    expect(types(directory).at(-1)).toBe("run.ended");
    const before = journalText(directory);
    await new Promise((done) => setTimeout(done, 100));
    expect(journalText(directory)).toBe(before);
  });

  test("an agent the script never awaited is followed to its end before the run passes", async () => {
    const { directory, record } = await runScript(
      `agent("b", { label: "b" });\nreturn 1;`,
      scripted({
        b: { result: { outcome: "succeeded", body: "late" }, ms: 60 },
      }),
    );
    expect(record.state).toBe("passed");
    expect(lastStates(directory)).toEqual([["b", "done"]]);
    expect(types(directory).at(-1)).toBe("run.ended");
  });
});

describe("a run with a step whose end is unknown ends unknown", () => {
  test("a parallel that swallows the unknown step does not pass, writes no result, and a resume completes it", async () => {
    let lost = true;
    const runner = () =>
      scripted({
        b: { result: lost ? lostReply : { outcome: "succeeded", body: "B" } },
      })();
    const { directory, record } = await runScript(
      `const out = await parallel([() => agent("a", { label: "a" }), () => agent("b", { label: "b" })]);\nreturn out;`,
      runner,
    );
    expect(record.state).toBe("unknown");
    expect(record.failure).toContain('"b"');
    expect(types(directory)).not.toContain("result.declared");
    expect(existsSync(join(directory, "files"))).toBe(false);

    lost = false;
    const resumed = await resumeWorkflow({
      directory,
      runner,
      signal: new AbortController().signal,
    });
    expect(resumed.state).toBe("passed");
    expect(
      JSON.parse(
        readFileSync(join(directory, "files/workflow-result.json"), "utf8"),
      ),
    ).toEqual(["ok", "B"]);
  });

  test("a try/catch around the unknown step does not pass either", async () => {
    const { record } = await runScript(
      `try { await agent("b", { label: "b" }); } catch {}\nreturn 1;`,
      scripted({ b: { result: lostReply } }),
    );
    expect(record.state).toBe("unknown");
    expect(record.failure).toContain('"b"');
  });

  test("a script that throws after an unknown step ends unknown, naming the step", async () => {
    const { record } = await runScript(
      `try { await agent("b", { label: "b" }); } catch {}\nthrow new Error("boom");`,
      scripted({ b: { result: lostReply } }),
    );
    expect(record.state).toBe("unknown");
    expect(record.failure).toContain('"b"');
    expect(record.failure).toContain("boom");
  });
});

describe("a stop is final only once every agent is confirmed stopped", () => {
  const hangs =
    (confirm: (title: string) => boolean, calls: string[]) =>
    (): AgentRunner => ({
      start: async (request) => (
        calls.push(`start ${request.title}`),
        { handle: { title: request.title }, launched: { agent: "t" } }
      ),
      wait: () => new Promise<AgentResult>(() => {}),
      stop: async (handle) => (
        calls.push(`stop ${handle.title}`),
        { confirmed: confirm(handle.title ?? "") }
      ),
      close: async () => {},
    });
  const TWO_PARALLEL = `await parallel(["a", "b"].map((label) => () => agent(label, { label })));`;

  test("an unconfirmed stop ends the run unknown, and a resume sends the stop again", async () => {
    const calls: string[] = [];
    const controller = new AbortController();
    setTimeout(() => controller.abort(), 20);
    const { directory, record } = await runScript(
      TWO_PARALLEL,
      hangs((title) => title !== "b", calls),
      { signal: controller.signal },
    );
    expect(record.state).toBe("unknown");
    expect(types(directory)).toContain("stop.requested");
    expect(readRunState(directory)).toMatchObject({
      resume: { possible: true },
      stopRequested: true,
    });

    calls.length = 0;
    const resumed = await resumeWorkflow({
      directory,
      runner: hangs(() => true, calls),
      signal: new AbortController().signal,
    });
    expect(calls).toEqual(["stop b"]);
    expect(resumed.state).toBe("stopped");
  });

  test("in stop mode, a step whose start was never confirmed stays unknown and is not started", async () => {
    const { directory } = await diedAt(
      (e, s) => s === "after" && e.type === "step.started" && e.id === "1",
    );
    appendFileSync(
      join(directory, JOURNAL_FILE),
      `${JSON.stringify({ v: 1, at: Date.now(), type: "stop.requested" })}\n`,
    );
    for (let pass = 0; pass < 2; pass += 1) {
      const calls: string[] = [];
      const record = await resumeWorkflow({
        directory,
        runner: hangs(() => true, calls),
        signal: new AbortController().signal,
      });
      expect(calls).toEqual([]);
      expect(record.state).toBe("unknown");
      const [step] = record.phases.flatMap((p) => p.steps);
      expect(step?.state).toBe("unknown");
      expect(step?.failure).toContain("Orca");
    }
  });
});

describe("a start the run's stop abandons", () => {
  test("ends its step unknown, never attached, after the stop is written, and the run ends unknown", async () => {
    const controller = new AbortController();
    let directory = "";
    let stopFirst: boolean | undefined;
    const runner = (): AgentRunner => ({
      start: (_, signal) =>
        new Promise((_, reject) => {
          setTimeout(() => controller.abort(), 10);
          signal.addEventListener("abort", () => {
            stopFirst = types(directory).includes("stop.requested");
            reject(new StartUnconfirmed("the start was abandoned"));
          });
        }),
      wait: async () => ({ outcome: "succeeded", body: "x" }),
      stop: async () => ({ confirmed: true }),
      close: async () => {},
    });
    const file = join(folder(), "workflow.js");
    writeFileSync(
      file,
      `export const meta = { name: "t" };\nawait agent("a", { label: "a" });\n`,
    );
    directory = folder();
    const record = await runWorkflow({
      file,
      runId: randomUUID(),
      workspace: repo,
      directory,
      runner,
      signal: controller.signal,
    });
    expect(stopFirst).toBe(true);
    expect(record.state).toBe("unknown");
    expect(types(directory)).not.toContain("step.attached");
    expect(lastStates(directory)).toEqual([["a", "unknown"]]);
  });
});

describe("what a script hands in", () => {
  test("a label that is not a string is a title, and the journal stays usable", async () => {
    const { record } = await runScript(
      `return await agent("x", { label: 5 });`,
      scripted({}),
    );
    expect(record.state).toBe("passed");
    expect(record.phases[0]?.steps[0]?.title).toBe("5");
  });

  test("an entry the schema refuses leaves the journal writable", () => {
    const journal = openJournal(folder());
    try {
      expect(() =>
        journal.append({
          type: "phase.opened",
          title: 5,
        } as unknown as JournalEvent),
      ).toThrow();
      journal.append({ type: "phase.opened", title: "ok" });
      expect(journal.entries.map((e) => e.type)).toEqual(["phase.opened"]);
    } finally {
      journal.close();
    }
  });

  test("a journal with an entry type this version does not know is refused", () => {
    const directory = folder();
    writeFileSync(
      join(directory, JOURNAL_FILE),
      `${JSON.stringify({ v: 1, at: 1, type: "step.paused", id: "1" })}\n${JSON.stringify({ v: 1, at: 2, type: "stop.requested" })}\n`,
    );
    expect(() => readJournal(directory)).toThrow(JournalRefused);
  });
});

describe("the run lock", () => {
  test("processes racing for one lock, fresh or stale, leave exactly one winner every round", async () => {
    const lock = join(folder(), JOURNAL_LOCK);
    const taker = join(import.meta.dir, "fixtures/lock-taker.ts");
    for (let round = 0; round < 12; round += 1) {
      // Odd rounds race for the lock the last winner left behind when it exited.
      if (round % 2 === 0) rmSync(lock, { force: true });
      const at = String(Date.now() + 300);
      const said = await Promise.all(
        Array.from({ length: 6 }, async () => {
          const child = Bun.spawn(["bun", taker, lock, at], { stdout: "pipe" });
          const out = await new Response(child.stdout).text();
          await child.exited;
          return out.trim();
        }),
      );
      expect(
        said.filter((s) => s !== "won" && s !== "lost"),
        `round ${round}`,
      ).toEqual([]);
      expect(
        said.filter((s) => s === "won"),
        `round ${round}`,
      ).toHaveLength(1);
    }
  }, 30_000);

  test("a lock whose content is not a pid is held, never stale", () => {
    const directory = folder();
    writeFileSync(join(directory, JOURNAL_LOCK), "");
    expect(() => openJournal(directory)).toThrow(JournalRefused);
    expect(readFileSync(join(directory, JOURNAL_LOCK), "utf8")).toBe("");
  });
});

describe("the workspace the run was started from", () => {
  /** A git repository with one committed file and one untracked folder holding a file. */
  function gitWorkspace() {
    const dir = folder();
    const git = (...args: string[]) =>
      Bun.spawnSync(["git", "-C", dir, ...args], {
        env: {
          ...process.env,
          GIT_AUTHOR_NAME: "t",
          GIT_AUTHOR_EMAIL: "t@example.com",
          GIT_COMMITTER_NAME: "t",
          GIT_COMMITTER_EMAIL: "t@example.com",
        },
      });
    git("init", "-q");
    writeFileSync(join(dir, "kept.md"), "kept\n");
    git("add", "kept.md");
    git("commit", "-q", "-m", "base");
    mkdirSync(join(dir, "notes"));
    writeFileSync(join(dir, "notes", "old.md"), "old\n");
    return dir;
  }
  const replies = (notebook: RunnerNotebook) =>
    replayRunner(
      { cases: [{ name: "c", replies: [], default: { reply: "ok" } }] },
      "c",
      notebook,
    );
  const scriptFile = (source: string) => {
    const file = join(folder(), "workflow.js");
    writeFileSync(file, `export const meta = { name: "w" };\n${source}`);
    return file;
  };
  const go = (
    file: string,
    workspace: string,
    onAppend?: AppendHook,
    directory = folder(),
  ) =>
    runWorkflow({
      file,
      runId: randomUUID(),
      workspace,
      directory,
      runner: replies,
      signal: new AbortController().signal,
      ...(onAppend ? { onAppend } : {}),
    }).then((record) => ({ record, directory }));

  test("a file an exec made, even inside a folder git already called untracked, is the one change", async () => {
    const workspace = gitWorkspace();
    const { record } = await go(
      scriptFile(
        'await exec(["touch", "notes/new.md"]);\nreturn { deliverables: [{ filename: "a.md", markdown: "a" }] };',
      ),
      workspace,
    );
    expect(record.state).toBe("passed");
    expect(record.workspaceChanges).toEqual({
      state: "compared",
      files: [{ path: "notes/new.md", after: "??" }],
    });
  });

  test("a run with no exec changes nothing; a replay and its run folder put nothing in the workspace", async () => {
    const workspace = gitWorkspace();
    const { record } = await go(
      scriptFile(
        'await agent("hi");\nreturn { deliverables: [{ filename: "a.md", markdown: "a" }] };',
      ),
      workspace,
    );
    expect(record.state).toBe("passed");
    expect(record.workspaceChanges).toEqual({ state: "compared", files: [] });
  });

  test("a folder that is not a git repository cannot be compared, and the run still passes", async () => {
    const { record } = await go(
      scriptFile(
        'return { deliverables: [{ filename: "a.md", markdown: "a" }] };',
      ),
      folder(),
    );
    expect(record.state).toBe("passed");
    expect(record.workspaceChanges.state).toBe("failed");
    expect(
      record.workspaceChanges.state === "failed" &&
        record.workspaceChanges.reason,
    ).toContain("not a git repository");
  });

  test("a workspace with more changed files than the journal should carry is not compared, and the run still passes", async () => {
    const workspace = gitWorkspace();
    mkdirSync(join(workspace, "build"));
    for (let i = 0; i <= 2000; i++)
      writeFileSync(join(workspace, "build", `f${i}`), "");
    const { record, directory } = await go(
      scriptFile(
        'return { deliverables: [{ filename: "a.md", markdown: "a" }] };',
      ),
      workspace,
    );
    expect(record.state).toBe("passed");
    expect(record.workspaceChanges).toEqual({
      state: "failed",
      reason: expect.stringContaining("too many to compare"),
    });
    // The journal the panel reads on every poll stays small.
    expect(statSync(join(directory, "journal.ndjson")).size).toBeLessThan(
      10_000,
    );
  });

  test("an engine killed right after `before` and resumed reads it once, and still compares", async () => {
    const workspace = gitWorkspace();
    const file = scriptFile(
      'await agent("hi");\nawait exec(["touch", "made.md"]);\nreturn { deliverables: [{ filename: "a.md", markdown: "a" }] };',
    );
    const directory = folder();
    await crashed(
      go(
        file,
        workspace,
        (e, s) => {
          if (s === "after" && e.type === "workspace.status")
            throw new Crashed();
        },
        directory,
      ),
    );
    writeFileSync(join(workspace, "by-a-person.md"), "x");
    const record = await resumeWorkflow({
      directory,
      runner: replies,
      signal: new AbortController().signal,
    });
    expect(record.state).toBe("passed");
    expect(
      readJournal(directory).filter(
        (e) => e.type === "workspace.status" && e.when === "before",
      ),
    ).toHaveLength(1);
    // What a person did while the engine was down shows too: the comparison cannot tell them apart.
    expect(
      record.workspaceChanges.state === "compared" &&
        record.workspaceChanges.files.map((f) => f.path),
    ).toEqual(["by-a-person.md", "made.md"]);
  });

  test("a version 1 run resumed here goes on in version 2 lines and records no comparison", () => {
    const directory = folder();
    copyFileSync(
      join(import.meta.dir, "fixtures/journal-v1.ndjson"),
      join(directory, JOURNAL_FILE),
    );
    expect(
      projectRecord(readJournal(directory), directory).workspaceChanges,
    ).toEqual({ state: "none" });
    const journal = openJournal(directory);
    journal.append({ type: "engine.started", pid: process.pid });
    journal.close();
    const entries = readJournal(directory);
    expect(entries.map((e) => e.v)).toEqual([...Array(18).fill(1), 2]);
  });

  test("a run an earlier engine left in version 1 resumes to its end and records no comparison", async () => {
    const { directory, world } = await diedAt(
      (e, s) => s === "after" && e.type === "step.attached",
    );
    // As the version 1 engine wrote it: no comparison, every line version 1.
    const v1 = journalText(directory)
      .split("\n")
      .filter((line) => !line.includes('"workspace.status"'))
      .map((line) => line.replace('{"v":2,', '{"v":1,'))
      .join("\n");
    writeFileSync(join(directory, JOURNAL_FILE), v1);
    const record = await resume(directory, engine(world));
    expect(record.state).toBe("passed");
    expect(record.workspaceChanges).toEqual({ state: "none" });
    const versions = readJournal(directory).map((e) => e.v);
    expect(versions.slice(0, v1.trimEnd().split("\n").length)).not.toContain(2);
    expect(versions.at(-1)).toBe(2);
    expect(
      readJournal(directory).some((e) => e.type === "workspace.status"),
    ).toBe(false);
  });

  test("a version 2 journal reads, with its comparison", () => {
    const directory = folder();
    copyFileSync(
      join(import.meta.dir, "fixtures/journal-v2.ndjson"),
      join(directory, JOURNAL_FILE),
    );
    const record = projectRecord(readJournal(directory), directory);
    expect(record).toMatchObject({ state: "passed", files: ["a.md"] });
    expect(record.workspaceChanges).toEqual({
      state: "compared",
      files: [
        { path: "kept.md", before: " M", after: "MM" },
        { path: "made.md", after: "??" },
        { path: "notes/old.md", before: "??" },
      ],
    });
  });
});
