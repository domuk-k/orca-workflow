// Notes cited as (s1.md item 5) or (s3.md A4) are in docs/orca-cli/. Names such as s12/create.json are
// raw captures that those notes summarize and that are not published.
import { execFile } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { z } from "zod";
import {
  type AgentHandle,
  type AgentRequest,
  type AgentResult,
  type AgentRunner,
  type AgentStarted,
  type RunnerNotebook,
  StartUnconfirmed,
} from "./agent-runner";
import type { Usage } from "./record";
import { specFile } from "./run-store";
import {
  findAgentLog,
  readAgentUsage,
  readWorkerTranscript,
} from "./worker-evidence";

const MAIL_WINDOW_MS = 60_000;
const PAUSE_MS = 500;
// A CLI call that has not answered by then is killed and treated like one that printed nothing.
// The slowest seen was a worker-start at 9.6 s with 8 at once (s2.md); a waiting check gets its own
// window on top.
const CALL_MS = 60_000;
// close() waits this long for a coordinator being made, then lets the process go.
const CLOSE_MS = 2_000;
// `inbox` returns newest first with no cursor (s1.md item 5), so a full page may have cut off the
// oldest mail: the read is repeated with a larger limit up to the cap.
const INBOX_LIMIT = 1000;
const INBOX_CAP = 64_000;
// Assumed, not observed: no worker transcript needs more pages than this; the cap only bounds a cursor that loops.
const READ_PAGES = 100;
// A handle Orca cannot use at all: no --from (s3.md) or an unknown one (s1.md item 1). A closed
// handle is accepted as a sender; it is refused only through `consumer_fenced` (s1.md items 1, 13).
const LOST_TERMINAL = new Set([
  "no_active_sender_terminal",
  "stable_pane_required",
]);
// The Run is not bound to the caller. `consumer_taken` is the runner's own name for the case whose
// message names the holder (s1.md item 8).
const FENCED = new Set(["consumer_fenced", "consumer_taken"]);
// A `--worktree path:` Orca does not know (g8-g9-g10.md G8.1). For the run's shared workspace it
// means the workspace was removed. Assumed, not
// observed: `worktree rm` of a removed one answers the same.
const GONE = new Set(["selector_not_found"]);
const REFUSED = new Set([...LOST_TERMINAL, ...FENCED]);
// Orca is not running (s14.md), or the CLI printed nothing, so the call may or may not have landed.
// Both are retried; every mutation the runner retries carries a noted --retry-request, except
// `terminal create`, which has none (s1.md item 6). Assumed, not observed: that an empty reply happens at
// all. The checks in s1.md could not provoke one.
const ORCA_DOWN = new Set(["runtime_unavailable", "no_reply"]);

class OrcaError extends Error {
  constructor(
    readonly code: string,
    message: string,
    /** For `consumer_taken`, the terminal that holds the Run. */
    readonly holder?: string,
  ) {
    super(`${code}: ${message}`);
  }
}
const isCode = (codes: Set<string>, error: unknown) =>
  error instanceof OrcaError && codes.has(error.code);

const Handle = z.object({
  dispatchId: z.string(),
  runId: z.string(),
  taskId: z.string(),
  terminal: z.string(),
  workspace: z.string(),
  timeoutMs: z.string(),
});
type Handle = z.infer<typeof Handle>;

const Message = z.object({
  id: z.string(),
  type: z.string(),
  subject: z.string().default(""),
  body: z.string().default(""),
  // Concise views give an object, `--full` views a JSON string (s3.md A1).
  payload: z
    .unknown()
    .optional()
    .transform(
      (p) =>
        (typeof p === "string" ? JSON.parse(p) : (p ?? {})) as Record<
          string,
          unknown
        >,
    ),
});
type Message = z.infer<typeof Message>;
const Messages = z.object({ messages: z.array(Message) });

const Receipt = z.object({
  dispatchId: z.string(),
  taskId: z.string(),
  runId: z.string(),
  terminal: z.string(),
  agent: z.string(),
  model: z.string().optional(),
  effort: z.string().optional(),
});
type Receipt = z.infer<typeof Receipt>;
const Shown = z.object({
  dispatch: z.object({
    status: z.string(),
    lastFailure: z.string().nullable().optional(),
  }),
});
const TranscriptPage = z.object({
  cursor: z.string().nullish(),
  transcript: z
    .object({ nextCursor: z.string().nullish(), limited: z.boolean() })
    .nullish(),
});
const Stopped = z.object({
  state: z.string().optional(),
  alreadySettled: z.boolean().optional(),
});
const TerminalCreated = z.object({
  terminal: z.object({ handle: z.string() }),
});
// The concise reply; `run.id` exists only with --full (s3.md B8).
const RunCreated = z.object({ runId: z.string() });
// s12/create.json and s12/wt-before.json, the fields the runner reads.
const Worktree = z.object({
  id: z.string(),
  path: z.string(),
  branch: z.string().nullish(),
  parentWorktreeId: z.string().nullish(),
});
const Worktrees = z.object({ worktrees: z.array(Worktree) });
const WorktreeCreated = z.object({ worktree: Worktree });
const Installed = z.object({
  agents: z.array(z.object({ id: z.string(), default: z.boolean() })),
});

type Sending = {
  kind: "start.sending";
  requestId: string;
  retry: string;
  from: string;
  args: string[];
  fingerprint: string;
  notApplied?: string[];
  /** Sent into a shared workspace made again after the run's first one was lost. */
  remade?: true;
};
type Shared = {
  kind: "workspace";
  name: string;
  path: string;
  id: string;
  branch?: string;
};
type Note =
  | { kind: "workspace.creating"; name: string }
  | Shared
  | { kind: "coordinator.creating" }
  | { kind: "coordinator"; handle: string; workspace: string }
  | { kind: "coordinator.closed"; handle: string }
  | { kind: "run.creating"; retry: string; from: string }
  | { kind: "run"; runId: string; from: string }
  | { kind: "run.used"; from: string }
  | { kind: "agent.default"; agent: string }
  | Sending
  | { kind: "start.received"; requestId: string; started: AgentStarted }
  | ({ kind: "mail" } & Message)
  | { kind: "consume.sending"; retry: string; from: string }
  | { kind: "consume.done"; retry: string };

/** Everything the runner knows, folded from its notes alone. */
type State = {
  /** The run's own child workspace, once noted. */
  group?: Shared;
  /** How many shared workspaces the notes name: more than one means the first one was lost. */
  workspaces: number;
  /** Intents noted and not yet answered, so a retry of the same intent notes nothing new. */
  creatingWorkspace?: boolean;
  creatingCoordinator?: boolean;
  coordinator?: string;
  runId?: string;
  runCreating?: { retry: string; from: string };
  /** Coordinators the Run's mail is bound to: the one that made it and each that ran `run-use`. */
  bound: Set<string>;
  /** Every coordinator this run's notes name, closed ones too. */
  ours: Set<string>;
  agent?: string;
  sending: Map<string, Sending>;
  received: Map<string, AgentStarted>;
  mail: Map<string, Message>;
  consuming?: { retry: string; from: string };
};

function apply(state: State, note: Note) {
  switch (note.kind) {
    case "workspace.creating":
      state.creatingWorkspace = true;
      return;
    case "coordinator.creating":
      state.creatingCoordinator = true;
      return;
    case "workspace":
      state.group = note;
      state.workspaces += 1;
      state.creatingWorkspace = false;
      return;
    case "coordinator":
      state.creatingCoordinator = false;
      state.coordinator = note.handle;
      state.ours.add(note.handle);
      return;
    case "coordinator.closed":
      if (state.coordinator === note.handle) state.coordinator = undefined;
      return;
    case "run.creating":
      state.runCreating = { retry: note.retry, from: note.from };
      return;
    case "run":
      state.runId = note.runId;
      state.bound.add(note.from);
      return;
    case "run.used":
      state.bound.add(note.from);
      return;
    case "agent.default":
      state.agent = note.agent;
      return;
    case "start.sending":
      state.sending.set(note.requestId, note);
      return;
    case "start.received":
      state.received.set(note.requestId, note.started);
      return;
    case "mail": {
      const { kind: _, ...message } = note;
      state.mail.set(note.id, message);
      return;
    }
    case "consume.sending":
      state.consuming = { retry: note.retry, from: note.from };
      return;
    case "consume.done":
      if (state.consuming?.retry === note.retry) state.consuming = undefined;
      return;
  }
}

export function createOrcaRunner(options: {
  orca: string;
  title: string;
  notebook: RunnerNotebook;
  /** Where the agents' own logs are looked for. Defaults to the user's home. */
  home?: string;
  /**
   * Puts the coordinator and every worker into one child workspace of `repo` named `name`, which
   * Orca shows as one node with the run's sessions under it (s12.md). The agents share its files.
   * `name` must be the same on every resume.
   */
  group: { repo: string; name: string };
  /**
   * Makes the shared workspace again under its name when Orca says it is gone. Only a resume a
   * person forced, knowing the earlier agents' files went with it, sets this; otherwise a gone
   * workspace fails the agent that needed it.
   */
  replaceLostWorkspace?: boolean;
  /** How long one CLI call may take before it is killed. Tests shorten it. */
  callTimeoutMs?: number;
}): AgentRunner {
  const closing = new AbortController();
  const state: State = {
    workspaces: 0,
    bound: new Set(),
    ours: new Set(),
    sending: new Map(),
    received: new Map(),
    mail: new Map(),
  };
  for (const note of options.notebook.notes) apply(state, note as Note);
  refuseOtherName(options.notebook.notes, options.group);
  /** Set while Orca answers that it is not running; a wait that times out then says so. */
  let unreachable: string | undefined;

  // Note first, then act: the state changes only once the note is on disk.
  function record(note: Note) {
    options.notebook.note(note);
    apply(state, note);
  }

  const orca = (args: string[], signal: AbortSignal | null = closing.signal) =>
    callOrca(options.orca, args, signal, options.callTimeoutMs);

  let lock: Promise<unknown> = Promise.resolve();
  function serial<T>(work: () => Promise<T>): Promise<T> {
    const done = lock.then(work);
    lock = done.catch(() => undefined);
    return done;
  }

  /** The coordinator and the Run, made or bound as the notes require. One at a time. */
  function session() {
    return serial(async () => {
      try {
        return await ready();
      } catch (error) {
        if (isCode(LOST_TERMINAL, error)) state.coordinator = undefined;
        else if (isCode(GONE, error)) forgetGroup();
        else throw error;
        return ready();
      }
    });
  }

  /**
   * The shared workspace is gone, so a new one is made, and a new coordinator inside it. Assumed,
   * not observed: a removed workspace takes its terminals with it.
   */
  function forgetGroup() {
    if (!options.replaceLostWorkspace)
      throw new Error(
        `This run's shared workspace ${state.group?.path ?? ""} is gone, with the files its agents wrote there, so no agent is started there again.`,
      );
    state.group = undefined;
    state.coordinator = undefined;
  }

  async function listed(group: { repo: string }) {
    return Worktrees.parse(
      await orca(["worktree", "list", "--repo", `path:${group.repo}`]),
    ).worktrees;
  }

  /** The run's shared workspace: found by name, made only when the list does not have it. */
  async function shared(group: { repo: string; name: string }) {
    if (!state.group) {
      if (!state.creatingWorkspace)
        record({ kind: "workspace.creating", name: group.name });
      const repo = `path:${group.repo}`;
      const worktrees = await listed(group);
      // `worktree create` has no --retry-request (s12.md), so a create whose reply was lost is
      // found here: a child of the repo's own workspace under this run's name. Orca gives a name
      // that is taken a `-2` suffix instead of refusing it (s12/guesses/6-create-again.json), so a
      // suffixed one is this run's too; the exact name comes first.
      const parent = worktrees.find((w) => w.path === group.repo)?.id;
      const ours = worktrees.filter(
        (w) =>
          parent !== undefined &&
          w.parentWorktreeId === parent &&
          new RegExp(`/${escaped(group.name)}(-\\d+)?$`).test(w.path),
      );
      const made =
        ours.find((w) => w.path.endsWith(`/${group.name}`)) ??
        ours[0] ??
        WorktreeCreated.parse(
          await orca([
            "worktree",
            "create",
            "--name",
            group.name,
            "--repo",
            repo,
            "--parent-worktree",
            repo,
            "--setup",
            "skip",
            "--comment",
            `${options.title}: the workspace this workflow run's agents share.`,
          ]),
        ).worktree;
      record({
        kind: "workspace",
        name: group.name,
        path: made.path,
        id: made.id,
        ...(made.branch ? { branch: made.branch } : {}),
      });
    }
    return (state.group as Shared).path;
  }

  async function ready() {
    const workspace = await shared(options.group);
    if (!state.coordinator) {
      // A crash between this note and the next leaves one terminal nobody names; it is only a tab.
      if (!state.creatingCoordinator) record({ kind: "coordinator.creating" });
      const created = TerminalCreated.parse(
        await orca([
          "terminal",
          "create",
          "--worktree",
          `path:${workspace}`,
          "--title",
          options.title,
        ]),
      );
      record({
        kind: "coordinator",
        handle: created.terminal.handle,
        workspace,
      });
    }
    const from = state.coordinator as string;
    if (!state.runId) {
      // A run-create replay from another --from is a request_mismatch (s1.md item 2), so a new
      // coordinator asks again. At worst that leaves one empty Run.
      if (state.runCreating?.from !== from)
        record({ kind: "run.creating", retry: randomUUID(), from });
      const created = RunCreated.parse(
        await orca([
          "orchestration",
          "run-create",
          "--objective",
          options.title,
          "--from",
          from,
          "--retry-request",
          state.runCreating?.retry as string,
        ]),
      );
      record({ kind: "run", runId: created.runId, from });
    } else if (!state.bound.has(from)) {
      // Nobody reads the Run's mail until a run-use binds this handle: a new terminal, or ours after
      // `terminal close` unbound the Run (s1.md item 13). Repeating it is harmless (s1.md item 3).
      await orca([
        "orchestration",
        "run-use",
        "--id",
        state.runId,
        "--from",
        from,
      ]);
      record({ kind: "run.used", from });
    }
    return {
      coordinator: from,
      runId: state.runId as string,
      worktree: workspace,
    };
  }

  /**
   * After Orca refused `coordinator`, makes the next session usable: a new terminal for an unusable
   * handle, a run-use when the Run has no coordinator or one of ours from earlier. A Run held by a
   * terminal these notes do not name belongs to someone else, and `run-use` would take it from
   * them (s1.md item 8), so that is an error.
   */
  async function recover(error: unknown, coordinator: string) {
    if (!(error instanceof OrcaError)) throw error;
    if (isCode(LOST_TERMINAL, error))
      return serial(async () => {
        if (state.coordinator === coordinator) state.coordinator = undefined;
      });
    if (error.code === "consumer_taken" && !state.ours.has(error.holder ?? ""))
      throw new OrcaError(
        "run_taken",
        `Run ${state.runId} is coordinated by terminal ${error.holder}, which this run did not open, so this runner does not take it over. Close that coordinator or let it finish before running this step again.`,
      );
    // worker-start's refusal names no holder (s1.md item 8). Inferred (s1.md, runner item 2): a peek
    // from the same terminal does, so it is asked once and its refusal classified instead.
    if (
      error.code === "consumer_fenced" &&
      !error.message.includes("which has no coordinator now")
    ) {
      try {
        await orca([
          "orchestration",
          "check",
          "--terminal",
          coordinator,
          "--run",
          state.runId as string,
          "--peek",
        ]);
        return;
      } catch (probe) {
        if (isCode(REFUSED, probe)) return recover(probe, coordinator);
        throw probe;
      }
    }
    if (!isCode(FENCED, error)) throw error;
    // Removing the shared workspace closes its terminals, and closing the coordinator unbinds the
    // Run (s12/guesses 8-peek.json, s1.md item 13). Binding the dead handle again would work
    // (8b-runuse.json) but leaves the Run on a terminal in a workspace that is gone, so the
    // workspace and a coordinator inside it are made again instead.
    const group = state.group;
    if (
      group &&
      error.message.includes("which has no coordinator now") &&
      !(await listed(options.group)).some((w) => w.path === group.path)
    )
      return serial(async () => {
        if (state.group?.path === group.path) forgetGroup();
      });
    return serial(async () => {
      state.bound.delete(coordinator);
    });
  }

  async function coordinated(
    args: (s: { coordinator: string; runId: string }) => string[],
  ) {
    const current = await session();
    try {
      return await orca(args(current));
    } catch (error) {
      if (!isCode(REFUSED, error)) throw error;
      await recover(error, current.coordinator);
      return orca(args(await session()));
    }
  }

  async function defaultAgent() {
    if (!state.agent) {
      // `agent installed` accepts `--environment local` (s1.md item 4).
      const listed = Installed.parse(await orca(["agent", "installed"]));
      const agent = listed.agents.find((a) => a.default)?.id;
      if (!agent)
        throw new OrcaError(
          "agent_unconfigured",
          "the request names no agent and Orca has no default agent",
        );
      record({ kind: "agent.default", agent });
    }
    return state.agent as string;
  }

  function received(
    request: AgentRequest,
    receipt: Receipt,
    sending: Sending,
  ): AgentStarted {
    const started: AgentStarted = {
      handle: {
        dispatchId: receipt.dispatchId,
        runId: receipt.runId,
        taskId: receipt.taskId,
        terminal: receipt.terminal,
        workspace: worktreeOf(sending),
        timeoutMs: String(request.timeoutMs),
      },
      launched: {
        agent: receipt.agent,
        ...(receipt.model ? { model: receipt.model } : {}),
        ...(receipt.effort ? { effort: receipt.effort } : {}),
      },
      ...(sending.notApplied ? { notApplied: sending.notApplied } : {}),
    };
    record({ kind: "start.received", requestId: request.requestId, started });
    return started;
  }

  async function startOnce(
    request: AgentRequest,
    signal: AbortSignal,
  ): Promise<AgentStarted> {
    // Everything of the request that shapes the start; the workspace it lands in is not, since a
    // recreated shared workspace changes it.
    const fingerprint = sha256(
      JSON.stringify([
        request.prompt,
        request.output,
        request.directory,
        request.title,
        request.workspace,
        request.agent,
        request.model,
        request.effort,
      ]),
    );
    const noted = state.sending.get(request.requestId);
    // The noted start may be running; a different request under its id cannot say which.
    if (noted && noted.fingerprint !== fingerprint)
      throw new StartUnconfirmed(
        `request_mismatch: request ${request.requestId} was already started with different input (its prompt, options or run folder changed since), so it is not sent again and whether its agent runs is not known. Look in Orca's worker list for a task titled "${noted.args[noted.args.indexOf("--task-title") + 1]}".`,
      );
    const done = state.received.get(request.requestId);
    if (done) return done;
    const current = await session();

    const send = async (sending: Sending) => {
      // Orca fingerprints the spec text, not its path (s1.md item 11). The text is made from the
      // request, which the local fingerprint above holds to the noted one, and the noted worktree.
      const spec = sending.args[sending.args.indexOf("--spec-file") + 1];
      mkdirSync(dirname(spec as string), { recursive: true });
      writeFileSync(
        spec as string,
        specText(request, worktreeOf(sending), sending.remade),
      );
      // The noted arguments, not recomputed ones, so a replay is byte-identical.
      let receipt: Receipt;
      try {
        receipt = Receipt.parse(await orca(sending.args));
      } catch (error) {
        // A clean refusal started nothing (s1.md items 7, 12), and Orca being down is retried
        // with the same id. Anything else came after the request went out.
        if (
          isCode(ORCA_DOWN, error) ||
          isCode(REFUSED, error) ||
          isCode(GONE, error)
        )
          throw error;
        throw new StartUnconfirmed(
          `Orca's answer to start request ${sending.retry} (${error instanceof Error ? error.message : String(error)}) does not say whether the agent started. Look in Orca's worker list for a task titled "${request.title}" before running this step again.`,
        );
      }
      return received(request, receipt, sending);
    };

    if (noted) {
      try {
        // Unchanged, even from a coordinator that is gone: a recorded id replays before Orca checks
        // the sender or the binding (s1.md item 12).
        return await send(noted);
      } catch (error) {
        // `send` let through only Orca being down and the refusals that start nothing: the id was
        // never recorded (s1.md items 7, 12), so a fresh start follows.
        if (!isCode(REFUSED, error) && !isCode(GONE, error)) throw error;
        if (isCode(REFUSED, error) && noted.from === current.coordinator)
          await recover(error, current.coordinator);
      }
    }

    const agent = request.agent ?? (await defaultAgent());
    const notApplied: string[] = [];
    // Orca refuses --effort without --model (s3.md C10), and no command names the default model
    // before a start (s3.md C11).
    if (request.effort && !request.model)
      notApplied.push(
        `Effort "${request.effort}" was not applied: Orca takes an effort only together with a model, and the request names no model.`,
      );
    const fresh = async ({
      coordinator: from,
      runId,
      worktree,
    }: {
      coordinator: string;
      runId: string;
      worktree: string;
    }) => {
      const retry = uuidFrom(`orca-runner:start:${request.requestId}:${from}`);
      const sending: Sending = {
        kind: "start.sending",
        requestId: request.requestId,
        retry,
        from,
        fingerprint,
        args: [
          "orchestration",
          "worker-start",
          "--from",
          from,
          "--run",
          runId,
          "--spec-file",
          specFile(request.directory, retry),
          "--task-title",
          request.title,
          "--worktree",
          `path:${worktree}`,
          "--agent",
          agent,
          ...(request.model ? ["--model", request.model] : []),
          ...(request.model && request.effort
            ? ["--effort", request.effort]
            : []),
          "--retry-request",
          retry,
        ],
        ...(notApplied.length > 0 ? { notApplied } : {}),
        ...(state.workspaces > 1 ? { remade: true as const } : {}),
      };
      if (signal.aborted) throw new StartUnconfirmed("aborted");
      const noted = state.sending.get(request.requestId);
      if (noted?.retry === retry) return send(noted);
      record(sending);
      return send(sending);
    };
    // A refusal is fixed and the start sent again, every attempt inside the `try`. After the shared
    // workspace vanished the order is a fence, then, once bound, an unknown worktree (s12.md).
    for (let attempt = 1; ; attempt++) {
      const from = await session();
      try {
        return await fresh(from);
      } catch (error) {
        if (attempt === 3) throw error;
        // Orca refusing this very send: nothing started (s1.md item 7, g8-g9-g10.md G8.1).
        if (isCode(GONE, error))
          await serial(async () => {
            if (state.group?.path === from.worktree) forgetGroup();
          });
        else if (isCode(REFUSED, error)) await recover(error, from.coordinator);
        else throw error;
      }
    }
  }

  function keep(messages: Message[]) {
    for (const message of messages)
      if (!state.mail.has(message.id)) record({ kind: "mail", ...message });
  }

  /** One pass of the read order from s3.md: peek, note, note the consume, consume, note (s3.md, last section). */
  async function readMail(windowMs: number) {
    if (!state.consuming) {
      const peeked = Messages.parse(
        await coordinated((s) => [
          "orchestration",
          "check",
          "--terminal",
          s.coordinator,
          "--run",
          s.runId,
          "--peek",
          "--wait",
          "--timeout-ms",
          String(windowMs),
        ]),
      ).messages;
      keep(peeked);
      if (peeked.length === 0) return;
      const { coordinator } = await session();
      record({
        kind: "consume.sending",
        retry: randomUUID(),
        from: coordinator,
      });
    }
    const { retry, from } = state.consuming as { retry: string; from: string };
    const runId = state.runId as string;
    if (from === state.coordinator) await session();
    if (from === state.coordinator) {
      let batch: unknown;
      try {
        // A consuming check takes the whole unread batch, and the same id from the same terminal
        // replays it (s3.md A3, A4).
        batch = await orca([
          "orchestration",
          "check",
          "--terminal",
          from,
          "--run",
          runId,
          "--retry-request",
          retry,
        ]);
      } catch (error) {
        if (!(error instanceof OrcaError) || isCode(ORCA_DOWN, error))
          throw error;
        // A refused consuming check does not record its id (s1.md item 8): once the terminal holds
        // the Run again, the next pass sends the same id.
        if (isCode(FENCED, error)) return recover(error, from);
        if (isCode(LOST_TERMINAL, error)) await recover(error, from);
      }
      if (batch !== undefined) {
        keep(Messages.parse(batch).messages);
        record({ kind: "consume.done", retry });
        return;
      }
    }
    // The replay is fenced to its terminal; consumed mail keeps its body in `inbox --full` (s3.md A4).
    for (let limit = INBOX_LIMIT; limit <= INBOX_CAP; limit *= 4) {
      const { messages } = Messages.parse(
        await orca([
          "orchestration",
          "inbox",
          "--run",
          runId,
          "--limit",
          String(limit),
          "--full",
        ]),
      );
      keep(messages);
      if (messages.length < limit) {
        record({ kind: "consume.done", retry });
        return;
      }
    }
    throw new OrcaError(
      "inbox_truncated",
      `Run ${runId} holds more than ${INBOX_CAP} messages, so mail consumed before the last crash cannot be read back`,
    );
  }

  let reading: Promise<void> | undefined;
  function readShared(windowMs: number) {
    reading ??= readMail(windowMs).finally(() => {
      reading = undefined;
    });
    return reading;
  }

  function reportFor(dispatchId: string) {
    for (const message of state.mail.values())
      if (
        ["worker_done", "escalation"].includes(message.type) &&
        message.payload.dispatchId === dispatchId
      )
        return message;
    // Any other mail in the Run, such as the stray one a refused escalation left (s3.md A4), stays noted and unused.
    return undefined;
  }

  async function stop(raw: AgentHandle) {
    const handle = Handle.parse(raw);
    try {
      const reply = Stopped.parse(
        await orca([
          "orchestration",
          "worker-stop",
          "--dispatch",
          handle.dispatchId,
          "--retry-request",
          randomUUID(),
        ]),
      );
      return {
        confirmed: reply.state === "stopped" || reply.alreadySettled === true,
      };
    } catch {
      return { confirmed: false };
    }
  }

  async function settle(dispatch: AgentHandle, message: Message) {
    const field = (name: string) => {
      const value = message.payload[name];
      return typeof value === "string" ? value : undefined;
    };
    if (message.type === "escalation") {
      // An escalated worker stays open until someone stops it (g8-g9-g10.md, G9).
      await stop(dispatch);
      const kind = field("failureKind") ?? field("stopReason") ?? "escalation";
      return failed(`${kind}: ${field("error") ?? message.subject}`);
    }
    if (field("outcome") === "succeeded")
      return {
        outcome: "succeeded",
        body: message.body,
        ...(await evidence(dispatch)),
      } as const;
    return failed(message.body || message.subject || "worker failed");
  }

  /**
   * Model, usage and web activity from the worker's transcript and its agent's log. Derived, never
   * noted, so a later process reads it again; any failure leaves the fields out.
   */
  async function evidence(raw: AgentHandle) {
    const dispatchId = Handle.parse(raw).dispatchId;
    const launched = [...state.received.values()].find(
      (started) => started.handle.dispatchId === dispatchId,
    )?.launched.model;
    try {
      const pages: unknown[] = [];
      let cursor: string | undefined;
      for (let page = 0; page < READ_PAGES; page++) {
        const result = await orca([
          "orchestration",
          "worker-read",
          "--dispatch",
          dispatchId,
          ...(cursor ? ["--cursor", cursor] : []),
        ]);
        pages.push({ result });
        const next = TranscriptPage.parse(result).transcript;
        // A last page keeps returning its own cursor with `limited: false` (seen in a real
        // `worker-read` on 2026-11-24; no note in docs/orca-cli/ records it).
        if (!next?.limited || !next.nextCursor || next.nextCursor === cursor)
          break;
        cursor = next.nextCursor;
      }
      const read = readWorkerTranscript(pages);
      const model = read.model ?? launched;
      let usage: Usage | undefined;
      if (read.agent !== "unknown" && read.sessionId) {
        const log = await findAgentLog(
          read.agent,
          read.sessionId,
          options.home ?? homedir(),
        );
        if (log) usage = readAgentUsage(read.agent, readFileSync(log, "utf8"));
      }
      return {
        ...(model ? { model } : {}),
        ...(usage ? { usage } : {}),
        ...(read.agent !== "unknown" ? { web: read.web } : {}),
      };
    } catch {
      return launched ? { model: launched } : {};
    }
  }

  /** What Orca's record says about a dispatch that has settled, or undefined while it runs. */
  async function recorded(dispatchId: string) {
    const shown = Shown.parse(
      await orca([
        "orchestration",
        "worker-show",
        "--dispatch",
        dispatchId,
        "--full",
      ]),
    ).dispatch;
    if (shown.status === "completed")
      return unknown(
        "the worker reported success, but its report is in neither this run's notes nor Orca's unread mail",
      );
    if (shown.status === "failed")
      return shown.lastFailure === "stopped"
        ? ({ outcome: "stopped" } as const)
        : failed(shown.lastFailure ?? "worker failed");
    return undefined;
  }

  async function follow(
    raw: AgentHandle,
    handle: Handle,
    deadline: number,
    over: AbortSignal,
  ): Promise<AgentResult> {
    if (handle.runId !== state.runId)
      return unknown(
        `this runner follows Run ${state.runId ?? "(none)"}, not ${handle.runId}`,
      );
    let settled: AgentResult | undefined;
    let shown = false;
    while (!over.aborted) {
      // Answered from the notes, so asking again, also in a later process, consumes nothing.
      const report = reportFor(handle.dispatchId);
      if (report) return settle(raw, report);
      if (settled) return settled;
      try {
        if (!shown) {
          settled = await recorded(handle.dispatchId);
          shown = true;
        }
        // A settled worker's report, if any, is already unread, so one short look is enough.
        const left = settled ? 1 : deadline - Date.now();
        await readShared(Math.max(1, Math.min(MAIL_WINDOW_MS, left)));
        unreachable = undefined;
      } catch (error) {
        if (!isCode(ORCA_DOWN, error)) throw error;
        // A worker keeps its dispatch across an Orca restart (s14.md), so the wait goes on.
        unreachable = error instanceof Error ? error.message : String(error);
        await sleep(PAUSE_MS);
      }
    }
    return unknown("the wait ended");
  }

  return {
    async start(request, signal) {
      const deadline = Date.now() + request.timeoutMs;
      // What the notes say went out decides the words: the abort leaves the attempt in flight
      // to finish on its own, and it sends nothing once the signal is set.
      const abandoned = () =>
        new StartUnconfirmed(
          state.sending.has(request.requestId)
            ? `The run was stopped while starting this agent, after the start request went to Orca, so whether the agent started is not known. Running the step again resends the same request.`
            : "The run was stopped before the start request was sent to Orca, so no agent was started.",
        );
      for (;;) {
        if (signal.aborted) throw abandoned();
        try {
          return await untilAborted(startOnce(request, signal), signal);
        } catch (error) {
          if (signal.aborted) throw abandoned();
          if (!isCode(ORCA_DOWN, error)) throw error;
          // Every step of a start is safe to repeat from the notes, so it is simply tried again.
          if (Date.now() >= deadline)
            throw new StartUnconfirmed(
              `Orca could not be reached to start the agent (${error instanceof Error ? error.message : String(error)}). Running the step again resends the same request.`,
            );
          await sleep(PAUSE_MS, signal);
        }
      }
    },

    async wait(raw, signal) {
      const handle = Handle.parse(raw);
      const over = new AbortController();
      const deadline = Date.now() + Number(handle.timeoutMs);
      let timer: ReturnType<typeof setTimeout> | undefined;
      let onAbort = () => {};
      const ended = new Promise<AgentResult>((resolve) => {
        // Workers were seen taking 8 minutes to their first reply (g1.md), so silence is never a failure.
        timer = setTimeout(
          () =>
            resolve(
              unknown(
                unreachable
                  ? `Orca could not be reached before the timeout (${unreachable})`
                  : "no report before the timeout",
              ),
            ),
          Number(handle.timeoutMs),
        );
        onAbort = () => resolve(unknown("the wait was aborted"));
        if (signal.aborted) onAbort();
        signal.addEventListener("abort", onAbort, { once: true });
      });
      const followed = follow(raw, handle, deadline, over.signal).catch(
        (error: unknown) =>
          unknown(
            `lost track of the worker: ${error instanceof Error ? error.message : String(error)}`,
          ),
      );
      try {
        return await Promise.race([followed, ended]);
      } finally {
        over.abort();
        clearTimeout(timer);
        signal.removeEventListener("abort", onAbort);
      }
    },

    stop,

    async close() {
      // Calls still out are killed first, so a stuck one cannot hold close() up.
      closing.abort();
      await Promise.race([lock, sleep(CLOSE_MS)]);
      const coordinator = state.coordinator;
      if (!coordinator) return;
      // Noted first, so a resumed runner makes a new coordinator instead of using this one.
      record({ kind: "coordinator.closed", handle: coordinator });
      await callOrca(
        options.orca,
        ["terminal", "close", "--terminal", coordinator],
        null,
        Math.min(options.callTimeoutMs ?? CALL_MS, CLOSE_MS * 5),
      ).catch(() => undefined);
    },
  };
}

export type Released = {
  removed: boolean;
  branch: "deleted" | "kept" | "none";
  detail?: string;
  /** Files in the workspace that no commit holds, as `git status --short` lines: gone with it. */
  discarded?: string[];
};

/**
 * Removes a run's shared workspace, as its runner noted it, and its branch when git calls that
 * safe. Notes nothing, so it works after the journal is closed; calling it again is harmless.
 * run-workspace.ts decides whether to call it and remembers the result.
 *
 * The files agents left there go with it, and the result lists them. What an agent committed
 * stays: git keeps a branch that has commits of its own.
 */
type ReleaseOptions = {
  orca: string;
  workspace: { path: string; branch?: string };
  repo: string;
  /** The git command. Defaults to `git` on the PATH. */
  git?: string;
};

const gitIn = (options: ReleaseOptions) => (cwd: string, args: string[]) =>
  new Promise<{ out: string; refused?: string }>((resolve) =>
    execFile(options.git ?? "git", ["-C", cwd, ...args], (failure, out, err) =>
      resolve({
        out: String(out),
        refused: failure ? String(err).trim() || failure.message : undefined,
      }),
    ),
  );

/**
 * Deletes the branch a removed workspace left behind, in the repository and never in the
 * workspace's own folder, so it also works once that folder is gone. `worktree rm` leaves the
 * branch (s12.md). Lower-case -d: git refuses a branch with commits the repo's HEAD does not have.
 */
export async function releaseBranch(
  options: ReleaseOptions,
): Promise<Pick<Released, "branch" | "detail">> {
  const run = gitIn(options);
  const branch = options.workspace.branch?.replace(/^refs\/heads\//, "");
  if (
    !branch ||
    (
      await run(options.repo, [
        "rev-parse",
        "--verify",
        "--quiet",
        `refs/heads/${branch}`,
      ])
    ).refused !== undefined
  )
    return { branch: "none" };
  const { refused } = await run(options.repo, ["branch", "-d", branch]);
  return refused === undefined
    ? { branch: "deleted" }
    : { branch: "kept", detail: refused };
}

export async function releaseWorkspace(
  options: ReleaseOptions,
): Promise<Released> {
  const noted = options.workspace;
  const discarded = (
    await gitIn(options)(noted.path, ["status", "--short"])
  ).out
    .split("\n")
    .filter(Boolean);
  const lost = discarded.length ? { discarded } : {};
  try {
    // Without --force Orca refuses a workspace holding any untracked file, and agents leave their
    // report bodies there, so a plain remove fails after nearly every run (s12.md).
    await callOrca(options.orca, [
      "worktree",
      "rm",
      "--worktree",
      `path:${noted.path}`,
      "--force",
    ]);
  } catch (error) {
    if (!isCode(GONE, error))
      return {
        removed: false,
        branch: noted.branch ? "kept" : "none",
        detail: error instanceof Error ? error.message : String(error),
      };
  }
  return { removed: true, ...(await releaseBranch(options)), ...lost };
}

async function callOrca(
  bin: string,
  args: string[],
  signal: AbortSignal | null = null,
  limitMs = CALL_MS,
): Promise<unknown> {
  const waitMs = Number(args[args.indexOf("--timeout-ms") + 1]);
  const timeout =
    limitMs + (args.includes("--timeout-ms") && waitMs > 0 ? waitMs : 0);
  let expired = false;
  const { stdout, failure } = await new Promise<{
    stdout: string;
    failure: Error | null;
  }>((resolve) => {
    const child = execFile(
      bin,
      [...args, "--environment", "local", "--json"],
      {
        // An inherited Orca agent environment would make workers report into that agent's chat (docs/orca-cli/RECIPE.md).
        env: { HOME: process.env.HOME ?? "", PATH: process.env.PATH ?? "" },
        maxBuffer: 256 * 1024 * 1024,
        signal: signal ?? undefined,
      },
      (failure, stdout) => {
        clearTimeout(limit);
        clearTimeout(forced);
        signal?.removeEventListener("abort", force);
        resolve({ stdout: String(stdout), failure });
      },
    );
    // SIGTERM first, so a CLI can finish what it is writing; SIGKILL for one that ignores it.
    let forced: ReturnType<typeof setTimeout> | undefined;
    function force() {
      forced ??= setTimeout(() => child.kill("SIGKILL"), 2_000);
      forced.unref();
    }
    const limit = setTimeout(() => {
      expired = true;
      child.kill("SIGTERM");
      force();
    }, timeout);
    signal?.addEventListener("abort", force, { once: true });
  });
  if (signal?.aborted) throw new OrcaError("closed", "the runner closed");
  const reply = parseReply(stdout);
  if (reply?.ok === true) return reply.result;
  if (reply?.error) {
    const message = String(reply.error.message);
    const holder = /which is bound to (term_\S+?)\.\s/.exec(message)?.[1];
    if (reply.error.code === "consumer_fenced" && holder)
      throw new OrcaError("consumer_taken", message, holder);
    throw new OrcaError(String(reply.error.code), message);
  }
  throw new OrcaError(
    "no_reply",
    expired
      ? `orca did not answer within ${timeout} ms and was stopped`
      : (failure?.message ?? "orca printed no reply"),
  );
}

/** `--json` prints one line, or with `--full` a pretty-printed object (s3.md). */
function parseReply(stdout: string) {
  try {
    return JSON.parse(stdout);
  } catch {
    const line = stdout
      .split("\n")
      .reverse()
      .find((text) => text.startsWith("{") && text.includes('"ok"'));
    return line ? JSON.parse(line) : undefined;
  }
}

const escaped = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const worktreeOf = (sending: Sending) =>
  (sending.args[sending.args.indexOf("--worktree") + 1] as string).slice(
    "path:".length,
  );

/**
 * `shared` is the run's own workspace; `remade` when it was made again after the first was lost.
 * Made from the noted start alone, so a resend is identical.
 */
function specText(request: AgentRequest, shared: string, remade?: true) {
  const report = request.output
    ? [
        "When you finish, report done with a body that is exactly one JSON value and nothing else. It must satisfy this JSON Schema:",
        JSON.stringify(request.output, null, 2),
      ]
    : ["When you finish, report done with your answer as the body."];
  return [
    request.prompt,
    "",
    "---",
    "",
    `Your working directory is ${shared}, this workflow run's own workspace, shared by every agent of the run. Write files only inside it; relative paths are fine. ${remade ? "It was made again after the run's first workspace was removed, so files the run's earlier agents wrote are gone. Files other agents of this run left here since are yours to read and build on." : "Files other agents of this run left there are yours to read and build on."} You may read anywhere.`,
    "You may run the commands you need, including the Orca command that reports you are done. For a long body, write it to a file in this workspace and send it with --body-file.",
    ...report,
    "",
  ].join("\n");
}

const sha256 = (text: string) =>
  createHash("sha256").update(text).digest("hex");

function uuidFrom(text: string) {
  const hex = sha256(text);
  const variant = ((Number.parseInt(hex.slice(16, 17), 16) & 3) | 8).toString(
    16,
  );
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-5${hex.slice(13, 16)}-${variant}${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

/** Ends early, without an error, when `signal` aborts. */
function sleep(ms: number, signal?: AbortSignal) {
  return new Promise<void>((resolve) => {
    const timer = setTimeout(done, ms);
    function done() {
      clearTimeout(timer);
      signal?.removeEventListener("abort", done);
      resolve();
    }
    signal?.addEventListener("abort", done, { once: true });
  });
}

/** Rejects as soon as `signal` aborts; the work itself goes on. */
async function untilAborted<T>(work: Promise<T>, signal: AbortSignal) {
  let onAbort = () => {};
  try {
    return await Promise.race([
      work,
      new Promise<never>((_, reject) => {
        onAbort = () => reject(signal.reason);
        signal.addEventListener("abort", onAbort, { once: true });
      }),
    ]);
  } finally {
    // One listener per attempt would pile up on the run's signal over a long outage.
    signal.removeEventListener("abort", onAbort);
  }
}

/** A run keeps its shared workspace's name; a resume under another would make a second one. */
function refuseOtherName(
  notes: readonly Record<string, unknown>[],
  group: { name: string },
) {
  const named = notes.find(
    (n) => n.kind === "workspace.creating" || n.kind === "workspace",
  )?.name as string | undefined;
  if (named !== undefined && named !== group.name)
    throw new Error(
      `This run's shared workspace is "${named}", not "${group.name}". Resume it under the name it was started with.`,
    );
}

function failed(reason: string): AgentResult {
  return { outcome: "failed", reason };
}

function unknown(reason: string): AgentResult {
  return { outcome: "unknown", reason };
}
