import { afterEach, expect, test } from "bun:test";
import { spawn, spawnSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import {
  appendFileSync,
  closeSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  openSync,
  readdirSync,
  readFileSync,
  realpathSync,
  renameSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import type {
  WorkflowRunReply,
  WorkflowRunRequest,
} from "../../src/contracts/workflow-run";
import { WorkflowRunReplySchema } from "../../src/contracts/workflow-run";
import { JOURNAL_FILE, readJournal } from "../../src/workflow/journal";
import { exportFolder } from "../../src/workflow/result-files";
import { handleWorkflowRun } from "../../src/workflow/run-service";
import { readRunState } from "../../src/workflow/run-state";
import {
  engineLog,
  launchFile,
  readLaunch,
  runFolder,
  scriptCopy,
  workflowRuns,
} from "../../src/workflow/run-store";
import { removeRunWorkspace } from "../../src/workflow/run-workspace";
import { fakeOrca } from "./support/fake-orca";

// The run service against real detached engine processes: the fake Orca for live runs, a recorded
// test case for replays.

const PAIR = `export const meta = { name: "pair" };
phase("Work");
const [a, b] = await parallel(
  [() => agent("Do A", { label: "a" }), () => agent("Do B", { label: "b" })],
  { minOk: "all" },
);
phase("Wrap up");
const c = await agent(\`Join \${a} and \${b}\`, { label: "c" });
return { deliverables: [{ filename: "out.md", markdown: [a, b, c].join("\\n") }] };
`;
const ENTRY = join(import.meta.dir, "support", "engine-entry.ts");
const FIXTURES = join(import.meta.dir, "fixtures", "workflows");

const cleanups: (() => void)[] = [];
afterEach(() => {
  for (const clean of cleanups.splice(0)) clean();
});

type World = ReturnType<typeof world>;

/** A repo with one workflow, a store, and engines started as real detached processes. */
function world(options: { orca?: boolean; script?: string } = {}) {
  const root = realpathSync(mkdtempSync(join(tmpdir(), "run-service-")));
  const repo = join(root, "repo");
  mkdirSync(join(repo, ".git"), { recursive: true });
  mkdirSync(join(repo, ".odw", "workflows"), { recursive: true });
  mkdirSync(join(repo, ".odw", "tests"), { recursive: true });
  writeFileSync(
    join(repo, ".odw", "workflows", "pair.js"),
    options.script ?? PAIR,
  );
  const store = join(root, "store");
  const fake = options.orca === false ? undefined : fakeOrca(repo);
  const workers = { hold: false };
  const reported = new Set<string>();
  const timer = setInterval(() => {
    if (!fake || workers.hold) return;
    let started: ReturnType<typeof fake.state>["workers"];
    try {
      started = fake.state().workers;
    } catch {
      return; // the fake was mid-write; the next tick reads it whole
    }
    for (const w of Object.values(started)) {
      if (reported.has(w.dispatchId) || w.status !== "dispatched") continue;
      reported.add(w.dispatchId);
      fake.report(w.dispatchId, "succeeded", `reply to ${w.title}`);
    }
  }, 10);
  const engines: ReturnType<typeof spawn>[] = [];
  cleanups.push(() => {
    clearInterval(timer);
    for (const e of engines) e.exitCode === null && e.kill("SIGKILL");
    fake?.remove();
    rmSync(root, { recursive: true, force: true });
  });
  // `dead` spawns stand for a CLI that died after making the run folder, before its engine started.
  const spawns = { dead: 0, calls: 0 };
  const spawnEngine = (folder: string, options?: { force: boolean }) => {
    spawns.calls++;
    if (spawns.dead > 0) {
      spawns.dead--;
      return Promise.resolve();
    }
    const log = openSync(engineLog(folder), "a");
    const child = spawn(
      "bun",
      [
        ENTRY,
        folder,
        ...(fake ? [fake.bin] : []),
        ...(options?.force ? ["--force-resume"] : []),
      ],
      { detached: true, stdio: ["ignore", log, log] },
    );
    closeSync(log);
    child.unref();
    engines.push(child);
    return new Promise((resolve) => child.once("exit", resolve));
  };
  const call = async (request: WorkflowRunRequest) =>
    WorkflowRunReplySchema.parse(
      await handleWorkflowRun(request, {
        storeRoot: store,
        workspace: repo,
        orca: fake?.bin ?? null,
        spawnEngine,
      }),
    );
  const runsOf = (workflowId = PAIR_ID) =>
    workflowRuns(store, repo, workflowId);
  return { root, repo, store, fake, workers, engines, spawns, call, runsOf };
}

const PAIR_ID = "workspace:.odw/workflows/pair.js";

async function until(check: () => boolean | Promise<boolean>, ms = 20_000) {
  const end = Date.now() + ms;
  while (!(await check())) {
    if (Date.now() > end) throw new Error("timed out");
    await Bun.sleep(20);
  }
}

function run(reply: WorkflowRunReply) {
  if (reply.kind !== "run")
    throw new Error(`not a run: ${JSON.stringify(reply)}`);
  return reply.run;
}
function definition(reply: WorkflowRunReply) {
  if (reply.kind !== "definition")
    throw new Error(`not a definition: ${JSON.stringify(reply)}`);
  return reply;
}

async function startLive(w: World, workflowId = PAIR_ID) {
  const { revision } = definition(
    await w.call({ kind: "describe", workflowId }),
  );
  const runId = randomUUID();
  const reply = await w.call({
    kind: "start",
    workflowId,
    runId,
    revision,
    mode: "live",
  });
  return { runId, revision, reply };
}
const inspect = async (w: World, runId: string) =>
  run(await w.call({ kind: "inspect", workflowId: PAIR_ID, runId }));
const settled = async (w: World, runId: string) => {
  await until(async () => (await inspect(w, runId)).engine === "ended");
  return inspect(w, runId);
};
const folderOf = (w: World, runId: string) => runFolder(w.runsOf(), runId);
const engineStarts = (w: World, runId: string) =>
  readJournal(folderOf(w, runId)).filter((e) => e.type === "engine.started")
    .length;
const attached = (w: World, runId: string) => {
  try {
    return readJournal(folderOf(w, runId)).filter(
      (e) => e.type === "step.attached",
    ).length;
  } catch {
    return 0;
  }
};
const titles = (w: World) =>
  Object.values(w.fake?.state().workers ?? {})
    .map((x) => x.title)
    .sort();

test("a replay runs a recorded test case to its six result files, with no Orca", async () => {
  const w = world({ orca: false });
  const workflows = join(w.repo, ".odw", "workflows");
  copyFileSync(
    join(FIXTURES, "reference-survey.js"),
    join(workflows, "survey.js"),
  );
  copyFileSync(
    join(FIXTURES, "reference-survey.json"),
    join(w.repo, ".odw", "tests", "survey.json"),
  );
  const workflowId = "workspace:.odw/workflows/survey.js";
  const described = definition(await w.call({ kind: "describe", workflowId }));
  expect(described.name).toBe("reference-survey");
  expect(described.live.available).toBe(false);
  const [testCase] = described.cases;
  expect(testCase?.name).toBe("기록된 응답");
  const runId = randomUUID();
  const reply = await w.call({
    kind: "start",
    workflowId,
    runId,
    revision: described.revision,
    mode: "replay",
    caseName: testCase?.name as string,
  });
  expect(run(reply).mode).toBe("replay");
  let view = run(reply);
  await until(async () => {
    view = run(await w.call({ kind: "inspect", workflowId, runId }));
    return view.engine === "ended";
  });
  expect(view.state).toBe("passed");
  expect(view.files).toHaveLength(6);
  for (const file of view.files) {
    expect(file.format).toBe("markdown");
    expect("content" in file && file.content.length).toBeGreaterThan(0);
  }
  expect(view.workspace).toBeUndefined();
}, 30_000);

test("a result over the definition cap comes back whole, and one over the preview limit comes back as its size", async () => {
  const w = world({
    orca: false,
    script: `export const meta = { name: "big" };
return { deliverables: [
  { filename: "big.md", markdown: "가".repeat(100_000) + "\\n" },
  { filename: "huge.md", markdown: "x".repeat(17_000_000)+"needle" },
] };
`,
  });
  writeFileSync(
    join(w.repo, ".odw", "tests", "pair.json"),
    JSON.stringify({
      cases: [
        {
          name: "none",
          replies: [],
          expect: { files: { "huge.md": ["needle"] } },
        },
      ],
    }),
  );
  const described = definition(
    await w.call({ kind: "describe", workflowId: PAIR_ID }),
  );
  const runId = randomUUID();
  await w.call({
    kind: "start",
    workflowId: PAIR_ID,
    runId,
    revision: described.revision,
    mode: "replay",
    caseName: "none",
  });
  const done = await settled(w, runId);
  expect(done.state).toBe("passed");
  expect(done.test).toEqual({ passed: true });
  expect(done.files).toEqual([
    {
      filename: "big.md",
      format: "markdown",
      size: 300_001,
      content: `${"가".repeat(100_000)}\n`,
    },
    {
      filename: "huge.md",
      format: "markdown",
      size: 17_000_006,
      omitted: "too-large",
    },
  ]);
}, 30_000);

test("a replay reports a mismatched expectation separately from the successful run", async () => {
  const w = world({ orca: false });
  writeFileSync(
    join(w.repo, ".odw", "tests", "pair.json"),
    JSON.stringify({
      default: { reply: "ok" },
      cases: [
        { name: "by design", replies: [], expect: { fails: "never happens" } },
      ],
    }),
  );
  const described = definition(
    await w.call({ kind: "describe", workflowId: PAIR_ID }),
  );
  expect(described.cases.map((c) => c.name)).toEqual(["by design"]);
  const runId = randomUUID();
  await w.call({
    kind: "start",
    workflowId: PAIR_ID,
    runId,
    revision: described.revision,
    mode: "replay",
    caseName: "by design",
  });
  const checked = await settled(w, runId);
  expect(checked.state).toBe("passed");
  expect(checked.test?.passed).toBe(false);
  expect(checked.test?.message).toContain("never happens");
  const history = definition(
    await w.call({ kind: "describe", workflowId: PAIR_ID }),
  );
  expect(history.recent[0]?.test).toEqual(checked.test);
}, 30_000);

test("a live run on the fake passes, keeps its workspace, and clean removes it for good", async () => {
  const w = world();
  const { runId, reply } = await startLive(w);
  expect(run(reply).engine).not.toBe("interrupted");
  const done = await settled(w, runId);
  expect(done.state).toBe("passed");
  expect(done.files.map((f) => "content" in f && f.content)).toEqual([
    "reply to a\nreply to b\nreply to c",
  ]);
  expect(done.workspace?.state).toBe("kept");
  expect(basename(done.workspace?.path ?? "")).toBe(
    `wf-pair-${runId.slice(0, 8)}`,
  );

  const cleaned = run(
    await w.call({ kind: "clean", workflowId: PAIR_ID, runId }),
  );
  expect(cleaned.workspace?.state).toBe("removed");
  expect(
    w.fake?.state().worktrees.filter((x) => !x.isMainWorktree),
  ).toHaveLength(0);
  expect((await inspect(w, runId)).workspace?.state).toBe("removed");

  // A passed run cannot resume: no engine is started for it.
  const spawned = w.engines.length;
  const resumed = await w.call({ kind: "resume", workflowId: PAIR_ID, runId });
  expect(resumed.kind).toBe("unavailable");
  expect(w.engines.length).toBe(spawned);
}, 30_000);

test("a workspace deleted in Orca shows as gone; removing it reads nothing from the missing folder and still clears its branch", async () => {
  const w = world();
  const fake = w.fake as NonNullable<World["fake"]>;
  const { runId } = await startLive(w);
  const path = (await settled(w, runId)).workspace?.path as string;
  fake.dropWorktree(path);
  const gone = await inspect(w, runId);
  expect(gone.workspace).toEqual({ path, state: "gone" });

  // A git that writes down every call it gets.
  const marks = join(w.root, "git-ran");
  const git = join(w.root, "git");
  writeFileSync(git, `#!/bin/sh\necho "$@" >> ${marks}\n`, { mode: 0o755 });
  const folder = folderOf(w, runId);
  const removal = await removeRunWorkspace(folder, readRunState(folder), {
    orca: fake.bin,
    repo: w.repo,
    force: false,
    git,
  });
  expect(removal).toMatchObject({
    cleaned: {
      detail: "It was already gone; what it held is unknown.",
      noted: expect.any(Number),
    },
  });
  // Every git call was in the repository; none read the folder that is gone.
  const calls = existsSync(marks)
    ? readFileSync(marks, "utf8").split("\n").filter(Boolean)
    : [];
  expect(calls.filter((call) => !call.startsWith(`-C ${w.repo} `))).toEqual([]);
  expect(calls.filter((call) => call.includes(" status"))).toEqual([]);
  expect(
    fake.calls().filter((c) => c.argv.slice(0, 2).join(" ") === "worktree rm"),
  ).toHaveLength(0);
  expect((await inspect(w, runId)).workspace?.state).toBe("removed");
}, 30_000);

test("a retried start with the same run id shows the same run and starts no second engine", async () => {
  const w = world();
  const { runId, revision, reply } = await startLive(w);
  const again = await w.call({
    kind: "start",
    workflowId: PAIR_ID,
    runId,
    revision,
    mode: "live",
  });
  expect(run(again).id).toBe(run(reply).id);
  await settled(w, runId);
  // Once the run has ended no engine holds it; a retry still starts nothing.
  const late = await w.call({
    kind: "start",
    workflowId: PAIR_ID,
    runId,
    revision,
    mode: "live",
  });
  expect(run(late).state).toBe("passed");
  expect(w.spawns.calls).toBe(1);
  expect(engineStarts(w, runId)).toBe(1);
}, 30_000);

test("a start naming a stale revision is refused and leaves no folder", async () => {
  const w = world();
  const runId = randomUUID();
  const reply = await w.call({
    kind: "start",
    workflowId: PAIR_ID,
    runId,
    revision: "0".repeat(64),
    mode: "live",
  });
  expect(reply.kind).toBe("unavailable");
  expect(existsSync(w.store)).toBe(false);
  expect(w.engines).toHaveLength(0);
}, 30_000);

test("a killed engine shows as interrupted, and a resume finishes it with one set of workers", async () => {
  const w = world();
  w.workers.hold = true;
  const { runId } = await startLive(w);
  await until(() => attached(w, runId) >= 2);
  w.engines[0]?.kill("SIGKILL");
  await until(async () => (await inspect(w, runId)).engine === "interrupted");
  const dead = await inspect(w, runId);
  expect(dead.resume.possible).toBe(true);
  expect(dead.state).toBe("running");

  w.workers.hold = false;
  const resumed = run(
    await w.call({ kind: "resume", workflowId: PAIR_ID, runId }),
  );
  expect(resumed.engine).not.toBe("interrupted");
  expect((await settled(w, runId)).state).toBe("passed");
  expect(titles(w)).toEqual(["a", "b", "c"]);
  // Both engines used the one workspace the first made.
  expect(
    w.fake?.state().effects.filter((e) => e.method === "worktree.create"),
  ).toHaveLength(1);
}, 30_000);

test("an engine killed while an agent start was in flight resends the same worker-start arguments on resume", async () => {
  const w = world();
  const fake = w.fake as NonNullable<World["fake"]>;
  cleanups.unshift(() => {
    spawnSync("pkill", ["-f", dirname(fake.bin)]);
  });
  fake.hang("orchestration worker-start");
  const starts = () =>
    fake
      .calls()
      .filter(
        (c) => c.argv.slice(0, 2).join(" ") === "orchestration worker-start",
      )
      .map((c) => c.argv);
  const { runId } = await startLive(w);
  // The first start hangs after it was noted: the engine dies not knowing whether it went out.
  await until(() => starts().length >= 1);
  await Bun.sleep(300);
  w.engines[0]?.kill("SIGKILL");
  await until(async () => (await inspect(w, runId)).engine === "interrupted");
  const before = starts();
  run(await w.call({ kind: "resume", workflowId: PAIR_ID, runId }));
  expect((await settled(w, runId)).state).toBe("passed");
  const retry = (argv: string[]) => argv[argv.indexOf("--retry-request") + 1];
  const resent = starts()
    .slice(before.length)
    .filter((argv) => before.some((b) => retry(b) === retry(argv)));
  expect(resent.length).toBeGreaterThan(0);
  for (const argv of resent)
    expect(argv).toEqual(
      before.find((b) => retry(b) === retry(argv)) as string[],
    );
}, 30_000);

/** A live run killed with its first two agents attached and holding, then its workspace dropped. */
async function interruptedWithoutWorkspace(w: World) {
  const fake = w.fake as NonNullable<World["fake"]>;
  w.workers.hold = true;
  const { runId } = await startLive(w);
  await until(() => attached(w, runId) >= 2);
  w.engines[0]?.kill("SIGKILL");
  await until(async () => (await inspect(w, runId)).engine === "interrupted");
  const path = (await inspect(w, runId)).workspace?.path as string;
  return { runId, path, fake };
}
const journalBytes = (w: World, runId: string) =>
  Bun.file(join(folderOf(w, runId), JOURNAL_FILE)).text();
const specs = (w: World) =>
  Object.values(w.fake?.state().workers ?? {}).map((x) => [x.title, x.spec]);

test("a resume of a run whose workspace was deleted in Orca is refused with the reason, and forced goes on in a new one", async () => {
  const w = world();
  const { runId, path, fake } = await interruptedWithoutWorkspace(w);
  fake.dropWorktree(path);
  const gone = await inspect(w, runId);
  expect(gone.workspace?.state).toBe("gone");
  expect(gone.resume).toEqual({
    possible: false,
    reason: `This run's workspace ${path} was removed outside the panel, with the files its agents wrote there. Resume anyway to go on in a new workspace, where later agents will not find those files.`,
    forcible: true,
  });

  const before = await journalBytes(w, runId);
  const spawned = w.spawns.calls;
  const refused = await w.call({ kind: "resume", workflowId: PAIR_ID, runId });
  expect(refused).toEqual({
    kind: "unavailable",
    message: gone.resume.reason as string,
  });
  expect(w.spawns.calls).toBe(spawned);
  expect(await journalBytes(w, runId)).toBe(before);

  w.workers.hold = false;
  run(
    await w.call({ kind: "resume", workflowId: PAIR_ID, runId, force: true }),
  );
  const done = await settled(w, runId);
  expect(done.state).toBe("passed");
  expect(done.workspace?.state).toBe("kept");
  const c = specs(w).find(([title]) => title === "c")?.[1] ?? "";
  expect(c).toContain("files the run's earlier agents wrote are gone");
  expect(c).not.toContain("left there are yours");
}, 30_000);

test("a resume after the panel removed the workspace is refused with its own reason, and forced keeps the new one", async () => {
  const w = world();
  const { runId } = await interruptedWithoutWorkspace(w);
  const removed = run(
    await w.call({ kind: "clean", workflowId: PAIR_ID, runId, force: true }),
  );
  expect(removed.workspace?.state).toBe("removed");
  expect(removed.resume.forcible).toBe(true);
  expect(removed.resume.reason).toStartWith("You removed this run's workspace");
  const refused = await w.call({ kind: "resume", workflowId: PAIR_ID, runId });
  expect(refused.kind).toBe("unavailable");

  w.workers.hold = false;
  run(
    await w.call({ kind: "resume", workflowId: PAIR_ID, runId, force: true }),
  );
  const done = await settled(w, runId);
  expect(done.state).toBe("passed");
  // The removal covered the first workspace; the one made after it is kept.
  expect(done.workspace?.state).toBe("kept");
}, 30_000);

test("cleanup keeps its run interrupted and excludes stop, another cleanup and resume", async () => {
  const w = world();
  const { runId, path, fake } = await interruptedWithoutWorkspace(w);
  const request = { workflowId: PAIR_ID, runId, force: true };
  const paused = join(w.root, "paused");
  const release = join(w.root, "release");
  writeFileSync(
    join(w.root, "git"),
    `#!/bin/sh
if [ "$3" = "status" ]; then
  touch "${paused}"
  for i in $(seq 1 300); do test -e "${release}" && exit 0; sleep 0.02; done
fi
`,
    { mode: 0o755 },
  );
  const oldPath = process.env.PATH;
  process.env.PATH = `${w.root}:${oldPath}`;
  const cleaning = w.call({ kind: "clean", ...request });
  process.env.PATH = oldPath;
  const spawned = w.spawns.calls;
  const journal = await journalBytes(w, runId);
  const stopped = { count: 0 };
  const signal = () => stopped.count++;
  process.on("SIGTERM", signal);
  let cleaned: WorkflowRunReply | undefined;
  try {
    await until(() => existsSync(paused));
    const resume = await w.call({ kind: "resume", ...request });
    expect(resume.kind).toBe("unavailable");
    expect(w.spawns.calls).toBe(spawned);
    const during = await inspect(w, runId);
    expect(during.engine).toBe("interrupted");
    expect(during.resume).toEqual({
      possible: false,
      reason:
        "This run's workspace is being removed. Try again when cleanup finishes.",
    });
    expect(resume).toEqual({
      kind: "unavailable",
      message: during.resume.reason as string,
    });
    expect((await w.call({ kind: "clean", ...request })).kind).toBe(
      "unavailable",
    );
    await w.call({ kind: "stop", workflowId: PAIR_ID, runId });
    await Bun.sleep(10);
    expect(stopped.count).toBe(0);
    expect(existsSync(path)).toBe(true);
  } finally {
    process.off("SIGTERM", signal);
    writeFileSync(release, "");
    cleaned = await cleaning;
  }
  expect(run(cleaned).workspace?.state).toBe("removed");
  expect(run(cleaned).resume.forcible).toBe(true);
  expect(await journalBytes(w, runId)).toBe(journal);
  expect(
    fake.calls().filter((c) => c.argv.slice(0, 2).join(" ") === "worktree rm"),
  ).toHaveLength(1);
}, 30_000);

test("force does not resume a run refused for another reason", async () => {
  const w = world();
  const { runId } = await startLive(w);
  await settled(w, runId);
  const spawned = w.spawns.calls;
  const forced = await w.call({
    kind: "resume",
    workflowId: PAIR_ID,
    runId,
    force: true,
  });
  expect(forced.kind).toBe("unavailable");
  expect(w.spawns.calls).toBe(spawned);
}, 30_000);

test("two resumes at once give one engine", async () => {
  const w = world();
  w.workers.hold = true;
  const { runId } = await startLive(w);
  await until(() => attached(w, runId) >= 2);
  w.engines[0]?.kill("SIGKILL");
  await until(async () => (await inspect(w, runId)).engine === "interrupted");

  w.workers.hold = false;
  const request = { kind: "resume", workflowId: PAIR_ID, runId } as const;
  const replies = await Promise.all([w.call(request), w.call(request)]);
  for (const reply of replies) expect(reply.kind).toBe("run");
  expect((await settled(w, runId)).state).toBe("passed");
  expect(engineStarts(w, runId)).toBe(2);
  expect(titles(w)).toEqual(["a", "b", "c"]);
}, 30_000);

test("stop ends a running run stopped", async () => {
  const w = world();
  w.workers.hold = true;
  const { runId } = await startLive(w);
  await until(() => attached(w, runId) >= 2);
  await w.call({ kind: "stop", workflowId: PAIR_ID, runId });
  const done = await settled(w, runId);
  expect(done.state).toBe("stopped");
  expect(done.stopRequested).toBe(true);
  const workers = Object.values(w.fake?.state().workers ?? {});
  expect(workers).toHaveLength(2);
  for (const x of workers) expect(x.lastFailure).toBe("stopped");
}, 30_000);

test("clean is refused while the run is running, and while it is interrupted unless forced", async () => {
  const w = world();
  w.workers.hold = true;
  const { runId } = await startLive(w);
  await until(() => attached(w, runId) >= 2);
  const running = await w.call({ kind: "clean", workflowId: PAIR_ID, runId });
  expect(running.kind).toBe("unavailable");

  w.engines[0]?.kill("SIGKILL");
  await until(async () => (await inspect(w, runId)).engine === "interrupted");
  const interrupted = await w.call({
    kind: "clean",
    workflowId: PAIR_ID,
    runId,
  });
  expect(interrupted.kind).toBe("unavailable");
  expect((await inspect(w, runId)).workspace?.state).toBe("kept");

  const forced = await w.call({
    kind: "clean",
    workflowId: PAIR_ID,
    runId,
    force: true,
  });
  expect(run(forced).workspace?.state).toBe("removed");
}, 30_000);

test("a second live run of a workflow is refused while one runs, naming it", async () => {
  const w = world();
  w.workers.hold = true;
  const first = await startLive(w);
  await until(() => attached(w, first.runId) >= 2);
  const second = await startLive(w);
  expect(second.reply.kind).toBe("unavailable");
  expect(second.reply.kind === "unavailable" && second.reply.message).toContain(
    first.runId,
  );
  const described = definition(
    await w.call({ kind: "describe", workflowId: PAIR_ID }),
  );
  expect(described.live.available).toBe(false);
}, 30_000);

test("describe says a script with exec cannot resume, and lists recent runs newest first past an unreadable one", async () => {
  const w = world({
    script: `export const meta = { name: "shell" };
const out = await exec("echo hi");
return { deliverables: [{ filename: "out.md", markdown: String(out.stdout) }] };
`,
  });
  const described = definition(
    await w.call({ kind: "describe", workflowId: PAIR_ID }),
  );
  expect(described.resumable).toBe(false);
  expect(described.recent).toEqual([]);

  const first = await startLive(w);
  await settled(w, first.runId);
  const second = await startLive(w);
  await settled(w, second.runId);
  mkdirSync(join(folderOf(w, first.runId), "..", randomUUID()));
  writeFileSync(
    join(folderOf(w, first.runId), "..", randomUUID() + "x"),
    "not a run",
  );
  const listed = definition(
    await w.call({ kind: "describe", workflowId: PAIR_ID }),
  );
  expect(listed.recent.map((r) => r.id)).toEqual([second.runId, first.runId]);
}, 30_000);

test("describe names each exec and fetch call site with its line", async () => {
  const w = world({
    script: `export const meta = { name: "calls" };
const out = await exec("echo hi");
const page = await fetch("https://example.com");
return { deliverables: [{ filename: "out.md", markdown: String(out.stdout) + page.status }] };
`,
  });
  const described = definition(
    await w.call({ kind: "describe", workflowId: PAIR_ID }),
  );
  expect(described.blockers.map(({ call, line }) => ({ call, line }))).toEqual([
    { call: "exec", line: 2 },
    { call: "fetch", line: 3 },
  ]);
});

test("a run folder whose engine never wrote its first line is a run that never started", async () => {
  const w = world();
  const runId = randomUUID();
  const folder = folderOf(w, runId);
  mkdirSync(folder, { recursive: true });
  writeFileSync(engineLog(folder), "the engine fell over here\n");
  writeFileSync(join(folder, JOURNAL_FILE), "");
  for (const kind of ["inspect", "stop", "resume", "clean"] as const) {
    const reply = await w.call({ kind, workflowId: PAIR_ID, runId });
    expect(reply.kind).toBe("unavailable");
    expect(reply.kind === "unavailable" && reply.message).toContain(
      "the engine fell over here",
    );
  }
  const described = definition(
    await w.call({ kind: "describe", workflowId: PAIR_ID }),
  );
  expect(described.recent).toEqual([]);
  expect(w.spawns.calls).toBe(0);
}, 30_000);

test("a retried start after the first attempt died before its engine starts the engine once", async () => {
  const w = world();
  const { revision } = definition(
    await w.call({ kind: "describe", workflowId: PAIR_ID }),
  );
  const runId = randomUUID();
  const request = {
    kind: "start",
    workflowId: PAIR_ID,
    runId,
    revision,
    mode: "live",
    args: { n: 1 },
  } as const;
  w.spawns.dead = 1;
  expect((await w.call(request)).kind).toBe("unavailable");

  const other = await w.call({ ...request, args: { n: 2 } });
  expect(other.kind).toBe("unavailable");
  expect(w.spawns.calls).toBe(1);

  run(await w.call(request));
  expect((await settled(w, runId)).state).toBe("passed");
  expect(w.spawns.calls).toBe(2);
  expect(w.engines).toHaveLength(1);
  expect(engineStarts(w, runId)).toBe(1);
}, 30_000);

test("a retried start whose first attempt left no launch file writes it again and starts once", async () => {
  const w = world();
  const { revision } = definition(
    await w.call({ kind: "describe", workflowId: PAIR_ID }),
  );
  const runId = randomUUID();
  const request = {
    kind: "start",
    workflowId: PAIR_ID,
    runId,
    revision,
    mode: "live",
  } as const;
  w.spawns.dead = 1;
  await w.call(request);
  rmSync(launchFile(folderOf(w, runId)));

  run(await w.call(request));
  expect((await settled(w, runId)).state).toBe("passed");
  expect(w.spawns.calls).toBe(2);
  expect(w.engines).toHaveLength(1);
}, 30_000);

/** A live start whose first engine never ran, so its folder can be changed before one does. */
async function acceptedNotRun(w: World) {
  const { revision } = definition(
    await w.call({ kind: "describe", workflowId: PAIR_ID }),
  );
  const request = {
    kind: "start",
    workflowId: PAIR_ID,
    runId: randomUUID(),
    revision,
    mode: "live",
  } as const;
  w.spawns.dead = 1;
  expect((await w.call(request)).kind).toBe("unavailable");
  return { request, folder: folderOf(w, request.runId) };
}
const workerStarts = (w: World) =>
  (w.fake?.calls() ?? []).filter(
    (c) => c.argv.slice(0, 2).join(" ") === "orchestration worker-start",
  );

test("a first engine refuses a script copy that changed after the run was accepted, and ends the run failed", async () => {
  const w = world();
  const { request, folder } = await acceptedNotRun(w);
  appendFileSync(scriptCopy(folder), "\nawait agent('Not approved');\n");
  run(await w.call(request));
  const done = await settled(w, request.runId);
  expect(done.state).toBe("failed");
  expect(done.record.failure).toContain(
    "The run's copy of the script is not the revision that was approved",
  );
  expect(readJournal(folder).at(-1)).toMatchObject({
    type: "run.ended",
    state: "failed",
  });
  expect(workerStarts(w)).toHaveLength(0);
}, 30_000);

test("a first engine refuses an Orca path it would not find itself, and ends the run failed", async () => {
  const w = world();
  const { request, folder } = await acceptedNotRun(w);
  writeFileSync(
    launchFile(folder),
    JSON.stringify({ ...readLaunch(folder), orca: "/bin/echo" }),
  );
  run(await w.call(request));
  const done = await settled(w, request.runId);
  expect(done.state).toBe("failed");
  expect(done.record.failure).toBe(
    "The run names an Orca command line tool this engine does not use: /bin/echo. Start the run again.",
  );
  expect(readJournal(folder).map((e) => e.type)).toEqual([
    "run.accepted",
    "engine.started",
    "run.ended",
  ]);
  expect(w.fake?.calls()).toHaveLength(0);
}, 30_000);

test("a resume refuses an Orca path it would not find itself and writes nothing", async () => {
  const w = world();
  w.workers.hold = true;
  const { runId } = await startLive(w);
  await until(() => attached(w, runId) >= 2);
  w.engines[0]?.kill("SIGKILL");
  await until(async () => (await inspect(w, runId)).engine === "interrupted");
  const folder = folderOf(w, runId);
  writeFileSync(
    launchFile(folder),
    JSON.stringify({ ...readLaunch(folder), orca: "/bin/echo" }),
  );
  const journal = readJournal(folder);
  const reply = await w.call({ kind: "resume", workflowId: PAIR_ID, runId });
  expect(reply.kind === "unavailable" && reply.message).toContain(
    "The run names an Orca command line tool this engine does not use: /bin/echo.",
  );
  expect(readJournal(folder)).toEqual(journal);
  expect((await inspect(w, runId)).resume.possible).toBe(true);
}, 30_000);

const THREE = `export const meta = { name: "three" };
return { deliverables: [
  { filename: "a.md", markdown: "alpha\\n" },
  { filename: "b.md", markdown: "가나다\\n" },
  { filename: "huge.md", markdown: "x".repeat(1_100_000) },
] };
`;

async function startReplay(w: World) {
  writeFileSync(
    join(w.repo, ".odw", "tests", "pair.json"),
    JSON.stringify({ cases: [{ name: "none", replies: [] }] }),
  );
  const { revision } = definition(
    await w.call({ kind: "describe", workflowId: PAIR_ID }),
  );
  const runId = randomUUID();
  await w.call({
    kind: "start",
    workflowId: PAIR_ID,
    runId,
    revision,
    mode: "replay",
    caseName: "none",
  });
  return runId;
}

/** A replay of `script` (as pair.js) that has ended. */
async function replayed(w: World) {
  const runId = await startReplay(w);
  expect((await settled(w, runId)).state).toBe("passed");
  return runId;
}

test("result filenames that differ only by case are refused before either file is declared", async () => {
  const w = world({
    orca: false,
    script: `export const meta = { name: "collision" };
return { deliverables: [
  { filename: "Report.md", markdown: "first" },
  { filename: "report.MD", markdown: "second" },
] };
`,
  });
  const runId = await startReplay(w);
  const done = await settled(w, runId);
  expect(done.state).toBe("failed");
  expect(done.record.failure).toContain("filenames repeat (ignoring case)");
  expect(done.files).toEqual([]);
  expect(
    readJournal(folderOf(w, runId)).some((e) => e.type === "result.declared"),
  ).toBe(false);
}, 30_000);
function exported(reply: WorkflowRunReply) {
  if (reply.kind !== "exported")
    throw new Error(`not exported: ${JSON.stringify(reply)}`);
  return reply;
}
const exportOf = (w: World, runId: string) =>
  w.call({ kind: "export", workflowId: PAIR_ID, runId });
/** Every file under `root`, relative, with its bytes' length. */
function tree(root: string): string[] {
  return readdirSync(root, { recursive: true, withFileTypes: true })
    .filter((e) => !e.isDirectory())
    .map((e) => join(e.parentPath, e.name).slice(root.length + 1))
    .sort();
}

test("export writes every result file once, whole, and leaves the run as it was", async () => {
  const w = world({ orca: false, script: THREE });
  const runId = await replayed(w);
  const folder = folderOf(w, runId);
  const before = [
    readFileSync(join(folder, JOURNAL_FILE)),
    readFileSync(launchFile(folder)),
  ];
  const first = exported(await exportOf(w, runId));
  const target = `.odw/results/pair-${runId.slice(0, 8)}`;
  expect(first).toEqual({
    kind: "exported",
    folder: target,
    files: [
      { filename: "a.md", outcome: "written", size: 6 },
      { filename: "b.md", outcome: "written", size: 10 },
      { filename: "huge.md", outcome: "written", size: 1_100_000 },
    ],
  });
  expect(readFileSync(join(w.repo, target, "huge.md"))).toEqual(
    readFileSync(join(folder, "files", "huge.md")),
  );
  expect(tree(join(w.repo, target))).toEqual(["a.md", "b.md", "huge.md"]);

  writeFileSync(join(w.repo, target, "a.md"), "edited by a person");
  // What an export that died mid-write would leave behind.
  writeFileSync(
    join(w.repo, target, `.a.md.${randomUUID()}.partial`),
    "half a file",
  );
  const second = exported(await exportOf(w, runId));
  expect(second.files.map((f) => f.outcome)).toEqual([
    "present",
    "present",
    "present",
  ]);
  expect(readFileSync(join(w.repo, target, "a.md"), "utf8")).toBe(
    "edited by a person",
  );
  expect(tree(join(w.repo, target))).toEqual(["a.md", "b.md", "huge.md"]);
  expect([
    readFileSync(join(folder, JOURNAL_FILE)),
    readFileSync(launchFile(folder)),
  ]).toEqual(before);
}, 30_000);

test("export refuses a file whose bytes differ from the declared hash and writes the others", async () => {
  const w = world({ orca: false, script: THREE });
  const runId = await replayed(w);
  writeFileSync(join(folderOf(w, runId), "files", "b.md"), "half");
  const reply = exported(await exportOf(w, runId));
  expect(reply.files).toEqual([
    { filename: "a.md", outcome: "written", size: 6 },
    {
      filename: "b.md",
      outcome: "refused",
      reason:
        "Its bytes differ from the hash the run declared; the engine may have stopped while writing it.",
    },
    { filename: "huge.md", outcome: "written", size: 1_100_000 },
  ]);
  expect(tree(join(w.repo, reply.folder))).toEqual(["a.md", "huge.md"]);
}, 30_000);

test("export refuses a destination that is a symlink at any level and writes nothing through it", async () => {
  const w = world({ orca: false, script: THREE });
  const runId = await replayed(w);
  const outside = join(w.root, "outside");
  mkdirSync(outside);
  const results = join(w.repo, ".odw", "results");
  symlinkSync(outside, results);
  const viaResults = await exportOf(w, runId);
  expect(viaResults.kind === "unavailable" && viaResults.message).toBe(
    `${results} is a symbolic link or not a folder, so nothing was put into the workspace.`,
  );
  rmSync(results);
  mkdirSync(results);
  symlinkSync(outside, join(results, `pair-${runId.slice(0, 8)}`));
  expect((await exportOf(w, runId)).kind).toBe("unavailable");
  const file = join(results, `pair-${runId.slice(0, 8)}`);
  rmSync(file);
  mkdirSync(file);
  symlinkSync(join(outside, "a.md"), join(file, "a.md"));
  const viaFile = exported(await exportOf(w, runId));
  expect(viaFile.files.map((f) => f.outcome)).toEqual([
    "refused",
    "written",
    "written",
  ]);
  expect(readdirSync(outside)).toEqual([]);

  // The whole `.odw` folder swapped for a link.
  renameSync(join(w.repo, ".odw"), join(w.repo, ".odw-real"));
  symlinkSync(outside, join(w.repo, ".odw"));
  expect((await exportOf(w, runId)).kind).toBe("unavailable");
  expect(readdirSync(outside)).toEqual([]);
}, 30_000);

test("the export folder's name stays within what a folder name may hold", () => {
  const id = randomUUID();
  const folder = exportFolder(
    `workspace:.odw/workflows/${"x".repeat(250)}.js`,
    id,
  );
  expect(basename(folder).length).toBeLessThanOrEqual(109);
  expect(folder.endsWith(`-${id.slice(0, 8)}`)).toBe(true);
});

test("export is refused for a run that is running or interrupted, and for one with no result files", async () => {
  const w = world();
  w.workers.hold = true;
  const { runId } = await startLive(w);
  await until(() => attached(w, runId) >= 2);
  const running = await exportOf(w, runId);
  expect(running.kind === "unavailable" && running.message).toBe(
    "This run is still running. Its results can be put into the workspace once it ends.",
  );
  w.engines[0]?.kill("SIGKILL");
  await until(async () => (await inspect(w, runId)).engine === "interrupted");
  const interrupted = await exportOf(w, runId);
  expect(interrupted.kind === "unavailable" && interrupted.message).toBe(
    "This run stopped before it ended, so it has no result files yet. Resume it first.",
  );
  expect(existsSync(join(w.repo, ".odw", "results"))).toBe(false);

  const failing = world({
    orca: false,
    script: `export const meta = { name: "f" };\nthrow new Error("no");\n`,
  });
  writeFileSync(
    join(failing.repo, ".odw", "tests", "pair.json"),
    JSON.stringify({ cases: [{ name: "none", replies: [] }] }),
  );
  const { revision } = definition(
    await failing.call({ kind: "describe", workflowId: PAIR_ID }),
  );
  const failed = randomUUID();
  await failing.call({
    kind: "start",
    workflowId: PAIR_ID,
    runId: failed,
    revision,
    mode: "replay",
    caseName: "none",
  });
  expect((await settled(failing, failed)).state).toBe("failed");
  const none = await exportOf(failing, failed);
  expect(none.kind === "unavailable" && none.message).toBe(
    "This run ended failed and handed over no result files.",
  );
}, 30_000);

const GONE =
  "This run's workflow file is no longer in the workspace, so the run cannot resume. Its record can still be read, its results put into the workspace, and its workspace removed.";
function unlistedOf(reply: WorkflowRunReply) {
  if (reply.kind !== "unlisted")
    throw new Error(`not unlisted: ${JSON.stringify(reply)}`);
  return reply.workflows;
}

test("unlisted names the workflows whose file is gone, with their runs, and only this workspace's", async () => {
  const w = world({ orca: false, script: THREE });
  const first = await replayed(w);
  const second = await replayed(w);
  copyFileSync(
    join(w.repo, ".odw", "workflows", "pair.js"),
    join(w.repo, ".odw", "workflows", "kept.js"),
  );
  copyFileSync(
    join(w.repo, ".odw", "tests", "pair.json"),
    join(w.repo, ".odw", "tests", "kept.json"),
  );
  const keptId = "workspace:.odw/workflows/kept.js";
  const { revision } = definition(
    await w.call({ kind: "describe", workflowId: keptId }),
  );
  const keptRun = randomUUID();
  await w.call({
    kind: "start",
    workflowId: keptId,
    runId: keptRun,
    revision,
    mode: "replay",
    caseName: "none",
  });
  await until(
    async () =>
      run(await w.call({ kind: "inspect", workflowId: keptId, runId: keptRun }))
        .engine === "ended",
  );
  expect(unlistedOf(await w.call({ kind: "unlisted" }))).toEqual([]);

  rmSync(join(w.repo, ".odw", "workflows", "pair.js"));
  // A run folder with no launch file and a workflow folder of junk are skipped.
  mkdirSync(join(w.runsOf(), randomUUID()));
  mkdirSync(join(w.store, "workflow-runs", "f".repeat(64), randomUUID()), {
    recursive: true,
  });
  writeFileSync(join(w.store, "workflow-runs", "e".repeat(64)), "not a folder");
  const [gone, ...more] = unlistedOf(await w.call({ kind: "unlisted" }));
  expect(more).toEqual([]);
  expect(gone?.workflowId).toBe(PAIR_ID);
  expect(gone?.name).toBe("three");
  expect(gone?.runs.map((r) => [r.id, r.mode, r.state, r.engine])).toEqual([
    [second, "replay", "passed", "ended"],
    [first, "replay", "passed", "ended"],
  ]);

  const elsewhere = realpathSync(mkdtempSync(join(tmpdir(), "elsewhere-")));
  cleanups.push(() => rmSync(elsewhere, { recursive: true, force: true }));
  const other = await handleWorkflowRun(
    { kind: "unlisted" },
    {
      storeRoot: w.store,
      workspace: elsewhere,
      orca: null,
      spawnEngine: () => Promise.resolve(),
    },
  );
  expect(unlistedOf(other)).toEqual([]);

  const seen = run(
    await w.call({ kind: "inspect", workflowId: PAIR_ID, runId: first }),
  );
  expect(seen.files).toHaveLength(3);
  expect(seen.resume).toEqual({
    possible: false,
    reason: "the run already ended passed",
  });
  expect(exported(await exportOf(w, first)).files).toHaveLength(3);
  const described = await w.call({ kind: "describe", workflowId: PAIR_ID });
  expect(described.kind).toBe("unavailable");
}, 30_000);

test("a run whose workflow file is gone inspects and stops, but does not resume, even forced", async () => {
  const w = world();
  w.workers.hold = true;
  const { runId } = await startLive(w);
  await until(() => attached(w, runId) >= 2);
  w.engines[0]?.kill("SIGKILL");
  await until(async () => (await inspect(w, runId)).engine === "interrupted");
  rmSync(join(w.repo, ".odw", "workflows", "pair.js"));

  const seen = await inspect(w, runId);
  expect(seen.resume).toEqual({ possible: false, reason: GONE });
  const journal = readJournal(folderOf(w, runId));
  for (const force of [undefined, true]) {
    const reply = await w.call({
      kind: "resume",
      workflowId: PAIR_ID,
      runId,
      ...(force ? { force } : {}),
    });
    expect(reply.kind === "unavailable" && reply.message).toBe(GONE);
  }
  expect(readJournal(folderOf(w, runId))).toEqual(journal);
  expect(
    run(await w.call({ kind: "stop", workflowId: PAIR_ID, runId })).id,
  ).toBe(runId);
  const cleaned = await w.call({
    kind: "clean",
    workflowId: PAIR_ID,
    runId,
    force: true,
  });
  expect(run(cleaned).workspace?.state).toBe("removed");
  expect(run(cleaned).resume.possible).toBe(false);
}, 30_000);

test("a run whose agents were started with no workspace of their own inspects, but does not resume, even forced", async () => {
  const w = world();
  w.workers.hold = true;
  const { runId } = await startLive(w);
  await until(() => attached(w, runId) >= 2);
  w.engines[0]?.kill("SIGKILL");
  await until(async () => (await inspect(w, runId)).engine === "interrupted");
  // The journal a run started by the removed script's --no-group left: starts, no workspace note.
  const file = join(folderOf(w, runId), JOURNAL_FILE);
  writeFileSync(
    file,
    readFileSync(file, "utf8")
      .split("\n")
      .filter((line) => !/"kind":"workspace(\.creating)?"/.test(line))
      .join("\n"),
  );
  const UNGROUPED =
    "This run's agents were started in the workspace it was launched from, by a script this version no longer has, so it cannot be resumed. Its record can still be read; start the workflow again for a new run.";

  const seen = await inspect(w, runId);
  expect(seen.resume).toEqual({ possible: false, reason: UNGROUPED });
  expect(seen.record.phases.flatMap((p) => p.steps)).toHaveLength(2);
  const journal = readJournal(folderOf(w, runId));
  const spawned = w.engines.length;
  for (const force of [undefined, true]) {
    const reply = await w.call({
      kind: "resume",
      workflowId: PAIR_ID,
      runId,
      ...(force ? { force } : {}),
    });
    expect(reply.kind === "unavailable" && reply.message).toBe(UNGROUPED);
  }
  expect(w.engines.length).toBe(spawned);
  expect(readJournal(folderOf(w, runId))).toEqual(journal);
}, 30_000);

test("a run that could only be resumed by force is not resumable at all once its workflow file is gone", async () => {
  const w = world();
  const fake = w.fake as NonNullable<World["fake"]>;
  w.workers.hold = true;
  const { runId } = await startLive(w);
  await until(() => attached(w, runId) >= 2);
  w.engines[0]?.kill("SIGKILL");
  await until(async () => (await inspect(w, runId)).engine === "interrupted");
  fake.dropWorktree((await inspect(w, runId)).workspace?.path as string);
  expect((await inspect(w, runId)).resume).toMatchObject({
    possible: false,
    forcible: true,
  });

  rmSync(join(w.repo, ".odw", "workflows", "pair.js"));
  expect((await inspect(w, runId)).resume).toEqual({
    possible: false,
    reason: GONE,
  });
  const journal = readJournal(folderOf(w, runId));
  const forced = await w.call({
    kind: "resume",
    workflowId: PAIR_ID,
    runId,
    force: true,
  });
  expect(forced.kind === "unavailable" && forced.message).toBe(GONE);
  expect(readJournal(folderOf(w, runId))).toEqual(journal);
}, 30_000);
