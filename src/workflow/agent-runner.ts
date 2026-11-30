import type { Usage } from "./record";

export type AgentRequest = {
  /**
   * A UUID. The same id names the same request: sending it again never starts a second agent, in
   * this engine process or in a later one that resumes the run.
   */
  requestId: string;
  title: string;
  /** The phase the script was in when it asked. Recorded test replies can match on it. */
  phase?: string;
  prompt: string;
  /** JSON Schema the reply has to satisfy. The runner words the instruction; the caller checks it. */
  output?: Record<string, unknown>;
  agent?: string;
  model?: string;
  effort?: string;
  /**
   * The workspace the run was started from. The Orca runner starts agents in the run's own child
   * workspace instead, but keeps this in each start's fingerprint, so starts noted earlier match.
   */
  workspace: string;
  /** The run's own folder. The Orca runner writes the agent's spec file in it. */
  directory: string;
  timeoutMs: number;
};

/** What a runner needs to find its agent again. Kept in the journal, so it is plain JSON. */
export type AgentHandle = Record<string, string>;

export type AgentStarted = {
  handle: AgentHandle;
  /** What was actually launched. It can differ from the request, which may name no agent at all. */
  launched: { agent: string; model?: string; effort?: string };
  /** Parts of the request the runner could not apply, in words a person reads in the run record. */
  notApplied?: string[];
};

export type AgentResult =
  | {
      outcome: "succeeded";
      /** The reply as the agent sent it. */
      body: string;
      model?: string;
      usage?: Usage;
      /** Searches and pages the agent's own record shows, not what its reply claims. */
      web?: { searches: string[]; opened: string[] };
    }
  | { outcome: "failed"; reason: string }
  | { outcome: "stopped" }
  /**
   * Nothing confirms how the agent ended. It is never started again on its own. A runner that
   * cannot reach its agents (Orca is not running) answers this, never "failed".
   */
  | { outcome: "unknown"; reason: string };

/**
 * Thrown by `start` when the runner cannot tell whether the agent started: the request went out,
 * or may have, and nothing confirms what it made. The step ends `unknown` with this message, and
 * a resumed run calls `start` again with the same request id, which may then find the agent.
 */
export class StartUnconfirmed extends Error {}

/**
 * A runner's own durable notes, kept by the engine in the run's journal. `note` returns only after
 * the line is on disk. A runner made again for a resumed run gets back every note its predecessor
 * wrote, in order, and from them alone finds its agents and their reports again.
 *
 * The rule a runner keeps with it: note first, then act. Note the intent before anything that
 * creates something outside the engine, note what came back as soon as it comes back, and note a
 * report before telling its source the report was handled.
 */
export type RunnerNotebook = {
  readonly notes: readonly Record<string, unknown>[];
  note(entry: Record<string, unknown>): void;
};

/** Runs one agent to its reply. The engine knows agents only through this. */
export interface AgentRunner {
  /**
   * Rejects with `StartUnconfirmed` when it cannot say whether the agent started. That includes
   * `signal` aborting while the start is still out: the caller gave up waiting, and nothing
   * confirms what the request made.
   */
  start(request: AgentRequest, signal: AbortSignal): Promise<AgentStarted>;
  /**
   * Resolves when the agent has reported, stopped, or can no longer be followed. It may be called
   * again for the same handle, also by a later engine process, and then gives the same result.
   */
  wait(handle: AgentHandle, signal: AbortSignal): Promise<AgentResult>;
  /** `confirmed` is false when the runner asked for the stop but has no proof it happened. */
  stop(handle: AgentHandle): Promise<{ confirmed: boolean }>;
  /** Releases what the runner holds open. Agents already started keep running. */
  close(): Promise<void>;
}
