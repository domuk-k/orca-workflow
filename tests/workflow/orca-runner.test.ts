import { afterAll, afterEach, expect, test } from "bun:test";
import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  type AgentRequest,
  type AgentResult,
  type RunnerNotebook,
  StartUnconfirmed,
} from "../../src/workflow/agent-runner";
import {
  createOrcaRunner,
  releaseWorkspace,
} from "../../src/workflow/orca-runner";
import { specFile } from "../../src/workflow/run-store";
import { type Call, fakeOrca } from "./support/fake-orca";

process.env.ORCA_TERMINAL_HANDLE = "term_parent-agent";
process.env.ORCA_ENVIRONMENT = "parent";
process.env.ORCA_PAIRING_CODE = "orca://pair?secret";

type Fake = ReturnType<typeof fakeOrca>;
type Note = Record<string, unknown>;
const runDir = mkdtempSync(join(tmpdir(), "orca-runner-run-"));
const fakes: Fake[] = [];
afterEach(() => {
  for (const fake of fakes.splice(0)) fake.remove();
});
afterAll(() => rmSync(runDir, { recursive: true, force: true }));

class Crash extends Error {}

/**
 * The run's journal as the host keeps it. Each note also goes into the fake's log, so a test can
 * see whether a note came before a CLI call. `dies` makes the process die at a note: "after" keeps
 * that note and stops, "before" loses it and stops.
 */
function notebook(
  fake: Fake,
  seed: Note[] = [],
  dies?: { when: (note: Note, n: number) => boolean; mode: "after" | "before" },
) {
  const notes = [...seed];
  let written = 0;
  let dead = false;
  const keep = (note: Note) => {
    notes.push(note);
    fake.logNote(note);
  };
  return {
    notes,
    get dead() {
      return dead;
    },
    note(note: Note) {
      if (dead) throw new Crash("the process is gone");
      written += 1;
      if (dies?.when(note, written)) {
        if (dies.mode === "after") keep(note);
        dead = true;
        throw new Crash(`died at note ${written}`);
      }
      keep(note);
    },
  } satisfies RunnerNotebook & { dead: boolean };
}

function setup() {
  const fake = fakeOrca("/work/repo");
  fakes.push(fake);
  const book = notebook(fake);
  const runner = (notes: RunnerNotebook = book) =>
    createOrcaRunner({
      orca: fake.bin,
      title: "wf test",
      notebook: notes,
      group: GROUP,
    });
  return { fake, book, runner };
}

function request(extra: Partial<AgentRequest> = {}): AgentRequest {
  return {
    requestId: randomUUID(),
    title: "Count things",
    prompt: "Count the files.",
    workspace: "/work/repo",
    directory: runDir,
    timeoutMs: 5_000,
    ...extra,
  };
}

const named = (calls: Call[], verb: string) =>
  calls.filter((c) => `${c.argv[0]} ${c.argv[1]}` === verb);
const value = (call: Call | undefined, flag: string) => {
  const argv = call?.argv ?? [];
  const at = argv.indexOf(flag);
  return at === -1 ? undefined : argv[at + 1];
};
const consuming = (calls: Call[]) =>
  named(calls, "orchestration check").filter((c) => !c.argv.includes("--peek"));
const never = () => new AbortController().signal;
const GROUP = { repo: "/work/repo", name: "wf-pair-1234abcd" };
/** A succeeded result as the runner gives it when the fake has no transcript: the launched model. */
const ok = (body: string): AgentResult => ({
  outcome: "succeeded",
  body,
  model: "gpt-6.2-astra",
});
const coordinators = (notes: readonly Note[]) =>
  notes.filter((n) => n.kind === "coordinator").map((n) => n.handle as string);

test("the first start opens a coordinator and a Run that later starts reuse", async () => {
  const { fake, runner } = setup();
  const orca = runner();
  const a = (await orca.start(request(), never())).handle;
  const b = (await orca.start(request(), never())).handle;
  const calls = fake.calls();
  expect(named(calls, "terminal create")).toHaveLength(1);
  const created = named(calls, "orchestration run-create");
  expect(created).toHaveLength(1);
  expect(value(created[0], "--retry-request")).toMatch(/^[0-9a-f-]{36}$/);
  const starts = named(calls, "orchestration worker-start");
  expect(value(named(calls, "terminal create")[0], "--title")).toBe("wf test");
  expect(new Set(starts.map((c) => value(c, "--from"))).size).toBe(1);
  expect(a.runId).toBe(b.runId as string);
  expect(Object.keys(fake.state().runs)).toEqual([a.runId as string]);
  expect(starts.map((c) => value(c, "--run"))).toEqual([a.runId, a.runId]);
  expect(value(starts[0], "--worktree")).toBe(
    `path:${children(fake)[0]?.path}`,
  );
  expect(value(starts[0], "--task-title")).toBe("Count things");
  expect(Object.keys(a).sort()).toEqual(
    [
      "dispatchId",
      "runId",
      "taskId",
      "terminal",
      "timeoutMs",
      "workspace",
    ].sort(),
  );
  expect(a.terminal).toStartWith("structworker_");
  await orca.close();
});

test("the same request sent twice starts one worker and yields one handle", async () => {
  const { fake, runner } = setup();
  const orca = runner();
  const same = request();
  const [first, second] = await Promise.all([
    orca.start(same, never()),
    orca.start(same, never()),
  ]);
  const third = await orca.start(same, never());
  expect(second).toEqual(first);
  expect(third).toEqual(first);
  expect(Object.keys(fake.state().workers)).toHaveLength(1);
  await orca.close();
});

test("a reused request id with a different prompt is an error the caller sees", async () => {
  const { runner } = setup();
  const orca = runner();
  const first = request();
  await orca.start(first, never());
  const refused = await orca
    .start({ ...first, prompt: "Something else." }, never())
    .catch((e: unknown) => e);
  // The first one may be running, so the second is unconfirmed, never failed.
  expect(refused).toBeInstanceOf(StartUnconfirmed);
  expect((refused as Error).message).toContain("request_mismatch");
  await orca.close();
});

test("no agent means Orca's default; effort without a model is left out and said so", async () => {
  const { fake, book, runner } = setup();
  const orca = runner();
  const plain = await orca.start(request({ effort: "low" }), never());
  const chosen = await orca.start(
    request({ agent: "claude", model: "claude-opus-5-5", effort: "medium" }),
    never(),
  );
  const [first, second] = named(fake.calls(), "orchestration worker-start");
  expect(value(first, "--agent")).toBe("codex");
  expect(first?.argv).not.toContain("--model");
  expect(first?.argv).not.toContain("--effort");
  expect(plain.launched).toEqual({ agent: "codex", model: "gpt-6.2-astra" });
  expect(plain.notApplied?.[0]).toContain('Effort "low" was not applied');
  expect(value(second, "--agent")).toBe("claude");
  expect(value(second, "--model")).toBe("claude-opus-5-5");
  expect(value(second, "--effort")).toBe("medium");
  expect(chosen.launched).toEqual({
    agent: "claude",
    model: "claude-opus-5-5",
    effort: "medium",
  });
  expect(chosen.notApplied).toBeUndefined();
  expect(book.notes.filter((n) => n.kind === "agent.default")).toEqual([
    { kind: "agent.default", agent: "codex" },
  ]);

  // A resumed runner keeps the noted default without asking Orca again.
  await runner(notebook(fake, book.notes)).start(request(), never());
  expect(named(fake.calls(), "agent installed")).toHaveLength(1);
  await orca.close();
});

test("the spec sits in the run folder and carries the prompt, the schema and leave to report", async () => {
  const { fake, runner } = setup();
  const orca = runner();
  const output = {
    type: "object",
    properties: { count: { type: "number" } },
    required: ["count"],
  };
  const { handle } = await orca.start(request({ output }), never());
  const start = named(fake.calls(), "orchestration worker-start")[0];
  expect(start?.argv).not.toContain("Count the files.");
  expect(value(start, "--spec-file")).toBe(
    specFile(runDir, value(start, "--retry-request") as string),
  );
  const spec = fake.state().workers[handle.dispatchId as string]?.spec ?? "";
  expect(spec).toStartWith("Count the files.");
  expect(spec).toContain(
    `Your working directory is ${children(fake)[0]?.path}`,
  );
  expect(spec).toContain(JSON.stringify(output, null, 2));
  expect(spec).toContain("exactly one JSON value");
  expect(spec).toContain("You may run the commands you need");

  const free = (await orca.start(request(), never())).handle;
  const freeSpec = fake.state().workers[free.dispatchId as string]?.spec ?? "";
  expect(freeSpec).toContain("your answer as the body");
  expect(freeSpec).not.toContain("JSON Schema");
  await orca.close();
});

test("a succeeded report resolves with its body and a failed one with its reason", async () => {
  const { fake, runner } = setup();
  const orca = runner();
  const good = (await orca.start(request(), never())).handle;
  const bad = (await orca.start(request(), never())).handle;
  fake.report(good.dispatchId as string, "succeeded", '{"count": 3}');
  fake.report(bad.dispatchId as string, "failed", "the disk was full");
  expect(await orca.wait(good, never())).toEqual(ok('{"count": 3}'));
  expect(await orca.wait(bad, never())).toEqual({
    outcome: "failed",
    reason: "the disk was full",
  });
  await orca.close();
});

test("a report is noted before the check that consumes it, and asking again consumes nothing", async () => {
  const { fake, book, runner } = setup();
  const orca = runner();
  const { handle } = await orca.start(request(), never());
  fake.report(handle.dispatchId as string, "succeeded", "answer");
  fake.stray(handle.runId as string);
  expect(await orca.wait(handle, never())).toEqual(ok("answer"));
  const log = fake.log();
  const noted = log.findIndex(
    (l) => "note" in l && l.note.id === `msg_${handle.dispatchId}`,
  );
  const consumed = log.findIndex(
    (l) => "argv" in l && l.argv[1] === "check" && !l.argv.includes("--peek"),
  );
  expect(noted).toBeGreaterThan(-1);
  expect(noted).toBeLessThan(consumed);
  // The stray mail is noted and otherwise ignored.
  expect(book.notes.some((n) => n.type === "status")).toBe(true);
  await orca.close();

  const before = fake.calls().length;
  const later = runner(notebook(fake, book.notes));
  expect(await later.wait(handle, never())).toEqual(ok("answer"));
  // Only the transcript is read again; it is evidence, not mail.
  expect(
    fake
      .calls()
      .slice(before)
      .map((c) => c.argv[1]),
  ).toEqual(["worker-read"]);
});

test("an escalation fails the agent and stops its worker", async () => {
  const { fake, runner } = setup();
  const orca = runner();
  const { handle } = await orca.start(
    request({ model: "claude-nonexistent-9-9" }),
    never(),
  );
  const waiting = orca.wait(handle, never());
  await Bun.sleep(50);
  fake.escalate(handle.dispatchId as string);
  const result = await waiting;
  expect(result.outcome).toBe("failed");
  expect(result.outcome === "failed" && result.reason).toContain(
    "modelUnavailable",
  );
  const stops = named(fake.calls(), "orchestration worker-stop");
  expect(stops.map((c) => value(c, "--dispatch"))).toEqual([handle.dispatchId]);
  expect(fake.state().workers[handle.dispatchId as string]?.lastFailure).toBe(
    "stopped",
  );
  await orca.close();
});

test("silence past the timeout is unknown and leaves the worker running", async () => {
  const { fake, runner } = setup();
  const orca = runner();
  const { handle } = await orca.start(request({ timeoutMs: 300 }), never());
  const result = await orca.wait(handle, never());
  expect(result).toEqual({
    outcome: "unknown",
    reason: "no report before the timeout",
  });
  expect(named(fake.calls(), "orchestration worker-stop")).toHaveLength(0);
  expect(fake.state().workers[handle.dispatchId as string]?.status).toBe(
    "dispatched",
  );
  await orca.close();
});

test("an abort ends the wait without stopping the worker", async () => {
  const { fake, runner } = setup();
  const orca = runner();
  const { handle } = await orca.start(request(), never());
  const abort = new AbortController();
  const waiting = orca.wait(handle, abort.signal);
  await Bun.sleep(50);
  abort.abort();
  expect((await waiting).outcome).toBe("unknown");
  expect(named(fake.calls(), "orchestration worker-stop")).toHaveLength(0);
  await orca.close();
});

test("two agents waiting at once each get their own report", async () => {
  const { fake, runner } = setup();
  const orca = runner();
  const a = (await orca.start(request(), never())).handle;
  const b = (await orca.start(request(), never())).handle;
  const waitA = orca.wait(a, never());
  const waitB = orca.wait(b, never());
  await Bun.sleep(50);
  fake.report(b.dispatchId as string, "succeeded", "B");
  await Bun.sleep(50);
  fake.report(a.dispatchId as string, "succeeded", "A");
  expect(await waitA).toEqual(ok("A"));
  expect(await waitB).toEqual(ok("B"));
  await orca.close();
});

test("stop is confirmed only when Orca says the worker stopped", async () => {
  const { fake, runner } = setup();
  const orca = runner();
  const running = (await orca.start(request(), never())).handle;
  const stuck = (await orca.start(request(), never())).handle;
  fake.failStops(stuck.dispatchId as string);
  expect(await orca.stop(running)).toEqual({ confirmed: true });
  expect(await orca.stop(running)).toEqual({ confirmed: true });
  expect(await orca.stop(stuck)).toEqual({ confirmed: false });
  const ids = named(fake.calls(), "orchestration worker-stop").map((c) =>
    value(c, "--retry-request"),
  );
  expect(new Set(ids).size).toBe(3);
  await orca.close();
});

test("an unknown coordinator handle is replaced by a new terminal that takes the Run", async () => {
  const { fake, book, runner } = setup();
  const orca = runner();
  const a = (await orca.start(request(), never())).handle;
  const [first] = coordinators(book.notes);
  fake.forgetTerminal(first as string);
  const b = (await orca.start(request(), never())).handle;
  const calls = fake.calls();
  expect(named(calls, "terminal create")).toHaveLength(2);
  const rebind = named(calls, "orchestration run-use");
  expect(rebind).toHaveLength(1);
  expect(value(rebind[0], "--id")).toBe(a.runId);
  const second = value(rebind[0], "--from");
  expect(second).not.toBe(first);
  expect(coordinators(book.notes)).toEqual([first, second] as string[]);
  expect(
    value(named(calls, "orchestration worker-start").at(-1), "--from"),
  ).toBe(second);
  fake.report(b.dispatchId as string, "succeeded", "B");
  expect(await orca.wait(b, never())).toEqual(ok("B"));
  expect(fake.state().runs[a.runId as string]?.boundTo).toBe(second as string);
  await orca.close();
});

test("a coordinator closed mid-wait still delivers the report", async () => {
  const { fake, book, runner } = setup();
  const orca = runner();
  const { handle } = await orca.start(request(), never());
  const waiting = orca.wait(handle, never());
  await Bun.sleep(50);
  fake.closeTerminal(coordinators(book.notes)[0] as string);
  fake.report(handle.dispatchId as string, "succeeded", "after close");
  expect(await waiting).toEqual(ok("after close"));
  await orca.close();
});

test("closing the coordinator unbinds the Run, and the next runner takes it back with the same handle", async () => {
  const { fake, book, runner } = setup();
  const before = runner();
  const { handle } = await before.start(request(), never());
  const coordinator = coordinators(book.notes)[0] as string;
  fake.closeTerminal(coordinator);
  expect(fake.state().runs[handle.runId as string]?.boundTo).toBeNull();
  fake.report(handle.dispatchId as string, "succeeded", "late answer");

  const after = runner(notebook(fake, book.notes));
  expect(await after.wait(handle, never())).toEqual(ok("late answer"));
  const calls = fake.calls();
  expect(named(calls, "terminal create")).toHaveLength(1);
  const binds = named(calls, "orchestration run-use");
  expect(binds.map((c) => value(c, "--from"))).toEqual([coordinator]);
  expect(fake.state().runs[handle.runId as string]?.boundTo).toBe(coordinator);
});

test("a runner made again after close binds a new coordinator and reads the unread report", async () => {
  const { fake, book, runner } = setup();
  const before = runner();
  const { handle } = await before.start(request(), never());
  await before.close();
  fake.report(handle.dispatchId as string, "succeeded", "late answer");

  const after = runner(notebook(fake, book.notes));
  expect(await after.wait(handle, never())).toEqual(ok("late answer"));
  const calls = fake.calls();
  expect(named(calls, "orchestration run-create")).toHaveLength(1);
  const bind = named(calls, "orchestration run-use")[0];
  expect(value(bind, "--id")).toBe(handle.runId);
  const old = value(named(calls, "orchestration worker-start")[0], "--from");
  expect(value(bind, "--from")).not.toBe(old);
  expect(fake.state().runs[handle.runId as string]?.boundTo).toBe(
    value(bind, "--from") as string,
  );
  await after.close();
});

test("a Run held by a terminal this run did not open is not taken over", async () => {
  const { fake, runner } = setup();
  const orca = runner();
  const { handle } = await orca.start(request(), never());
  const holder = fake.takeRun(handle.runId as string);
  fake.report(handle.dispatchId as string, "succeeded", "theirs now");
  const result = await orca.wait(handle, never());
  expect(result.outcome).toBe("unknown");
  expect(result.outcome === "unknown" && result.reason).toContain(
    handle.runId as string,
  );
  expect(result.outcome === "unknown" && result.reason).toContain(holder);

  const refused = await orca.start(request(), never()).catch((e: unknown) => e);
  expect(refused).not.toBeInstanceOf(StartUnconfirmed);
  expect((refused as Error).message).toContain(holder);
  expect(Object.keys(fake.state().workers)).toHaveLength(1);
  expect(named(fake.calls(), "orchestration run-use")).toHaveLength(0);
  expect(fake.state().runs[handle.runId as string]?.boundTo).toBe(holder);
  await orca.close();
});

test("a Run held by an earlier coordinator of this run is taken back", async () => {
  const { fake, book, runner } = setup();
  const orca = runner();
  const a = (await orca.start(request(), never())).handle;
  const [first] = coordinators(book.notes);
  fake.forgetTerminal(first as string);
  await orca.start(request(), never());
  const second = coordinators(book.notes)[1] as string;
  // The earlier handle is back and holds the Run, as an older process of this run could make it.
  fake.takeRun(a.runId as string, first);
  fake.report(a.dispatchId as string, "succeeded", "A");
  expect(await orca.wait(a, never())).toEqual(ok("A"));
  const binds = named(fake.calls(), "orchestration run-use");
  expect(binds.map((c) => value(c, "--from"))).toEqual([second, second]);
  expect(fake.state().runs[a.runId as string]?.boundTo).toBe(second);
  await orca.close();
});

test("a report gone from Orca and the notes is unknown, a stopped worker is stopped", async () => {
  const { fake, runner } = setup();
  const orca = runner();
  const done = (await orca.start(request(), never())).handle;
  const stopped = (await orca.start(request(), never())).handle;
  fake.report(done.dispatchId as string, "succeeded", "answer");
  fake.wipeMail();
  expect(await orca.stop(stopped)).toEqual({ confirmed: true });
  const result = await orca.wait(done, never());
  expect(result.outcome).toBe("unknown");
  expect(result.outcome === "unknown" && result.reason).toContain(
    "in neither this run's notes nor Orca's unread mail",
  );
  expect(await orca.wait(stopped, never())).toEqual({ outcome: "stopped" });
  await orca.close();
});

test("a start whose reply was lost is replayed under the same id", async () => {
  const { fake, runner } = setup();
  const orca = runner();
  fake.silence("orchestration worker-start");
  const { handle } = await orca.start(request(), never());
  const starts = named(fake.calls(), "orchestration worker-start");
  expect(starts).toHaveLength(2);
  expect(starts[1]?.argv).toEqual(starts[0]?.argv as string[]);
  expect(Object.keys(fake.state().workers)).toEqual([
    handle.dispatchId as string,
  ]);
  await orca.close();
});

/**
 * A process that dies at one start note, and a next process whose coordinator has changed by the
 * time it starts the same request again.
 */
async function startAfterCoordinatorChange(
  dies: Parameters<typeof notebook>[2],
) {
  const { fake } = setup();
  const same = request({ title: "Same request" });
  const first = notebook(fake, [], dies);
  const dying = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    group: GROUP,
    notebook: first,
  });
  await expect(dying.start(same, never())).rejects.toThrow(Crash);
  const old = coordinators(first.notes)[0] as string;
  fake.forgetTerminal(old);
  const book = notebook(fake, first.notes);
  const orca = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    group: GROUP,
    notebook: book,
  });
  await orca.start(request(), never());
  expect(coordinators(book.notes)).toHaveLength(2);
  const starts = () =>
    named(fake.calls(), "orchestration worker-start").filter(
      (c) => value(c, "--task-title") === "Same request",
    );
  const workers = () =>
    Object.values(fake.state().workers).filter(
      (w) => w.title === "Same request",
    );
  return { fake, orca, same, first, old, book, starts, workers };
}

test("a start whose reply was lost before the coordinator changed is resent unchanged and replays", async () => {
  const { fake, orca, same, starts, workers } =
    await startAfterCoordinatorChange({
      when: (n) => n.kind === "start.received",
      mode: "before",
    });
  const { handle, launched } = await orca.start(same, never());
  const [worker] = workers();
  expect(workers()).toHaveLength(1);
  expect(handle.dispatchId).toBe(worker?.dispatchId as string);
  expect(launched).toEqual({ agent: "codex", model: "gpt-6.2-astra" });
  const sent = starts();
  expect(sent).toHaveLength(2);
  expect(sent[1]?.argv).toEqual(sent[0]?.argv as string[]);
  expect(named(fake.calls(), "orchestration request-show")).toHaveLength(0);
  await orca.close();
});

test("a start never recorded before the coordinator changed starts fresh from the new one", async () => {
  const { orca, same, old, book, starts, workers } =
    await startAfterCoordinatorChange({
      when: (n) => n.kind === "start.sending",
      mode: "after",
    });
  const { handle } = await orca.start(same, never());
  expect(workers().map((w) => w.dispatchId)).toEqual([
    handle.dispatchId as string,
  ]);
  const sent = starts();
  // The dead process never sent it; the resend from the old handle is refused, then a fresh start.
  expect(sent.map((c) => value(c, "--from"))).toEqual([
    old,
    coordinators(book.notes)[1] as string,
  ]);
  expect(new Set(sent.map((c) => value(c, "--retry-request"))).size).toBe(2);
  await orca.close();
});

test("a replay Orca refuses for other input leaves the start unconfirmed", async () => {
  const { fake } = setup();
  const same = request();
  const first = notebook(fake, [], {
    when: (n) => n.kind === "start.received",
    mode: "before",
  });
  const dying = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    group: GROUP,
    notebook: first,
  });
  await expect(dying.start(same, never())).rejects.toThrow(Crash);
  const retry = first.notes.find((n) => n.kind === "start.sending")?.retry;
  fake.poisonRequest(retry as string);
  const orca = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    group: GROUP,
    notebook: notebook(fake, first.notes),
  });
  const refused = await orca
    .start(same, never())
    .catch((error: unknown) => error);
  expect(refused).toBeInstanceOf(StartUnconfirmed);
  expect((refused as Error).message).toContain("request_mismatch");
  expect(Object.keys(fake.state().workers)).toHaveLength(1);
  await orca.close();
});

/**
 * A process that dies right after a consume whose batch held B, which arrived after the peek, before
 * B is noted. Then its coordinator is gone, so the consume cannot be replayed.
 */
async function diedMidConsume() {
  const { fake } = setup();
  const p1 = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    group: GROUP,
    notebook: notebook(fake),
  });
  const a = (await p1.start(request(), never())).handle;
  const b = (await p1.start(request(), never())).handle;
  await p1.close();
  const dying = notebook(fake, fakeNotesOf(fake), {
    when: (n) => n.id === `msg_${b.dispatchId}`,
    mode: "before",
  });
  const hooked: RunnerNotebook = {
    notes: dying.notes,
    note(n) {
      dying.note(n);
      if (n.kind === "consume.sending")
        fake.report(b.dispatchId as string, "succeeded", "B");
    },
  };
  const p2 = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    group: GROUP,
    notebook: hooked,
  });
  fake.report(a.dispatchId as string, "succeeded", "A");
  expect((await p2.wait(a, never())).outcome).toBe("unknown");
  expect(dying.dead).toBe(true);
  expect(fake.state().mail.every((m) => m.read)).toBe(true);
  const old = coordinators(dying.notes).at(-1) as string;
  fake.forgetTerminal(old);
  const retry = dying.notes.find((n) => n.kind === "consume.sending")?.retry;
  return { fake, a, b, notes: dying.notes, old, retry };
}

test("a consume that died before its reply was noted is recovered from the inbox", async () => {
  const { fake, a, b, notes, old, retry } = await diedMidConsume();
  // The next process replaces the coordinator on its first start, then reads B back.
  const p3 = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    group: GROUP,
    notebook: notebook(fake, notes),
  });
  await p3.start(request(), never());
  expect(await p3.wait(b, never())).toEqual(ok("B"));
  expect(await p3.wait(a, never())).toEqual(ok("A"));
  const calls = fake.calls();
  expect(named(calls, "orchestration inbox")).toHaveLength(1);
  for (const call of consuming(calls).filter(
    (c) => value(c, "--retry-request") === retry,
  ))
    expect(value(call, "--terminal")).toBe(old);
  await p3.close();
});

test("an inbox read that fills its limit is read again with a larger one", async () => {
  const { fake, b, notes } = await diedMidConsume();
  // A thousand newer messages push B out of the first page, which is newest first.
  fake.stray(b.runId as string, 1000, true);
  const p3 = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    group: GROUP,
    notebook: notebook(fake, notes),
  });
  await p3.start(request(), never());
  expect(await p3.wait(b, never())).toEqual(ok("B"));
  const limits = named(fake.calls(), "orchestration inbox").map((c) =>
    value(c, "--limit"),
  );
  expect(limits).toEqual(["1000", "4000"]);
  await p3.close();
});

/** The notes the fake's log holds so far, as a journal would give them back. */
function fakeNotesOf(fake: Fake) {
  return fake.log().flatMap((l) => ("note" in l ? [l.note] : []));
}

test("Orca down during a wait: the wait goes on and gets the report", async () => {
  const { fake, runner } = setup();
  const orca = runner();
  const { handle } = await orca.start(request(), never());
  fake.down(1_200);
  fake.report(handle.dispatchId as string, "succeeded", "after restart");
  expect(await orca.wait(handle, never())).toEqual(ok("after restart"));
  await orca.close();
});

test("Orca down past the timeout is unknown, never failed", async () => {
  const { fake, runner } = setup();
  const orca = runner();
  const { handle } = await orca.start(request({ timeoutMs: 1_000 }), never());
  fake.down(5_000);
  const result = await orca.wait(handle, never());
  expect(result.outcome).toBe("unknown");
  expect(result.outcome === "unknown" && result.reason).toContain(
    "Orca could not be reached",
  );
  expect(result.outcome === "unknown" && result.reason).toContain(
    "runtime_unavailable",
  );
  await orca.close();
});

test("close closes the coordinator terminal, notes it, and leaves workers running", async () => {
  const { fake, book, runner } = setup();
  const orca = runner();
  const { handle } = await orca.start(request(), never());
  const coordinator = coordinators(book.notes)[0] as string;
  await orca.close();
  const state = fake.state();
  expect(state.terminals[coordinator]).toBe("closed");
  expect(book.notes.at(-1)).toEqual({
    kind: "coordinator.closed",
    handle: coordinator,
  });
  expect(state.workers[handle.dispatchId as string]?.status).toBe("dispatched");
  expect(named(fake.calls(), "orchestration worker-stop")).toHaveLength(0);
});

test("every CLI call runs local with only HOME and PATH", async () => {
  const { fake, runner } = setup();
  const orca = runner();
  const { handle } = await orca.start(request(), never());
  fake.report(handle.dispatchId as string, "succeeded", "ok");
  await orca.wait(handle, never());
  await orca.stop(handle);
  await orca.close();
  const calls = fake.calls();
  expect(calls.length).toBeGreaterThan(5);
  for (const call of calls) {
    // The fake's /bin/sh wrapper adds PWD and SHLVL itself.
    const passed = Object.keys(call.env).filter(
      (k) => k !== "PWD" && k !== "SHLVL",
    );
    expect(passed.sort()).toEqual(["HOME", "PATH"]);
    expect(value(call, "--environment")).toBe("local");
  }
});

/**
 * One Run, three workers: two report, one escalates. Runs the same calls the host would make and
 * stops at the first call that hits a dead notebook.
 */
async function threeWorkers(
  fake: Fake,
  book: ReturnType<typeof notebook>,
  requests: AgentRequest[],
  progress: { reported: boolean },
  group: { repo: string; name: string },
) {
  const orca = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    notebook: book,
    group,
  });
  const results: AgentResult[] = [];
  const abort = new AbortController();
  try {
    const handles = [];
    for (const r of requests)
      handles.push((await orca.start(r, never())).handle);
    if (!progress.reported) {
      fake.report(handles[0]?.dispatchId as string, "succeeded", "body A");
      fake.report(handles[1]?.dispatchId as string, "succeeded", "body B");
      fake.escalate(handles[2]?.dispatchId as string);
      progress.reported = true;
    }
    for (const h of handles) {
      const result = await orca.wait(h, abort.signal);
      if (book.dead) break;
      results.push(result);
    }
  } catch (error) {
    if (!(error instanceof Crash)) throw error;
  }
  abort.abort();
  return results;
}

test("a process that dies at any note leaves one Run, one worker per request and every report", async () => {
  const group = { repo: "/work/repo", name: "wf-crash" };
  const requests = ["A", "B", "C"].map((t) =>
    request({ title: `task ${t}`, timeoutMs: 10_000 }),
  );
  const clean = fakeOrca("/work/repo");
  fakes.push(clean);
  const whole = notebook(clean);
  await threeWorkers(clean, whole, requests, { reported: false }, group);
  const total = whole.notes.length;
  expect(total).toBeGreaterThan(10);

  const cases = Array.from({ length: total }, (_, i) => i + 1).flatMap((n) =>
    (["after", "before"] as const).map((mode) => ({ n, mode })),
  );
  await Promise.all(
    cases.map(async ({ n, mode }) => {
      const label = `died ${mode} note ${n}`;
      const fake = fakeOrca("/work/repo");
      fakes.push(fake);
      const own = requests.map((r) => ({ ...r, requestId: randomUUID() }));
      const progress = { reported: false };
      const first = notebook(fake, [], { when: (_, k) => k === n, mode });
      await threeWorkers(fake, first, own, progress, group);
      expect(first.dead, label).toBe(true);

      const book = notebook(fake, first.notes);
      const results = await threeWorkers(fake, book, own, progress, group);
      expect(results.slice(0, 2), label).toEqual([ok("body A"), ok("body B")]);
      expect(results[2]?.outcome, label).toBe("failed");

      const state = fake.state();
      expect(Object.keys(state.runs), label).toHaveLength(1);
      // One workspace, made once: a create whose reply was lost is found in the list.
      const children = state.worktrees.filter((w) => !w.isMainWorktree);
      expect(
        children.map((w) => w.displayName),
        label,
      ).toEqual([group.name]);
      expect(
        state.effects.filter((e) => e.method === "worktree.create"),
        label,
      ).toHaveLength(1);
      for (const c of [
        ...named(fake.calls(), "terminal create"),
        ...named(fake.calls(), "orchestration worker-start"),
      ])
        expect(value(c, "--worktree"), label).toBe(`path:${children[0]?.path}`);
      const started = state.effects.filter(
        (e) => e.method === "orchestration.workerStart",
      );
      expect(started, label).toHaveLength(3);
      const calls = fake.calls();
      for (const r of own) {
        const sent = named(calls, "orchestration worker-start").filter(
          (c) => value(c, "--task-title") === r.title,
        );
        expect(
          new Set(sent.map((c) => value(c, "--retry-request"))).size,
          label,
        ).toBe(1);
      }
      // Allowed: one terminal created whose handle the process died before noting. Nothing names
      // it, so nothing can close it; it is an idle tab, not a second worker.
      const noted = new Set(coordinators(book.notes));
      const orphans = Object.keys(state.terminals).filter((t) => !noted.has(t));
      expect(orphans.length, label).toBeLessThanOrEqual(
        mode === "before" && whole.notes[n - 1]?.kind === "coordinator" ? 1 : 0,
      );
      const mailIds = book.notes
        .filter((x) => x.kind === "mail")
        .map((x) => x.id);
      expect(new Set(mailIds).size, label).toBe(mailIds.length);
      expect(mailIds.length, label).toBe(3);
      // No consuming check ran before every message it returned was noted.
      const log = fake.log();
      log.forEach((line, at) => {
        if (
          !("argv" in line) ||
          line.argv[1] !== "check" ||
          line.argv.includes("--peek")
        )
          return;
        const batch = state.requests[value(line, "--retry-request") as string]
          ?.reply as { messages: { id: string }[] };
        for (const m of batch.messages) {
          const notedAt = log.findIndex(
            (l) => "note" in l && l.note.id === m.id,
          );
          expect(notedAt, `${label}: ${m.id}`).toBeGreaterThan(-1);
          expect(notedAt, `${label}: ${m.id}`).toBeLessThan(at);
        }
      });
    }),
  );
}, 120_000);

const fixture = (name: string) =>
  readFileSync(join(import.meta.dir, "fixtures", name), "utf8");
const codexPages = ["codex-search-read-1.json", "codex-search-read-2.json"].map(
  (name) => JSON.parse(fixture(name)).result,
);
const codexThread = "01a207a8-defe-7b02-85b1-8d7f32d30364";

function withHome() {
  const { fake, book } = setup();
  const home = mkdtempSync(join(tmpdir(), "orca-runner-home-"));
  homes.push(home);
  const orca = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    group: GROUP,
    notebook: book,
    home,
  });
  return { fake, orca, home };
}
const homes: string[] = [];
afterAll(() => {
  for (const home of homes) rmSync(home, { recursive: true, force: true });
});

test("a succeeded step carries the transcript's model and web activity and the log's usage", async () => {
  const { fake, orca, home } = withHome();
  const day = join(home, ".codex", "sessions", "2026", "11", "24");
  mkdirSync(day, { recursive: true });
  writeFileSync(
    join(day, `rollout-2026-11-24T09-20-55-${codexThread}.jsonl`),
    fixture("codex-rollout.jsonl"),
  );
  // The launched model differs, so the transcript's is the one taken.
  const { handle } = await orca.start(
    request({ model: "gpt-launched" }),
    never(),
  );
  fake.transcript(handle.dispatchId as string, codexPages);
  fake.report(handle.dispatchId as string, "succeeded", "found");
  expect(await orca.wait(handle, never())).toEqual({
    outcome: "succeeded",
    body: "found",
    model: "gpt-6.2-astra",
    usage: { inputTokens: 164747, cacheReadTokens: 138496, outputTokens: 339 },
    web: {
      searches: [
        "latest stable Bun JavaScript runtime release github oven-sh/bun releases latest",
      ],
      opened: ["https://github.com/oven-sh/bun/releases/latest"],
    },
  });
  const reads = named(fake.calls(), "orchestration worker-read");
  expect(reads.map((c) => value(c, "--cursor"))).toEqual([undefined, "owr1_1"]);
  await orca.close();
});

test("evidence that cannot be read is left out and the step still succeeds", async () => {
  const { fake, orca } = withHome();
  // A transcript but no log file: web activity, no usage.
  const a = (await orca.start(request({ model: "gpt-launched" }), never()))
    .handle;
  fake.transcript(a.dispatchId as string, codexPages);
  fake.report(a.dispatchId as string, "succeeded", "A");
  const withoutLog = await orca.wait(a, never());
  expect(withoutLog).toMatchObject({ outcome: "succeeded", body: "A" });
  expect(withoutLog).not.toHaveProperty("usage");
  expect(withoutLog).toHaveProperty("web");

  // No transcript: only the launched model.
  const b = (await orca.start(request({ model: "gpt-launched" }), never()))
    .handle;
  fake.report(b.dispatchId as string, "succeeded", "B");
  expect(await orca.wait(b, never())).toEqual({
    outcome: "succeeded",
    body: "B",
    model: "gpt-launched",
  });

  // worker-read refused: the same.
  const c = (await orca.start(request({ model: "gpt-launched" }), never()))
    .handle;
  fake.transcript(c.dispatchId as string, "refused");
  fake.report(c.dispatchId as string, "succeeded", "C");
  expect(await orca.wait(c, never())).toEqual({
    outcome: "succeeded",
    body: "C",
    model: "gpt-launched",
  });
  await orca.close();
});

const children = (fake: Fake) =>
  fake.state().worktrees.filter((w) => !w.isMainWorktree);

test("grouped: one shared workspace holds the coordinator and every worker", async () => {
  const { fake, book } = setup();
  const orca = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    notebook: book,
    group: GROUP,
  });
  const a = (await orca.start(request(), never())).handle;
  await orca.start(request(), never());
  const [child] = children(fake);
  expect(children(fake)).toHaveLength(1);
  expect(child?.path).toEndWith(`/${GROUP.name}`);
  expect(child?.parentWorktreeId).toBe("fake-repo::/work/repo");
  const calls = fake.calls();
  expect(named(calls, "worktree list")).toHaveLength(1);
  expect(named(calls, "worktree create")).toHaveLength(1);
  const placed = [
    ...named(calls, "terminal create"),
    ...named(calls, "orchestration worker-start"),
  ];
  expect(placed).toHaveLength(3);
  for (const c of placed)
    expect(value(c, "--worktree")).toBe(`path:${child?.path}`);
  expect(book.notes.filter((n) => n.kind === "workspace")).toEqual([
    {
      kind: "workspace",
      name: GROUP.name,
      path: child?.path,
      id: child?.id,
      branch: child?.branch,
    },
  ]);
  const spec = fake.state().workers[a.dispatchId as string]?.spec ?? "";
  expect(spec).toContain(`Your working directory is ${child?.path}`);
  expect(spec).toContain("shared by every agent of the run");
  expect(spec).toContain("relative paths are fine");
  expect(spec).not.toContain(runDir);

  // A runner made again from the notes makes nothing new.
  const again = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    notebook: notebook(fake, book.notes),
    group: GROUP,
  });
  await again.start(request(), never());
  expect(named(fake.calls(), "worktree list")).toHaveLength(1);
  expect(named(fake.calls(), "worktree create")).toHaveLength(1);
  await orca.close();
});

test("grouped: a shared workspace that vanished fails the next agent unless the runner may replace it", async () => {
  const { fake, book } = setup();
  const before = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    notebook: book,
    group: GROUP,
  });
  await before.start(request(), never());
  const path = children(fake)[0]?.path as string;
  fake.dropWorktree(path);
  const after = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    notebook: notebook(fake, book.notes),
    group: GROUP,
  });
  await expect(after.start(request(), never())).rejects.toThrow(
    `This run's shared workspace ${path} is gone`,
  );
  expect(named(fake.calls(), "worktree create")).toHaveLength(1);
  expect(children(fake)).toHaveLength(0);
});

test("grouped: a shared workspace that vanished is made again under the same name, and the prompt says the earlier files are gone", async () => {
  const { fake, book } = setup();
  const before = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    notebook: book,
    group: GROUP,
  });
  const first = (await before.start(request(), never())).handle;
  const path = children(fake)[0]?.path as string;
  fake.dropWorktree(path);

  const later = notebook(fake, book.notes);
  const after = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    notebook: later,
    group: GROUP,
    replaceLostWorkspace: true,
  });
  const { handle } = await after.start(request(), never());
  const spec = (h: typeof handle) =>
    fake.state().workers[h.dispatchId as string]?.spec ?? "";
  expect(spec(first)).toContain(
    "Files other agents of this run left there are yours to read and build on.",
  );
  expect(spec(handle)).toContain(
    "files the run's earlier agents wrote are gone",
  );
  expect(spec(handle)).not.toContain("left there are yours");
  fake.report(handle.dispatchId as string, "succeeded", "B");
  expect(await after.wait(handle, never())).toEqual(ok("B"));
  expect(children(fake).map((w) => w.path)).toEqual([path]);
  expect(named(fake.calls(), "worktree create")).toHaveLength(2);
  expect(
    value(
      named(fake.calls(), "orchestration worker-start").at(-1),
      "--worktree",
    ),
  ).toBe(`path:${path}`);
  // The coordinator closed with the old workspace and the Run lost it. A new coordinator inside the
  // new workspace holds the Run, and the dead handle was never bound again.
  const [dead, coordinator] = coordinators(later.notes);
  expect(coordinators(later.notes)).toHaveLength(2);
  const state = fake.state();
  expect(state.terminals[dead as string]).toBe("closed");
  expect(state.terminalIn?.[coordinator as string]).toBe(path);
  expect(state.terminals[coordinator as string]).toBe("alive");
  expect(state.runs[handle.runId as string]?.boundTo).toBe(coordinator);
  expect(
    named(fake.calls(), "orchestration run-use").map((c) => value(c, "--from")),
  ).toEqual([coordinator]);
  await after.close();
});

test("the fake gives a taken workspace name a suffix, as Orca does", async () => {
  const { fake } = setup();
  const create = () =>
    JSON.parse(
      Bun.spawnSync([
        fake.bin,
        ...[
          "worktree",
          "create",
          "--name",
          "wf-twice",
          "--repo",
          "path:/work/repo",
        ],
        ...[
          "--parent-worktree",
          "path:/work/repo",
          "--setup",
          "skip",
          "--json",
        ],
      ]).stdout.toString(),
    ).result.worktree;
  expect(create().path).toEndWith("/wf-twice");
  const second = create();
  expect(second.path).toEndWith("/wf-twice-2");
  expect(second.branch).toBe("refs/heads/fake-user/wf-twice-2");
  expect(children(fake)).toHaveLength(2);
});

test("grouped: a suffixed workspace this run made, whose reply was lost, is found again", async () => {
  const { fake } = setup();
  // Something else holds the exact name, so this run's create comes back as `-2`.
  fake.foreignWorktree(GROUP.name);
  const first = notebook(fake, [], {
    when: (n) => n.kind === "workspace",
    mode: "before",
  });
  const dying = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    notebook: first,
    group: GROUP,
  });
  await expect(dying.start(request(), never())).rejects.toThrow(Crash);

  const book = notebook(fake, first.notes);
  const orca = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    notebook: book,
    group: GROUP,
  });
  const { handle } = await orca.start(request(), never());
  const mine = children(fake).filter((w) => w.parentWorktreeId !== "elsewhere");
  expect(mine.map((w) => w.displayName)).toEqual([`${GROUP.name}-2`]);
  expect(named(fake.calls(), "worktree create")).toHaveLength(1);
  expect(handle.workspace).toBe(mine[0]?.path as string);
  await orca.close();
});

/** A real git repo the fake knows as a workspace root, with one commit on its HEAD. */
function gitRepo() {
  const repo = mkdtempSync(join(tmpdir(), "orca-runner-git-"));
  homes.push(repo);
  const git = (...args: string[]) =>
    Bun.spawnSync(["git", "-C", repo, ...args], {
      env: {
        ...process.env,
        GIT_AUTHOR_NAME: "t",
        GIT_AUTHOR_EMAIL: "t@example.com",
        GIT_COMMITTER_NAME: "t",
        GIT_COMMITTER_EMAIL: "t@example.com",
      },
    });
  git("init", "-q", "-b", "main");
  git("commit", "-q", "--allow-empty", "-m", "base");
  return { repo, git };
}

const shared = (notes: readonly Record<string, unknown>[]) =>
  notes.find((n) => n.kind === "workspace") as {
    path: string;
    branch?: string;
  };

async function groupedRun(repo: string, name: string) {
  const fake = fakeOrca(repo);
  fakes.push(fake);
  const book = notebook(fake);
  const orca = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    notebook: book,
    group: { repo, name },
  });
  await orca.start(request({ workspace: repo }), never());
  await orca.close();
  return { fake, notes: book.notes };
}

test("releaseWorkspace removes the workspace and its merged branch, and is safe to call again", async () => {
  const { repo, git } = gitRepo();
  const { fake, notes } = await groupedRun(repo, "wf-done");
  git("branch", "fake-user/wf-done");
  const release = () =>
    releaseWorkspace({ orca: fake.bin, workspace: shared(notes), repo });
  expect(await release()).toEqual({ removed: true, branch: "deleted" });
  expect(children(fake)).toHaveLength(0);
  expect(git("branch", "--list", "fake-user/wf-done").stdout.toString()).toBe(
    "",
  );
  expect(await release()).toEqual({ removed: true, branch: "none" });
});

test("releaseWorkspace removes a workspace agents left files in, and names what went with it", async () => {
  const { repo } = gitRepo();
  const { fake, notes } = await groupedRun(repo, "wf-files");
  const child = (children(fake)[0] as { path: string }).path;
  // Orca refuses to remove a workspace with untracked files unless forced (docs/orca-cli/s12.md).
  execFileSync("git", ["init", "-q"], { cwd: child });
  writeFileSync(join(child, "report-body.json"), "{}");
  const released = await releaseWorkspace({
    orca: fake.bin,
    workspace: shared(notes),
    repo,
  });
  expect(released.removed).toBe(true);
  expect(released.discarded).toEqual(["?? report-body.json"]);
  expect(children(fake)).toHaveLength(0);
});

test("releaseWorkspace keeps a branch with a commit of its own and says why", async () => {
  const { repo, git } = gitRepo();
  const { fake, notes } = await groupedRun(repo, "wf-work");
  git("checkout", "-q", "-b", "fake-user/wf-work");
  git("commit", "-q", "--allow-empty", "-m", "agent work");
  git("checkout", "-q", "main");
  const released = await releaseWorkspace({
    orca: fake.bin,
    workspace: shared(notes),
    repo,
  });
  expect(released.removed).toBe(true);
  expect(released.branch).toBe("kept");
  expect(released.detail).toContain("not fully merged");
  expect(
    git("branch", "--list", "fake-user/wf-work").stdout.toString(),
  ).toContain("fake-user/wf-work");
});

test("an abort while Orca is down ends the start at once, and says nothing was sent", async () => {
  const { fake, runner } = setup();
  const orca = runner();
  fake.down(20_000);
  const abort = new AbortController();
  const began = Date.now();
  const starting = orca
    .start(request({ timeoutMs: 30_000 }), abort.signal)
    .catch((e: unknown) => e);
  await Bun.sleep(300);
  abort.abort();
  const refused = await starting;
  expect(Date.now() - began).toBeLessThan(2_000);
  expect(refused).toBeInstanceOf(StartUnconfirmed);
  expect((refused as Error).message).toContain("no agent was started");
  await orca.close();
});

test("an abort after the start request was noted says it may have gone out", async () => {
  const { fake } = setup();
  const same = request({ timeoutMs: 30_000 });
  const first = notebook(fake, [], {
    when: (n) => n.kind === "start.sending",
    mode: "after",
  });
  const dying = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    group: GROUP,
    notebook: first,
  });
  await expect(dying.start(same, never())).rejects.toThrow(Crash);
  fake.down(20_000);
  const orca = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    group: GROUP,
    notebook: notebook(fake, first.notes),
  });
  const abort = new AbortController();
  const starting = orca.start(same, abort.signal).catch((e: unknown) => e);
  await Bun.sleep(300);
  abort.abort();
  const refused = await starting;
  expect(refused).toBeInstanceOf(StartUnconfirmed);
  expect((refused as Error).message).toContain(
    "after the start request went to Orca",
  );
  await orca.close();
});

test("a CLI call that hangs is killed and the start sent again under its id", async () => {
  const { fake, book } = setup();
  const orca = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    group: GROUP,
    notebook: book,
    callTimeoutMs: 400,
  });
  fake.hang("orchestration worker-start");
  const { handle } = await orca.start(request(), never());
  const sent = named(fake.calls(), "orchestration worker-start");
  expect(sent).toHaveLength(2);
  expect(sent[1]?.argv).toEqual(sent[0]?.argv as string[]);
  expect(Object.keys(fake.state().workers)).toEqual([
    handle.dispatchId as string,
  ]);
  await orca.close();
});

test("close does not wait behind a call that hangs", async () => {
  const { fake, runner } = setup();
  const orca = runner();
  fake.hang("terminal create");
  const starting = orca.start(request(), never()).catch(() => undefined);
  await Bun.sleep(200);
  const began = Date.now();
  await orca.close();
  expect(Date.now() - began).toBeLessThan(1_500);
  await starting;
});

test("close gives up on a terminal close that hangs", async () => {
  const { fake, book } = setup();
  const orca = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    group: GROUP,
    notebook: book,
    callTimeoutMs: 300,
  });
  await orca.start(request(), never());
  fake.hang("terminal close");
  const began = Date.now();
  await orca.close();
  expect(Date.now() - began).toBeLessThan(2_000);
});

test("a start receipt that cannot be read is unconfirmed, not failed", async () => {
  const { fake, runner } = setup();
  const orca = runner();
  fake.garble("orchestration worker-start");
  const refused = await orca.start(request(), never()).catch((e: unknown) => e);
  expect(refused).toBeInstanceOf(StartUnconfirmed);
  // Orca did start it; the runner must not call that a failure.
  expect(Object.keys(fake.state().workers)).toHaveLength(1);
  await orca.close();
});

test("an Orca code the runner does not know, after the start went out, is unconfirmed", async () => {
  const { fake, runner } = setup();
  const orca = runner();
  await orca.start(request(), never());
  fake.refuse("orchestration worker-start", "internal_error");
  const refused = await orca.start(request(), never()).catch((e: unknown) => e);
  expect(refused).toBeInstanceOf(StartUnconfirmed);
  expect((refused as Error).message).toContain("internal_error");
  await orca.close();
});

test("Orca down during the first start notes each intent once", async () => {
  const { fake, book } = setup();
  const orca = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    notebook: book,
    group: GROUP,
  });
  fake.down(1_600);
  await orca.start(request({ timeoutMs: 10_000 }), never());
  const kinds = book.notes.map((n) => n.kind);
  expect(kinds.filter((k) => k === "workspace.creating")).toHaveLength(1);
  expect(kinds.filter((k) => k === "coordinator.creating")).toHaveLength(1);
  expect(named(fake.calls(), "worktree list").length).toBeGreaterThan(2);
  await orca.close();
});

test("a run resumed under another workspace name is refused before anything happens", async () => {
  const { fake, book, runner } = setup();
  const grouped = runner();
  await grouped.start(request(), never());
  await grouped.close();
  expect(() =>
    createOrcaRunner({
      orca: fake.bin,
      title: "wf test",
      notebook: notebook(fake, book.notes),
      group: { ...GROUP, name: "wf-other" },
    }),
  ).toThrow(`"${GROUP.name}", not "wf-other"`);
});

test("grouped: a fence, then an unknown worktree on the retry, still ends with the worker started", async () => {
  const { fake, book } = setup();
  const orca = createOrcaRunner({
    orca: fake.bin,
    title: "wf test",
    notebook: book,
    group: GROUP,
    replaceLostWorkspace: true,
  });
  await orca.start(request(), never());
  const path = children(fake)[0]?.path as string;
  // The list the runner reads next still shows the workspace, so it binds the Run again first.
  fake.staleList();
  fake.dropWorktree(path);
  const { handle } = await orca.start(request(), never());
  fake.report(handle.dispatchId as string, "succeeded", "B");
  expect(await orca.wait(handle, never())).toEqual(ok("B"));
  expect(children(fake).map((w) => w.path)).toEqual([path]);
  const [, coordinator] = coordinators(book.notes);
  expect(fake.state().runs[handle.runId as string]?.boundTo).toBe(coordinator);
  await orca.close();
});
