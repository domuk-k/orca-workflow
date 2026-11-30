// Notes cited as (s1.md item 1) or (s3.md A4) are in docs/orca-cli/.
import {
  appendFileSync,
  chmodSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

type Worker = {
  dispatchId: string;
  taskId: string;
  runId: string;
  terminal: string;
  title: string;
  spec: string;
  status: string;
  lastFailure: string | null;
  stopFails?: boolean;
};
type Message = {
  id: string;
  type: string;
  from: string;
  subject: string;
  body: string;
  payload?: Record<string, unknown>;
};
type Worktree = {
  id: string;
  path: string;
  branch: string;
  isMainWorktree: boolean;
  displayName: string;
  parentWorktreeId: string | null;
  repo: string;
};
type State = {
  worktrees: Worktree[];
  hang?: Record<string, number>;
  garble?: Record<string, number>;
  refuse?: Record<string, { code: string; count: number }>;
  staleList?: Worktree[];
  /** The workspace each terminal was made in. */
  terminalIn?: Record<string, string>;
  terminals: Record<string, "alive" | "closed">;
  runs: Record<string, { boundTo: string | null; objective: string }>;
  requests: Record<
    string,
    { method: string; fingerprint: string; reply: unknown; receipt?: unknown }
  >;
  /** Every mutation that took effect, replays left out. */
  effects: { method: string; retry?: string; reply: unknown }[];
  workers: Record<string, Worker>;
  mail: { runId: string; read: boolean; message: Message }[];
  agents: { id: string; name: string; default: boolean }[];
  defaultModel: string;
  downUntil: number;
  silence: Record<string, number>;
  /** `worker-read` results by dispatch, one per page. */
  transcripts?: Record<string, unknown[] | "refused">;
};
export type Call = { argv: string[]; env: Record<string, string> };
/** The fake's log: CLI calls, and notes a test writes into it, in the order they happened. */
export type LogLine = Call | { note: Record<string, unknown> };

/**
 * `repos` are the repository roots this Orca knows. A `--worktree path:` that is neither one of them
 * nor a child workspace the fake made is refused, as the real Orca refuses an unknown path.
 */
export function fakeOrca(...repos: string[]) {
  const dir = mkdtempSync(join(tmpdir(), "fake-orca-"));
  const statePath = join(dir, "state.json");
  const logPath = join(dir, "calls.jsonl");
  const empty: State = {
    // s12/wt-before.json: a repo's own workspace has no parent.
    worktrees: repos.map((repo) => ({
      id: `fake-repo::${repo}`,
      path: repo,
      branch: "refs/heads/main",
      isMainWorktree: true,
      displayName: "main",
      parentWorktreeId: null,
      repo,
    })),
    terminals: {},
    runs: {},
    requests: {},
    effects: [],
    workers: {},
    mail: [],
    // agent-installed.json, shortened.
    agents: [
      { id: "claude", name: "Claude", default: false },
      { id: "codex", name: "Codex", default: true },
    ],
    defaultModel: "gpt-6.2-astra",
    downUntil: 0,
    silence: {},
  };
  writeFileSync(statePath, JSON.stringify(empty));
  writeFileSync(logPath, "");
  const bin = join(dir, "orca");
  const script = new URL("./fake-orca.mjs", import.meta.url).pathname;
  writeFileSync(
    bin,
    `#!/bin/sh\nexec "${process.execPath}" "${script}" "${dir}" "$@"\n`,
  );
  chmodSync(bin, 0o755);

  function change(edit: (state: State) => void) {
    const lock = join(dir, "lock");
    for (;;) {
      try {
        mkdirSync(lock);
        break;
      } catch {
        Bun.sleepSync(2);
      }
    }
    try {
      const state = JSON.parse(readFileSync(statePath, "utf8")) as State;
      edit(state);
      writeFileSync(statePath, JSON.stringify(state));
    } finally {
      rmSync(lock, { recursive: true, force: true });
    }
  }

  function worker(state: State, dispatchId: string) {
    const found = state.workers[dispatchId];
    if (!found) throw new Error(`fake has no worker ${dispatchId}`);
    return found;
  }

  const log = (): LogLine[] =>
    readFileSync(logPath, "utf8")
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line));

  return {
    bin,
    state: () => JSON.parse(readFileSync(statePath, "utf8")) as State,
    log,
    calls: (): Call[] => log().filter((line): line is Call => "argv" in line),
    logNote: (note: Record<string, unknown>) =>
      appendFileSync(logPath, `${JSON.stringify({ note })}\n`),
    /** The user removes the workspace in Orca: gone from the list, folder deleted. */
    /** Its terminals close with it, which leaves their Runs with no coordinator, as `worktree rm` does. */
    dropWorktree: (path: string) =>
      change((s) => {
        s.worktrees = s.worktrees.filter((w) => w.path !== path);
        rmSync(path, { recursive: true, force: true });
        const inside = Object.entries(s.terminalIn ?? {})
          .filter(([, where]) => where === path)
          .map(([handle]) => handle);
        for (const handle of inside) s.terminals[handle] = "closed";
        for (const run of Object.values(s.runs))
          if (run.boundTo && inside.includes(run.boundTo)) run.boundTo = null;
      }),
    /** A workspace at this run's name whose parent is not the repo, as some other tool could leave. */
    foreignWorktree: (name: string) =>
      change((s) => {
        const path = join(dir, "workspaces", name);
        s.worktrees.push({
          id: `elsewhere::${path}`,
          path,
          branch: `refs/heads/other/${name}`,
          isMainWorktree: false,
          displayName: name,
          parentWorktreeId: "elsewhere",
          repo: s.worktrees[0]?.repo ?? "",
        });
      }),
    /** The user closes the tab, which unbinds its Runs (s1.md item 13). */
    closeTerminal: (handle: string) =>
      change((s) => {
        s.terminals[handle] = "closed";
        for (const run of Object.values(s.runs))
          if (run.boundTo === handle) run.boundTo = null;
      }),
    /**
     * A handle this Orca no longer knows; it gets `stable_pane_required` (s1.md item 1). Assumed, not
     * observed: it no longer holds any Run either.
     */
    forgetTerminal: (handle: string) =>
      change((s) => {
        delete s.terminals[handle];
        for (const run of Object.values(s.runs))
          if (run.boundTo === handle) run.boundTo = null;
      }),
    /** Another terminal takes the Run with `run-use` (s1.md item 8); a new one unless named. */
    takeRun: (runId: string, holder = `term_${crypto.randomUUID()}`) => {
      change((s) => {
        s.terminals[holder] ??= "alive";
        const run = s.runs[runId];
        if (run) run.boundTo = holder;
      });
      return holder;
    },
    /** Orca recorded this request id with other input, so a replay is a request_mismatch. */
    poisonRequest: (retry: string) =>
      change((s) => {
        const seen = s.requests[retry];
        if (seen) seen.fingerprint = "other input";
      }),
    failStops: (dispatchId: string) =>
      change((s) => {
        worker(s, dispatchId).stopFails = true;
      }),
    /** Every call answers `runtime_unavailable` for this long (s14-orca-restart/down). */
    down: (ms: number) =>
      change((s) => {
        s.downUntil = Date.now() + ms;
      }),
    /** The next call of this command never answers, until it is killed. */
    hang: (command: string) =>
      change((s) => {
        s.hang = { ...s.hang, [command]: 1 };
      }),
    /** The next effect of this command happens, and the CLI prints a reply that is no receipt. */
    garble: (command: string) =>
      change((s) => {
        s.garble = { ...s.garble, [command]: 1 };
      }),
    /** The next call of this command is refused with this code, doing nothing. */
    refuse: (command: string, code: string) =>
      change((s) => {
        s.refuse = { ...s.refuse, [command]: { code, count: 1 } };
      }),
    /** The next `worktree list` answers as of now, whatever changes before it. */
    staleList: () =>
      change((s) => {
        s.staleList = structuredClone(s.worktrees);
      }),
    /** The next `count` effects of this command happen, but the CLI prints no reply. */
    silence: (command: string, count = 1) =>
      change((s) => {
        s.silence[command] = count;
      }),
    /** `orchestration reset --messages`: the Run's mail is gone. */
    wipeMail: () =>
      change((s) => {
        s.mail = [];
      }),
    /** Mail that is no report, like the one a refused escalation left (s3.md A4). */
    stray: (runId: string, count = 1, read = false) =>
      change((s) => {
        for (let i = 0; i < count; i++)
          s.mail.push({
            runId,
            read,
            message: {
              id: `msg_stray_${s.mail.length}`,
              type: "status",
              from: "term_someone",
              subject: "Orca rejected this escalation",
              body: "Orca rejected this escalation: ...",
            },
          });
      }),
    /** A worker's `orchestration send --type worker_done`, as `check` returns it (peek-1.json). */
    report: (dispatchId: string, outcome: string, body: string) =>
      change((s) => {
        const w = worker(s, dispatchId);
        w.status = outcome === "succeeded" ? "completed" : "failed";
        if (outcome !== "succeeded") w.lastFailure = "worker_reported_failure";
        s.mail.push({
          runId: w.runId,
          read: false,
          message: {
            id: `msg_${dispatchId}`,
            type: "worker_done",
            from: w.terminal,
            subject: "Done",
            body,
            payload: { taskId: w.taskId, dispatchId, outcome },
          },
        });
      }),
    /** Orca's own escalation when a model id is wrong (g9raw/check-3.json). */
    escalate: (dispatchId: string) =>
      change((s) => {
        const w = worker(s, dispatchId);
        s.mail.push({
          runId: w.runId,
          read: false,
          message: {
            id: `msg_rest_${dispatchId}`,
            type: "escalation",
            from: w.terminal,
            subject: "Worker stopped on an error without reporting",
            body: `Worker ${w.terminal} hit an error. The Dispatch is still open.`,
            payload: {
              taskId: w.taskId,
              dispatchId,
              handle: w.terminal,
              agent: "claude",
              turnOutcome: "failure",
              failureKind: "modelUnavailable",
              error:
                "Claude couldn't use claude-nonexistent-9-9. Pick another model and send again.",
            },
          },
        });
      }),
    /** What `worker-read` gives for this worker: the `result` of each page, in order, or an error. */
    transcript: (dispatchId: string, pages: unknown[] | "refused") =>
      change((s) => {
        s.transcripts = { ...s.transcripts, [dispatchId]: pages };
      }),
    remove: () => rmSync(dir, { recursive: true, force: true }),
  };
}
