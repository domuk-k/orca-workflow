import { AsyncLocalStorage } from "node:async_hooks";
import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { Script } from "node:vm";
import { z } from "zod";
import {
  type AgentHandle,
  type AgentRequest,
  type AgentResult,
  type AgentRunner,
  type RunnerNotebook,
  StartUnconfirmed,
} from "./agent-runner";
import {
  type AppendHook,
  JOURNAL_FILE,
  type Journal,
  type JournalEntry,
  type JournalEvent,
  openJournal,
  projectRecord,
  takeLock,
} from "./journal";
import { MetaRefused, readMeta } from "./meta-literal";
import type { RunRecord } from "./record";
import {
  declare,
  type ResultFile,
  resultFiles,
  writeResultFiles,
} from "./result-files";
import { noJournal, resumeRefusal } from "./run-state";
import { SCRIPT_COPY, scriptCopy } from "./run-store";
import {
  type AgentOptions,
  type ExecOptions,
  type ExecResult,
  hostNames,
  type WorkflowHost,
  type WorkflowMeta,
} from "./script-api";
import { type Expectation, unmetExpectations } from "./test-verdict";
import { writeDurably } from "./workflow-file";

export type RunCommand = (
  command: string | string[],
  options: ExecOptions & { cwd: string },
  signal: AbortSignal,
) => Promise<ExecResult>;

export type RunLimits = { agentCalls: number; concurrentAgents: number };

type HostOptions = {
  expectation?: Expectation;
  /** Made once per engine process, over the notes earlier processes of this run wrote. */
  runner: (notebook: RunnerNotebook) => AgentRunner;
  signal: AbortSignal;
  /** Called with the whole record every time it changes. */
  onRecord?: (record: RunRecord) => void;
  /** Each `log()` line. The record has no place for them. */
  onLog?: (line: string) => void;
  /** Held for the run's lifetime, so a workflow has one real run at a time. */
  workflowLock?: string;
  /** Stand-ins for tests. The script still calls them `exec` and `fetch`. */
  exec?: RunCommand;
  fetch?: typeof fetch;
  onAppend?: AppendHook;
};

type RunWorkflowOptions = HostOptions & {
  file: string;
  args?: unknown;
  runId: string;
  workspace: string;
  directory: string;
  limits?: RunLimits;
  /**
   * Asked with the digest of the copy that will run, once the run is accepted and before anything
   * runs. A reason ends the run failed with it.
   */
  admit?: (digest: string) => string | undefined;
};

type ResumeWorkflowOptions = HostOptions & {
  directory: string;
  /** The workflow file the caller means. Refused when it is not the one this run began with. */
  file?: string;
  /** Goes on although the run's shared workspace was removed; the runner makes a new one. */
  force?: boolean;
};

/**
 * The workspace's `git status --porcelain` lines, untracked files one by one, so a file made inside
 * a folder git already called untracked shows. Optional locks are off, so reading never takes the
 * index lock from a person's own git. What two readings cannot tell apart: a file that was
 * already changed and is changed further keeps its status line, so it does not show. Ignored
 * files are left out. It never fails the run; a folder that is not a git repository gives why.
 *
 * Both readings are kept whole in the journal, which the panel reads again on every poll, so a
 * workspace with more lines than the cap is not compared. The call is synchronous and short: it
 * runs before the first step and before the end, where a longer wait would hold a stop.
 */
const STATUS_LINE_CAP = 2000;
function workspaceStatus(workspace: string) {
  const read = spawnSync(
    "git",
    [
      "--no-optional-locks",
      "-C",
      workspace,
      "status",
      "--porcelain=v1",
      "--untracked-files=all",
    ],
    { encoding: "utf8", timeout: 5_000, maxBuffer: 8 * 1024 * 1024 },
  );
  if (read.error) return { failure: read.error.message };
  if (read.status !== 0)
    return {
      failure: read.stderr.trim() || `git status exited ${read.status}`,
    };
  const lines = read.stdout.split("\n").filter(Boolean);
  return lines.length > STATUS_LINE_CAP
    ? {
        failure: `more than ${STATUS_LINE_CAP} changed or untracked files, too many to compare`,
      }
    : { lines };
}

/** The file cannot run at all: nothing started and no record exists. */
export class WorkflowRefused extends Error {}
/** The run cannot be resumed as it stands. Nothing was started and the run did not end. */
export class ResumeRefused extends Error {}
class RunStopped extends Error {
  constructor() {
    super("the run was stopped");
  }
}

const DEFAULT_PHASE = "Workflow steps";
const DEFAULT_LIMITS: RunLimits = {
  agentCalls: 30,
  // 5 and 8 simultaneous starts ran side by side on Orca 1.4.272, once each; Orca states no limit (docs/orca-cli/s2.md).
  concurrentAgents: 8,
};
const AGENT_TIMEOUT_MS = 30 * 60 * 1000;
const EXEC_TIMEOUT_S = 600;
const MetaSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  input: z.record(z.string(), z.unknown()).optional(),
});

/** Starts a new run in an empty run folder. The copy of the script made there is what runs. */
export async function runWorkflow(
  options: RunWorkflowOptions,
): Promise<RunRecord> {
  loadWorkflow(resolve(options.file));
  const { directory } = options;
  return holding(options, directory, (journal) => {
    if (journal.entries.length)
      throw new WorkflowRefused(`${directory} already holds a run`);
    const copy = scriptCopy(directory);
    writeDurably(copy, readFileSync(options.file));
    const workflow = loadWorkflow(copy);
    const limits = options.limits ?? DEFAULT_LIMITS;
    const args = options.args ?? null;
    journal.append({
      type: "run.accepted",
      runId: options.runId,
      workflow: { name: workflow.meta.name, digest: workflow.digest },
      script: SCRIPT_COPY,
      inputs: args,
      workspace: options.workspace,
      limits,
    });
    journal.append({ type: "engine.started", pid: process.pid });
    const refusal = options.admit?.(workflow.digest);
    if (refusal) {
      journal.append({
        type: "run.ended",
        state: "failed",
        failure: refusal,
        files: [],
      });
      return Promise.resolve(projectRecord(journal.entries, directory));
    }
    return execute(journal, workflow, {
      ...options,
      args,
      limits,
    });
  });
}

/** Takes a run that is not running anywhere and carries it on from its journal. */
export async function resumeWorkflow(
  options: ResumeWorkflowOptions,
): Promise<RunRecord> {
  const { directory } = options;
  // Opening the journal would make the folder and an empty journal in it.
  if (!existsSync(join(directory, JOURNAL_FILE)))
    throw new ResumeRefused(noJournal(directory));
  return holding(options, directory, (journal) => {
    const refusal = resumeRefusal(directory, journal.entries, options.force);
    if (refusal) throw new ResumeRefused(refusal);
    const accepted = journal.entries[0] as Entry<"run.accepted">;
    const copy = join(directory, accepted.script);
    if (
      options.file &&
      sha256(readFileSync(options.file)) !== accepted.workflow.digest
    )
      throw new ResumeRefused("the script changed since this run began");
    const workflow = loadWorkflow(copy);
    journal.append({ type: "engine.started", pid: process.pid });
    return execute(journal, workflow, {
      ...options,
      runId: accepted.runId,
      args: accepted.inputs,
      workspace: accepted.workspace,
      limits: accepted.limits,
    });
  });
}

async function holding<T>(
  options: HostOptions,
  directory: string,
  use: (journal: Journal) => Promise<T>,
) {
  const release = options.workflowLock
    ? takeLock(options.workflowLock)
    : undefined;
  let journal: Journal | undefined;
  try {
    journal = openJournal(directory, options.onAppend);
    return await use(journal);
  } finally {
    journal?.close();
    release?.();
  }
}

type Entry<T extends JournalEntry["type"]> = Extract<JournalEntry, { type: T }>;
type Past = {
  started: Entry<"step.started">;
  attached?: Entry<"step.attached">;
  ended?: Entry<"step.ended">;
};

type Run = HostOptions & {
  runId: string;
  args: unknown;
  workspace: string;
  directory: string;
  limits: RunLimits;
};

/**
 * Runs the script from the top. A step the journal already holds is answered from it: an ended
 * agent from its reply, a started one by following or starting the same request again.
 */
async function execute(
  journal: Journal,
  workflow: LoadedWorkflow,
  run: Run,
): Promise<RunRecord> {
  const { signal, workspace, directory, args, limits } = run;
  const entries = journal.entries;
  const record = () => projectRecord(entries, directory);
  const write = (event: JournalEvent) => {
    journal.append(event);
    run.onRecord?.(record());
  };
  const runner = run.runner({
    get notes() {
      return entries.flatMap((e) => (e.type === "runner.note" ? [e.note] : []));
    },
    note: (note) => journal.append({ type: "runner.note", note }),
  });

  const past = new Map<string, Past>();
  for (const e of entries) {
    if (e.type === "step.started") past.set(e.id, { started: e });
    else if (e.type === "step.attached") {
      const step = past.get(e.id);
      if (step) step.attached = e;
    } else if (e.type === "step.ended") {
      const step = past.get(e.id);
      if (step) step.ended = e;
    }
  }
  const callLimitFailure = `This run is limited to ${limits.agentCalls} agent calls, so this one was not started.`;
  const admitted = new Set<string>();
  const legacyPending = new Set<string>();
  const runnerRequests = new Set(
    entries.flatMap((e) =>
      e.type === "runner.note" ? [e.note.requestId] : [],
    ),
  );
  for (const [id, step] of past) {
    if (step.started.kind !== "agent") continue;
    if (
      step.attached ||
      step.started.admission === "admitted" ||
      (step.ended && step.ended.failure !== callLimitFailure) ||
      runnerRequests.has(requestId(run.runId, id))
    )
      admitted.add(id);
    else if (!step.ended && step.started.admission === undefined)
      legacyPending.add(id);
  }
  const has = <T extends JournalEntry["type"]>(
    type: T,
    match: (e: Entry<T>) => boolean = () => true,
  ) => entries.some((e) => e.type === type && match(e as Entry<T>));
  const noteStop = () => {
    if (!has("stop.requested")) write({ type: "stop.requested" });
  };
  let files: ResultFile[] = [];
  const end = (
    end: Omit<JournalEvent & { type: "run.ended" }, "type" | "files"> & {
      files?: string[];
    },
  ) => {
    if (end.state === "stopped" || signal.aborted) noteStop();
    // A run without `before`, accepted by an engine that did not compare, records no `after`.
    if (has("workspace.status", (e) => e.when === "before"))
      write({
        type: "workspace.status",
        when: "after",
        status: workspaceStatus(workspace),
      });
    const outcome = { ...end, files: end.files ?? [] };
    // Check the bytes the script returned once. Later edits to an exported or stored file cannot change a test result.
    if (run.expectation && (end.state === "passed" || end.state === "failed")) {
      const [failure] = unmetExpectations(
        outcome,
        run.expectation,
        (name) => files.find((file) => file.filename === name)?.content ?? "",
      );
      outcome.test = failure
        ? { passed: false, message: failure.trim().slice(0, 500) }
        : { passed: true };
    }
    write({ type: "run.ended", ...outcome });
    return record();
  };
  // A step whose last end is `unknown` may still be running, and its report is not collected. Such
  // a run is not final: it ends `unknown`, with no result files, and a resume follows those steps
  // again. `cause` is what the run would otherwise have ended with.
  const unknownEnd = (cause?: string) => {
    const lost = record()
      .phases.flatMap((p) => p.steps)
      .filter((step) => step.state === "unknown");
    if (!lost.length) return undefined;
    const names = lost.map((step) => `"${step.title}" (${step.id})`).join(", ");
    return end({
      state: "unknown",
      failure: `No confirmed end for ${names}; resume the run once their agents can be reached.${cause ? ` ${cause}` : ""}`,
    });
  };

  let onAbort: (() => void) | undefined;
  try {
    // `before` is read once, before the script's first host call. An engine resuming a run that
    // already made one, or a run accepted by an engine that did not compare, reads none: it would
    // compare against a state the run's own work may have changed.
    if (
      !has("workspace.status") &&
      !entries.some(
        (e) => e.type === "step.started" || e.type === "external.used",
      )
    )
      write({
        type: "workspace.status",
        when: "before",
        status: workspaceStatus(workspace),
      });
    run.onRecord?.(record());
    if (has("stop.requested")) {
      await stopUnfinished(runner, past, write);
      return unknownEnd() ?? end({ state: "stopped" });
    }

    const input = workflow.input?.safeParse(args);
    if (input && !input.success)
      return end({
        state: "failed",
        failure: `The input does not match meta.input: ${issues(input.error)}`,
      });

    // In-flight starts and fetches are canceled only after the stop is on disk.
    const stopping = new AbortController();
    const aborted = new Promise<void>((done) => {
      onAbort = () => {
        try {
          noteStop();
        } catch {
          // The journal is broken; every later write fails the run with that error.
        } finally {
          stopping.abort();
          done();
        }
      };
      if (signal.aborted) onAbort();
      else signal.addEventListener("abort", onAbort, { once: true });
    });
    // Set when the script asks, at a recorded step, for something other than what the journal
    // holds. Every later host call throws it, so the script cannot catch its way past it.
    let refused: ResumeRefused | undefined;
    const guard = () => {
      if (refused) throw refused;
      if (signal.aborted) throw new RunStopped();
    };
    // Each step's id is its position among host calls in its own scope: the body is one scope, and
    // job i of the parallel() at position p is scope "p.i.". Completion order never changes an id.
    type Scope = { prefix: string; calls: number; group?: string };
    const scopes = new AsyncLocalStorage<Scope>();
    const root: Scope = { prefix: "", calls: 0 };
    const position = () => {
      const scope = scopes.getStore() ?? root;
      scope.calls += 1;
      return { id: `${scope.prefix}${scope.calls}`, group: scope.group };
    };
    let phase: string | undefined;
    const started = (
      id: string,
      kind: "agent" | "command",
      title: string,
      group?: string,
      request?: string,
      admission?: Entry<"step.started">["admission"],
    ) =>
      write({
        type: "step.started",
        id,
        kind,
        title,
        phase: phase ?? DEFAULT_PHASE,
        ...(group ? { group } : {}),
        ...(request ? { request } : {}),
        ...(admission ? { admission } : {}),
      });

    let active = 0;
    const queue: (() => void)[] = [];
    const slot = async () => {
      while (active >= limits.concurrentAgents)
        await new Promise<void>((wake) => queue.push(wake));
      active += 1;
    };
    const free = () => {
      active -= 1;
      queue.shift()?.();
    };

    // Every step call still in flight. The run's end is chosen only after all of them settle, so no
    // step is left without its end and nothing is written after `run.ended`.
    const inFlight = new Set<Promise<unknown>>();
    const tracked =
      <A extends unknown[], R>(call: (...args: A) => Promise<R>) =>
      (...args: A) => {
        const step = call(...args);
        inFlight.add(step);
        const settled = () => inFlight.delete(step);
        step.then(settled, settled);
        return step;
      };
    const settle = async () => {
      while (inFlight.size) await Promise.allSettled([...inFlight]);
    };
    // What a script hands in reaches journal entries and requests as text.
    const text = (value: unknown) =>
      value === undefined ? undefined : String(value);

    let replayCalls = 0;
    const agent = async (prompt: string, opts: AgentOptions = {}) => {
      const title = text(opts.label) ?? "agent";
      const { id, group } = position();
      guard();
      replayCalls += 1;
      const request: AgentRequest = {
        requestId: requestId(run.runId, id),
        title,
        phase,
        prompt: String(prompt),
        output: opts.schema,
        agent: text(opts.agent),
        model: text(opts.model),
        effort: text(opts.effort),
        workspace,
        directory,
        timeoutMs: AGENT_TIMEOUT_MS,
      };
      const digest = sha256(
        canonical({
          title,
          phase,
          prompt: request.prompt,
          output: opts.schema,
          agent: request.agent,
          model: request.model,
          effort: request.effort,
          workspace,
        }),
      );
      const before = past.get(id);
      if (before && before.started.request !== digest) {
        refused ??= new ResumeRefused(
          `step ${id} ("${title}") asks for something other than what this run recorded there; the script or its inputs changed`,
        );
        throw refused;
      }
      // An `unknown` end is followed again: waited on when attached, else started again under the
      // same request id, which the runner makes safe.
      if (before?.ended && before.ended.state !== "unknown")
        return answer(title, before.ended, opts.schema);
      const overLimit = () => {
        if (!before) started(id, "agent", title, group, digest, "refused");
        const failure = callLimitFailure;
        write({ type: "step.ended", id, state: "failed", failure });
        return answer(title, { state: "failed", failure }, opts.schema);
      };
      // The old host wrote refusals before awaiting any slots. A crash between the two
      // writes left no way to tell that intent from a start that had yet to reach the runner.
      // Only those ambiguous old intents fall back to the old replay order.
      if (
        legacyPending.has(id) &&
        replayCalls <= limits.agentCalls &&
        admitted.size < limits.agentCalls
      )
        admitted.add(id);
      if (before ? !admitted.has(id) : admitted.size >= limits.agentCalls)
        return overLimit();

      await slot();
      let result: AgentResult;
      try {
        guard();
        if (!before) {
          if (admitted.size >= limits.agentCalls) return overLimit();
          started(id, "agent", title, group, digest, "admitted");
          admitted.add(id);
        }
        result = await follow(id, request, before?.attached?.handle);
      } finally {
        free();
      }
      const reply =
        result.outcome === "succeeded"
          ? readReply(result.body, opts.schema)
          : null;
      if (result.outcome === "succeeded" && reply?.ok) {
        const { body, model, usage, web } = result;
        write({
          type: "step.ended",
          id,
          state: "done",
          body,
          model,
          usage,
          web,
        });
        return reply.value;
      }
      const failure =
        reply?.ok === false
          ? reply.failure
          : result.outcome === "failed" || result.outcome === "unknown"
            ? result.reason
            : undefined;
      const state =
        result.outcome === "unknown" || result.outcome === "stopped"
          ? result.outcome
          : "failed";
      write({ type: "step.ended", id, state, failure });
      if (signal.aborted) throw new RunStopped();
      return answer(title, { state, failure }, opts.schema);
    };

    /** Starts the request unless it has a handle already, then waits for its end. */
    const follow = async (
      id: string,
      request: AgentRequest,
      handle?: AgentHandle,
    ): Promise<AgentResult> => {
      try {
        if (!handle) {
          const launched = await runner.start(request, stopping.signal);
          write({
            type: "step.attached",
            id,
            handle: launched.handle,
            launched: launched.launched,
            ...(launched.notApplied ? { notApplied: launched.notApplied } : {}),
          });
          handle = launched.handle;
        }
        const ended = await Promise.race([
          runner.wait(handle, signal),
          aborted,
        ]);
        if (!signal.aborted) return ended as AgentResult;
        noteStop();
        return (await runner.stop(handle)).confirmed
          ? { outcome: "stopped" }
          : {
              outcome: "unknown",
              reason: "Asked to stop; the runner could not confirm it stopped.",
            };
      } catch (error) {
        // Nothing was attached, so a resumed run asks the runner again under the same request id.
        if (error instanceof StartUnconfirmed)
          return { outcome: "unknown", reason: error.message };
        return { outcome: "failed", reason: message(error) };
      }
    };

    const parallel = async <T>(
      jobs: (() => Promise<T>)[],
      opts: { minOk?: number | "all" } = {},
    ) => {
      if (!Array.isArray(jobs) || jobs.some((job) => typeof job !== "function"))
        throw new TypeError(
          "parallel() takes an array of functions, such as () => agent(...)",
        );
      const need =
        opts.minOk === undefined ? 0 : requiredOk(opts.minOk, jobs.length);
      const { id } = position();
      const settled = await Promise.allSettled(
        jobs.map((job, i) =>
          scopes.run(
            { prefix: `${id}.${i + 1}.`, calls: 0, group: id },
            async () => job(),
          ),
        ),
      );
      guard();
      const results = settled.map((s) =>
        s.status === "fulfilled" ? s.value : null,
      );
      const ok = results.filter((value) => value !== null).length;
      if (ok < need)
        throw new Error(
          `parallel(): ${ok} of ${jobs.length} ok; minOk ${JSON.stringify(opts.minOk)} needs ${need}`,
        );
      return results;
    };

    const external = (call: "exec" | "fetch") => {
      if (!has("external.used", (e) => e.call === call))
        write({ type: "external.used", call });
    };

    const exec = async (command: string | string[], opts: ExecOptions = {}) => {
      const shown = Array.isArray(command)
        ? command.join(" ")
        : String(command);
      const { id, group } = position();
      guard();
      external("exec");
      started(id, "command", text(opts.label) ?? shown.slice(0, 40), group);
      let result: ExecResult;
      try {
        result = await (run.exec ?? runCommand)(
          command,
          { ...opts, cwd: resolve(workspace, opts.cwd ?? ".") },
          signal,
        );
      } catch (error) {
        write({
          type: "step.ended",
          id,
          state: signal.aborted ? "stopped" : "failed",
          failure: message(error),
        });
        throw signal.aborted ? new RunStopped() : error;
      }
      if (signal.aborted) {
        write({ type: "step.ended", id, state: "stopped" });
        throw new RunStopped();
      }
      const failure = result.timedOut
        ? `timed out after ${opts.timeout ?? EXEC_TIMEOUT_S}s`
        : result.exitCode === -1
          ? `ended without an exit code: ${result.stderr.slice(0, 200)}`
          : result.exitCode !== 0
            ? `exited with code ${result.exitCode}`
            : undefined;
      write({
        type: "step.ended",
        id,
        state: failure ? "failed" : "done",
        failure,
      });
      return result;
    };

    const fetchOf = run.fetch ?? globalThis.fetch;
    const host: WorkflowHost = {
      args,
      agent: tracked(agent),
      parallel,
      phase: (title) => {
        phase = String(title);
        if (!has("phase.opened", (e) => e.title === phase))
          write({ type: "phase.opened", title: phase });
      },
      log: (line) => run.onLog?.(String(line)),
      exec: tracked(exec),
      fetch: (async (...[input, init]: Parameters<typeof fetch>) => {
        guard();
        external("fetch");
        const callerSignal =
          init?.signal === undefined && input instanceof Request
            ? input.signal
            : init?.signal;
        const fetchSignal = callerSignal
          ? AbortSignal.any([stopping.signal, callerSignal])
          : stopping.signal;
        const fetchInit = Object.create(
          init ? Object.getPrototypeOf(init) : null,
          {
            ...(init ? Object.getOwnPropertyDescriptors(init) : {}),
            signal: { value: fetchSignal, enumerable: true },
          },
        );
        const response = await Promise.race([
          fetchOf(input, fetchInit),
          aborted,
        ]);
        if (response === undefined) throw new RunStopped();
        return response;
      }) as typeof fetch,
    };

    let thrown: string | undefined;
    try {
      files = resultFiles(await scopes.run(root, () => workflow.run(host)));
    } catch (error) {
      const line = scriptLine(error, workflow.file);
      thrown = `${message(error)}${line ? ` (line ${line})` : ""}`;
    }
    await settle();
    if (refused) throw refused;
    const lost = unknownEnd(thrown && `The script then failed: ${thrown}`);
    if (lost) return lost;
    if (signal.aborted) return end({ state: "stopped" });
    if (thrown !== undefined) return end({ state: "failed", failure: thrown });

    // Named and hashed before the first file is written, so a resumed run writes the same files.
    const declared = declare(files);
    const earlier = entries.find((e) => e.type === "result.declared");
    if (!earlier) write({ type: "result.declared", files: declared });
    else if (canonical(earlier.files) !== canonical(declared))
      return end({
        state: "failed",
        failure:
          "The script returned other result files than this run declared before; it does not give the same result when run again.",
      });
    writeResultFiles(directory, files);
    return end({ state: "passed", files: files.map((f) => f.filename) });
  } finally {
    if (onAbort) signal.removeEventListener("abort", onAbort);
    await runner.close();
  }
}

/**
 * A resumed run whose journal says it was asked to stop starts nothing: it stops the agents that
 * were started and not confirmed ended. The run ends stopped only if every one confirmed it.
 */
async function stopUnfinished(
  runner: AgentRunner,
  past: Map<string, Past>,
  write: (event: JournalEvent) => void,
) {
  for (const [id, { attached, ended }] of past) {
    if (ended && ended.state !== "unknown") continue;
    if (!attached) {
      // Starting is not allowed after the stop, so nothing here can find out whether it started.
      if (!ended)
        write({
          type: "step.ended",
          id,
          state: "unknown",
          failure:
            "The run was stopped while this agent's start was unconfirmed, so it is not started again. If Orca has an agent for this step, stop it there.",
        });
      continue;
    }
    const { confirmed } = await runner.stop(attached.handle);
    write(
      confirmed
        ? { type: "step.ended", id, state: "stopped" }
        : {
            type: "step.ended",
            id,
            state: "unknown",
            failure: "Asked to stop; the runner could not confirm it stopped.",
          },
    );
  }
}

/** What the script gets back from an ended agent step: its reply, or the failure it ended with. */
function answer(
  title: string,
  ended: { state: string; body?: string; failure?: string },
  schema?: Record<string, unknown>,
) {
  if (ended.state === "done") {
    const reply = readReply(ended.body ?? "", schema);
    if (reply.ok) return reply.value;
    throw new Error(`agent "${title}" failed: ${reply.failure}`);
  }
  throw new Error(
    `agent "${title}" ${ended.state === "stopped" ? "was stopped" : `failed: ${ended.failure}`}`,
  );
}

function sha256(content: string | Buffer) {
  return createHash("sha256").update(content).digest("hex");
}

/** JSON with object keys sorted, so equal values give equal text. */
function canonical(value: unknown) {
  return JSON.stringify(value, (_, v) =>
    v && typeof v === "object" && !Array.isArray(v)
      ? Object.fromEntries(
          Object.entries(v).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)),
        )
      : v,
  );
}

type LoadedWorkflow = {
  file: string;
  meta: WorkflowMeta;
  digest: string;
  input?: z.ZodType;
  run(host: WorkflowHost): Promise<unknown>;
};

/** Reads `meta` without running anything, then compiles the body. */
function loadWorkflow(file: string): LoadedWorkflow {
  const source = readFileSync(file, "utf8");
  let read: ReturnType<typeof readMeta>;
  try {
    read = readMeta(source);
  } catch (error) {
    if (!(error instanceof MetaRefused)) throw error;
    throw new WorkflowRefused(
      error.line === undefined
        ? `${file} ${error.message}`
        : `${file}:${error.line}: ${error.message}`,
    );
  }
  const parsed = MetaSchema.safeParse(read.meta);
  if (!parsed.success)
    throw new WorkflowRefused(`${file}: meta ${issues(parsed.error)}`);
  let input: z.ZodType | undefined;
  try {
    input = parsed.data.input && z.fromJSONSchema(parsed.data.input);
  } catch (error) {
    throw new WorkflowRefused(
      `${file}: meta.input is not a JSON Schema this host can check: ${message(error)}`,
    );
  }

  const body = `${source.slice(0, read.exportAt)}      ${source.slice(read.exportAt + "export".length)}`;
  // The host's names are parameters of an outer function, so a script that declares one of those
  // names shadows it. The header shares the body's first line, so stack lines are the file's own
  // lines.
  const params = hostNames.join(", ");
  let compiled: (...values: unknown[]) => Promise<unknown>;
  try {
    compiled = new Script(
      `(async function (${params}) { return (async () => {${body}\n})(); })`,
      { filename: file },
    ).runInThisContext();
  } catch (error) {
    throw new WorkflowRefused(`${file} does not compile: ${message(error)}`);
  }
  return {
    file,
    meta: parsed.data,
    digest: sha256(source),
    input,
    run: (host) => compiled(...hostNames.map((name) => host[name])),
  };
}

function readReply(
  body: string,
  schema?: Record<string, unknown>,
): { ok: true; value: unknown } | { ok: false; failure: string } {
  if (!schema) return { ok: true, value: body };
  let value: unknown;
  try {
    value = JSON.parse(body);
  } catch {
    return {
      ok: false,
      failure: `The reply is not JSON: ${body.slice(0, 120)}`,
    };
  }
  try {
    const checked = z.fromJSONSchema(schema).safeParse(value);
    return checked.success
      ? { ok: true, value: checked.data }
      : {
          ok: false,
          failure: `The reply does not match its schema: ${issues(checked.error)}`,
        };
  } catch (error) {
    return {
      ok: false,
      failure: `The schema cannot be checked: ${message(error)}`,
    };
  }
}

function requiredOk(minOk: unknown, total: number) {
  if (minOk === "all") return total;
  if (typeof minOk === "number" && Number.isInteger(minOk) && minOk >= 0)
    return minOk;
  if (typeof minOk === "number" && minOk > 0 && minOk < 1)
    return Math.ceil(minOk * total - 1e-9);
  throw new TypeError(
    `parallel(): minOk must be a whole number, a fraction below 1, or "all"; got ${JSON.stringify(minOk)}`,
  );
}

/** A UUID (version 8) that only the run id and the step's position decide. */
function requestId(runId: string, stepId: string) {
  const hex = createHash("sha256").update(`${runId}/${stepId}`).digest("hex");
  const variant = (8 | (Number.parseInt(hex.slice(16, 17), 16) & 3)).toString(
    16,
  );
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-8${hex.slice(13, 16)}-${variant}${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

function runCommand(
  command: string | string[],
  options: ExecOptions & { cwd: string },
  signal: AbortSignal,
): Promise<ExecResult> {
  const [program = "", ...rest] = Array.isArray(command)
    ? command
    : ["/bin/sh", "-c", command];
  return new Promise((done) => {
    let stdout = "";
    let stderr = "";
    let timedOut = false;
    const child = spawn(program, rest, {
      cwd: options.cwd,
      env: { ...process.env, ...options.env },
      stdio: [options.input === undefined ? "ignore" : "pipe", "pipe", "pipe"],
    });
    const kill = () => child.kill("SIGKILL");
    const timer = setTimeout(
      () => {
        timedOut = true;
        kill();
      },
      (options.timeout ?? EXEC_TIMEOUT_S) * 1000,
    );
    signal.addEventListener("abort", kill, { once: true });
    const finish = (exitCode: number | null) => {
      clearTimeout(timer);
      signal.removeEventListener("abort", kill);
      done({ stdout, stderr, exitCode: exitCode ?? -1, timedOut });
    };
    child.stdout
      ?.setEncoding("utf8")
      .on("data", (chunk: string) => (stdout += chunk));
    child.stderr
      ?.setEncoding("utf8")
      .on("data", (chunk: string) => (stderr += chunk));
    child.on("error", (error) => {
      stderr += error.message;
      if (child.pid === undefined) finish(null);
    });
    child.on("close", finish);
    child.stdin?.end(options.input);
  });
}

function scriptLine(error: unknown, file: string) {
  const frame = String((error as Error)?.stack ?? "")
    .split("\n")
    .find((line) => line.includes(`${file}:`));
  return frame?.match(/:(\d+):\d+\)?$/)?.[1];
}

function issues(error: z.ZodError) {
  return error.issues
    .map((i) => `${i.path.length ? `${i.path.join(".")}: ` : ""}${i.message}`)
    .join("; ");
}

function message(error: unknown) {
  return error instanceof Error ? error.message : String(error);
}
