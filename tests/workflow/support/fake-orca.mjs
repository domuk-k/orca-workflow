// Stands in for the `orca` CLI. Reply shapes and rules follow docs/orca-cli/s3.md (Orca 1.4.271)
// unless a line says "Assumed, not observed". Notes cited as (s1.md item 1) are in docs/orca-cli/; names such as
// s12/create.json are raw captures that those notes summarize and that are not published. The state lives in a file, so a second process sees the same Orca.
import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [stateDir, ...argv] = process.argv.slice(2);
const statePath = join(stateDir, "state.json");
const lockPath = join(stateDir, "lock");
appendFileSync(join(stateDir, "calls.jsonl"), `${JSON.stringify({ argv, env: process.env })}\n`);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
// The runner kills a call in flight when it closes. Without a handler the kill lands anywhere, also
// inside `locked`, and leaves the lock behind for every later call. A JS handler runs only between
// synchronous sections, so the lock is always released first.
process.on("SIGTERM", () => process.exit(143));
async function locked(change) {
  for (;;) {
    try {
      mkdirSync(lockPath);
      break;
    } catch {
      await sleep(2);
    }
  }
  try {
    const state = JSON.parse(readFileSync(statePath, "utf8"));
    const out = change(state);
    writeFileSync(statePath, JSON.stringify(state));
    return out;
  } finally {
    rmSync(lockPath, { recursive: true, force: true });
  }
}

const flag = (name) => {
  const at = argv.indexOf(name);
  return at === -1 ? undefined : argv[at + 1];
};
const has = (name) => argv.includes(name);
const hex = () => Math.random().toString(16).slice(2, 14).padEnd(12, "0");
const ok = (result) => {
  console.log(JSON.stringify({ ok: true, result }));
  process.exit(0);
};
const fail = (code, message, data) => {
  console.log(JSON.stringify({ ok: false, error: { code, message, ...(data ? { data } : {}) } }));
  console.error(`error: ${code}: ${message}`);
  process.exit(1);
};
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const command = `${argv[0]} ${argv[1]}`;
const retry = flag("--retry-request");

const initial = JSON.parse(readFileSync(statePath, "utf8"));
// s14-orca-restart/down: every call while the app is down.
if (Date.now() < initial.downUntil)
  fail(
    "runtime_unavailable",
    "Could not read Orca runtime metadata at /fake/orca-runtime.json. Start the Orca app first.",
  );
// A test can make the CLI print nothing for the next calls of one command, after doing the work.
const silent = initial.silence?.[command] > 0;
// Test switches, each for the next call(s) of one command: hang until killed, refuse with a code,
// or do the work and print a reply that is no receipt.
const take = (key) =>
  initial[key]?.[command] > 0 &&
  locked((s) => {
    s[key][command] -= 1;
    return true;
  });
if (await take("hang")) await sleep(1e9);
if (initial.refuse?.[command]?.count > 0) {
  const { code } = initial.refuse[command];
  await locked((s) => {
    s.refuse[command].count -= 1;
  });
  fail(code, `refused by the test with ${code}`);
}
const garbled = initial.garble?.[command] > 0;

if (retry !== undefined && !uuid.test(retry))
  fail(
    "invalid_argument",
    "--retry-request must be the UUID Orca reported for the original request; pass it exactly as printed, or omit the flag to start a new request.",
  );

// g1-runcreate-unknown-from.json, g1-check-unknown-terminal.json: an unknown handle. A closed one is
// accepted as a sender (s1.md item 1).
const unknownPane = (s, handle, suffix = "") =>
  handle in s.terminals
    ? undefined
    : ["stable_pane_required", `The coordinator terminal has no stable pane identity.${suffix}`];
const live = " Run this command inside a live Orca terminal.";

/**
 * Runs a mutation once per --retry-request. The same id with the same input replays the recorded
 * reply; with any other input, `--from` and `--terminal` included, it is a request_mismatch
 * (g4-g3.md G4.3, s3.md A4).
 */
async function mutation(method, fingerprint, act) {
  const out = await locked((s) => {
    if (retry && s.requests[retry]) {
      const seen = s.requests[retry];
      return seen.fingerprint === fingerprint ? { reply: seen.reply, replayed: true } : { mismatch: true };
    }
    const done = act(s);
    if (done.error) return done;
    if (retry) s.requests[retry] = { method, fingerprint, reply: done.reply, receipt: done.receipt };
    s.effects.push({ method, retry, reply: done.reply });
    if (silent) s.silence[command] -= 1;
    if (garbled) s.garble[command] -= 1;
    return done;
  });
  if (out.mismatch)
    fail("request_mismatch", `Mutation request ${retry} was already used with different input.`, {
      orchestrationRequestId: retry,
      originalCommand: ["orca", ...argv],
    });
  if (out.error) fail(...out.error);
  if (silent && !out.replayed) process.exit(1);
  if (garbled && !out.replayed) ok({ unexpected: "a reply the runner cannot read" });
  ok(out.reply);
}
// Orca fingerprints the flags and the spec text, not the spec path (s1.md item 11).
const fingerprintOf = (extra = []) =>
  JSON.stringify([argv.filter((a) => a !== retry && a !== flag("--spec-file")), ...extra]);

/**
 * g8-g9-g10.md G8.1: a `--worktree path:` that is no registered workspace root. Workspaces are the
 * repos the test registered and the children `worktree create` made. The message is assumed, not observed.
 */
const unknownWorktree = (s, selector = "") => {
  const path = selector.startsWith("path:") ? selector.slice("path:".length) : undefined;
  if (path !== undefined && s.worktrees.some((w) => w.path === path)) return undefined;
  return ["selector_not_found", `No workspace matches ${selector}.`];
};

if (command === "terminal create") {
  const handle = `term_${crypto.randomUUID()}`;
  const refused = await locked((s) => {
    const refused = unknownWorktree(s, flag("--worktree"));
    if (!refused) {
      s.terminals[handle] = "alive";
      (s.terminalIn ??= {})[handle] = flag("--worktree").slice("path:".length);
    }
    return refused;
  });
  if (refused) fail(...refused);
  ok({ terminal: { handle, title: flag("--title"), surface: "visible" } });
}

if (command === "terminal close") {
  const handle = flag("--terminal");
  const known = await locked((s) => {
    if (!(handle in s.terminals)) return false;
    s.terminals[handle] = "closed";
    // Closing a coordinator unbinds its Runs (s1.md item 13).
    for (const run of Object.values(s.runs)) if (run.boundTo === handle) run.boundTo = null;
    return true;
  });
  // g1-terminal-close-unknown.json
  if (!known) fail("terminal_handle_stale", "terminal_handle_stale");
  ok({ close: { handle, ptyKilled: true } });
}

// s12/wt-before.json: the repo's own workspace and its children.
if (command === "worktree list") {
  const repo = flag("--repo")?.slice("path:".length);
  // A list taken before a change, as a list that raced one would be.
  const rows = await locked((s) => {
    const seen = s.staleList ?? s.worktrees;
    s.staleList = undefined;
    return seen.filter((w) => w.repo === repo);
  });
  if (rows.length === 0) fail(...unknownWorktree({ worktrees: [] }, flag("--repo")));
  ok({ worktrees: rows.map(({ repo: _, ...w }) => w) });
}

// s12/create.json: a child workspace on a new branch, in a folder Orca picks (here under the fake's
// own folder, never the real ~/orca).
if (command === "worktree create") {
  const repo = flag("--repo")?.slice("path:".length);
  const name = flag("--name");
  const out = await locked((s) => {
    const parent = s.worktrees.find((w) => w.path === repo && w.isMainWorktree);
    if (!parent || flag("--parent-worktree") !== `path:${repo}`) return { error: unknownWorktree(s, flag("--repo")) };
    // A name already taken gets a suffix, on the path and the branch (s12/guesses/6-create-again.json).
    let suffixed = name;
    for (let n = 2; s.worktrees.some((w) => w.path === join(stateDir, "workspaces", suffixed)); n++)
      suffixed = `${name}-${n}`;
    const path = join(stateDir, "workspaces", suffixed);
    mkdirSync(path, { recursive: true });
    const worktree = {
      id: `fake-repo::${path}`,
      path,
      branch: `refs/heads/fake-user/${suffixed}`,
      isMainWorktree: false,
      displayName: suffixed,
      comment: flag("--comment") ?? "",
      parentWorktreeId: parent.id,
    };
    s.worktrees.push({ ...worktree, repo });
    s.effects.push({ method: "worktree.create", reply: worktree });
    return { worktree };
  });
  if (out.error) fail(...out.error);
  ok({ worktree: out.worktree, warnings: [] });
}

/**
 * A removed workspace takes its terminals with it (s12/guesses/4-read.json), and a closed coordinator
 * leaves its Runs with none (s1.md item 13, s12/guesses/8-peek.json).
 */
function vacate(s, path) {
  const inside = Object.entries(s.terminalIn ?? {}).filter(([, where]) => where === path).map(([handle]) => handle);
  for (const handle of inside) s.terminals[handle] = "closed";
  for (const run of Object.values(s.runs)) if (inside.includes(run.boundTo)) run.boundTo = null;
}

// s12/rm.json. It removes the folder and the workspace and leaves the branch (s12.md).
if (command === "worktree rm") {
  const path = flag("--worktree")?.slice("path:".length);
  // Seen on 1.4.272: a workspace holding untracked files is not removed without --force (s12.md).
  if (!argv.includes("--force") && existsSync(path) && readdirSync(path).length)
    fail("runtime_error", `Failed to delete worktree at ${path}. ?? ${readdirSync(path).join("\n?? ")}`);
  const removed = await locked((s) => {
    const at = s.worktrees.findIndex((w) => w.path === path && !w.isMainWorktree);
    if (at === -1) return false;
    s.worktrees.splice(at, 1);
    rmSync(path, { recursive: true, force: true });
    vacate(s, path);
    return true;
  });
  // Assumed, not observed: a workspace that is already gone answers like an unknown selector (g8-g9-g10.md G8.1).
  if (!removed) fail(...unknownWorktree({ worktrees: [] }, flag("--worktree")));
  ok({ removed: true });
}

// agent-installed.json
if (command === "agent installed") ok({ agents: initial.agents });

if (command === "orchestration run-create")
  await mutation("orchestration.runCreate", fingerprintOf(), (s) => {
    const from = flag("--from");
    const refused = unknownPane(s, from, live);
    if (refused) return { error: refused };
    const runId = `run_${hex()}`;
    s.runs[runId] = { boundTo: from, objective: flag("--objective") };
    // run-create-1.json: the concise reply.
    return { reply: { runId, objective: flag("--objective") } };
  });

if (command === "orchestration run-use") {
  const out = await locked((s) => {
    const from = flag("--from");
    const refused = unknownPane(s, from, live);
    if (refused) return { refused };
    const run = s.runs[flag("--id")];
    run.boundTo = from;
    return run.objective;
  });
  if (out.refused) fail(...out.refused);
  // run-use-T2.json
  ok({ runId: flag("--id"), objective: out });
}

if (command === "orchestration worker-start") {
  const specFile = flag("--spec-file");
  const spec = readFileSync(specFile, "utf8");
  await mutation("orchestration.workerStart", fingerprintOf([spec]), (s) => {
    // g14-start-from-unbound-T2.json: checked after the replay (s1.md item 12), before anything else,
    // the worktree included (s12/guesses 3-start.json, then 3b-start.json once bound).
    if (s.runs[flag("--run")]?.boundTo !== flag("--from"))
      return {
        error: ["consumer_fenced", "worker-start needs the coordinator bound to the Run, or a worker on an active Dispatch in it."],
      };
    const elsewhere = unknownWorktree(s, flag("--worktree"));
    if (elsewhere) return { error: elsewhere };
    // reject-no-agent.json, reject-effort-no-model.json: refused before anything is recorded.
    if (!flag("--agent"))
      return { error: ["agent_unconfigured", "A configured --agent is required when worker-start creates a terminal."] };
    if (flag("--effort") && !flag("--model")) return { error: ["invalid_argument", "--effort requires --model."] };
    const agent = flag("--agent");
    const model = flag("--model") ?? s.defaultModel;
    const effort = flag("--effort");
    const runId = flag("--run");
    const dispatchId = `ctx_${hex()}`;
    const taskId = `task_${hex()}`;
    const terminal = `structworker_${crypto.randomUUID()}`;
    s.workers[dispatchId] = {
      dispatchId,
      taskId,
      runId,
      terminal,
      title: flag("--task-title"),
      spec,
      status: "dispatched",
      lastFailure: null,
    };
    // startA.json / startB.json: the concise receipt.
    const reply = {
      dispatchId,
      taskId,
      runId,
      state: "ready",
      agent,
      model,
      ...(effort ? { effort } : {}),
      mode: "structured",
      terminal,
      workspace: `fake-repo::${flag("--worktree")?.replace(/^path:/, "")}`,
      next: "Orca wakes you when workers report; end your turn when you're done.",
    };
    // request-show-found.json: the stored receipt.
    const receipt = {
      state: "ready",
      runId,
      taskId,
      dispatchId,
      stage: "input_accepted",
      launch: {
        requested: { agent, model: flag("--model") ?? null, effort: effort ?? null },
        effective: { agent, model, effort: effort ?? null },
      },
      effects: [{ kind: "terminal", role: "agent", action: "created", id: terminal, surface: "background" }],
      run: { id: runId, created: false },
      mutation: { requestId: retry, replayed: false },
    };
    return { reply, receipt };
  });
}

if (command === "orchestration request-show") {
  const id = flag("--request");
  const seen = await locked((s) => s.requests[id]);
  if (seen?.receipt)
    ok({ requestId: id, state: "completed", method: seen.method, receipt: seen.receipt });
  // request-show-absent.json
  ok({
    requestId: id,
    state: "absent",
    interpretation: `No receipt for request ${id} under this caller identity. It never reached this Orca runtime, failed before recording anything, or its receipt was pruned. Absent is not proof that nothing happened.`,
  });
}

if (command === "orchestration worker-stop") {
  const dispatchId = flag("--dispatch");
  const out = await locked((s) => {
    const worker = s.workers[dispatchId];
    if (worker.stopFails) return "unknown";
    const settled = worker.status !== "dispatched";
    if (!settled) {
      worker.status = "failed";
      worker.lastFailure = "stopped";
    }
    return settled;
  });
  if (out === "unknown") fail("stop_unknown", "The agent exit was not proven.", { processAction: "stop_unknown" });
  ok({
    dispatchId,
    state: "stopped",
    alreadySettled: out,
    processAction: out ? "none" : "closed_agent_terminal",
    mutation: { requestId: retry, replayed: false },
  });
}

if (command === "orchestration worker-show") {
  const worker = await locked((s) => s.workers[flag("--dispatch")]);
  ok({
    dispatch: {
      id: worker.dispatchId,
      runId: worker.runId,
      taskId: worker.taskId,
      status: worker.status,
      lastFailure: worker.lastFailure,
    },
    worker: { dispatchId: worker.dispatchId },
  });
}

/**
 * The concise reply (seen in a real `worker-read` on 2026-11-24; no note records it): pages in order, each with a
 * cursor to the next; the last page keeps its own cursor and says `limited: false`. Assumed, not
 * observed: a worker with no transcript gets terminal output, which has no messages.
 */
if (command === "orchestration worker-read") {
  const dispatchId = flag("--dispatch");
  const pages = await locked((s) => s.transcripts?.[dispatchId]);
  if (!pages) ok({ dispatchId, source: "terminal", provider: null, transcript: null });
  if (pages === "refused") fail("internal_error", "worker-read failed"); // Assumed, not observed: any refusal
  const at = flag("--cursor") ? Number(flag("--cursor").slice("owr1_".length)) : 0;
  const last = at >= pages.length - 1;
  const cursor = `owr1_${last ? at : at + 1}`;
  const page = pages[Math.min(at, pages.length - 1)];
  ok({
    ...page,
    cursor,
    transcript: { ...page.transcript, nextCursor: cursor, limited: !last },
  });
}

// inbox-run-full.json: every message of the Run, read or not, newest first, payload as a string.
if (command === "orchestration inbox") {
  const runId = flag("--run");
  const mail = await locked((s) => s.mail.filter((m) => m.runId === runId));
  const rows = mail
    .reverse()
    .slice(0, Number(flag("--limit") ?? 20))
    .map(({ message, read }) => ({
      id: message.id,
      run_id: runId,
      from_handle: message.from,
      to_handle: `run:${runId}`,
      subject: message.subject,
      body: message.body,
      type: message.type,
      priority: "normal",
      thread_id: null,
      payload: message.payload ? JSON.stringify(message.payload) : null,
      read: read ? 1 : 0,
    }));
  ok({ messages: rows, count: rows.length });
}

/**
 * Who may read a Run's mail: the bound handle, closed or not (s1.md item 13). Anyone else is fenced
 * (g13-T3closed-peek.json for a Run nobody holds, g8-T1-peek-after-T2-took.json for another holder).
 */
function reader(s) {
  const terminal = flag("--terminal");
  const run = s.runs[flag("--run")];
  const unknown = unknownPane(s, terminal);
  if (unknown) return unknown;
  if (run.boundTo === null)
    return [
      "consumer_fenced",
      `This caller does not coordinate Run ${flag("--run")}, which has no coordinator now. Nothing changed.`,
    ];
  if (run.boundTo !== terminal)
    return [
      "consumer_fenced",
      `This caller is not bound to Run ${flag("--run")}, which is bound to ${run.boundTo}. Nothing changed.`,
    ];
  return undefined;
}
const concise = ({ id, type, from, subject, body, payload }) => ({
  id,
  type,
  from,
  subject,
  body,
  ...(payload ? { payload } : {}),
});

if (command === "orchestration check" && has("--peek")) {
  const deadline = Date.now() + Number(flag("--timeout-ms") ?? 0);
  for (;;) {
    const out = await locked((s) => {
      const refused = reader(s);
      if (refused) return { error: refused };
      return s.mail.filter((m) => m.runId === flag("--run") && !m.read).map((m) => concise(m.message));
    });
    if (out.error) fail(...out.error);
    if (out.length > 0 || !has("--wait")) ok({ messages: out });
    // au3-peek-wait-empty.json
    if (Date.now() >= deadline) ok({ messages: [], timedOut: true });
    await sleep(10);
  }
}

// A consuming check: no mode flag. It takes the whole unread batch (s3.md A3).
if (command === "orchestration check")
  await mutation("orchestration.check", fingerprintOf(), (s) => {
    const refused = reader(s);
    if (refused) return { error: refused };
    const unread = s.mail.filter((m) => m.runId === flag("--run") && !m.read);
    for (const m of unread) m.read = true;
    // consume-concise.json
    return { reply: { messages: unread.map((m) => concise(m.message)) } };
  });

fail("unknown_command", `fake orca does not know: ${argv.join(" ")}`);
