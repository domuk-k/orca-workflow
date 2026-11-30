/**
 * What a workflow script may use. A workflow is one file: `export const meta = { … }` first, then
 * a body that runs top to bottom with these names in scope and ends with a top-level `return`.
 * The host injects exactly these names; the checker refuses a call to any other host function.
 */
export const hostNames = [
  "args",
  "agent",
  "parallel",
  "phase",
  "log",
  "exec",
  "fetch",
] as const;

type JsonSchema = Record<string, unknown>;

/** A pure literal: the host reads it without running the script. */
export type WorkflowMeta = {
  name: string;
  description?: string;
  /** JSON Schema of the run's input object. The panel builds its form from it. */
  input?: JsonSchema;
};

export type AgentOptions = {
  /** Names the step in the run record and in recorded test replies. */
  label?: string;
  /** The reply must be JSON that satisfies this. The call then resolves to the parsed value. */
  schema?: JsonSchema;
  /** An Orca agent id, model and effort. Absent, the agent runs on what the person set in Orca. */
  agent?: string;
  model?: string;
  effort?: string;
};

export type ExecOptions = {
  label?: string;
  /** Text for the command's standard input. */
  input?: string;
  env?: Record<string, string>;
  cwd?: string;
  /** Seconds. */
  timeout?: number;
};

export type ExecResult = {
  stdout: string;
  stderr: string;
  exitCode: number;
  timedOut: boolean;
};

export type WorkflowHost = {
  /** The run's input, already checked against `meta.input`. */
  args: unknown;
  /** One agent, run to its reply. With `schema` the reply is the parsed value, else its text. */
  agent(prompt: string, options?: AgentOptions): Promise<unknown>;
  /**
   * Runs the jobs side by side and waits for all of them. A job that fails leaves `null` in its
   * place; `minOk` makes the call itself fail when fewer than that many succeeded.
   */
  parallel<T>(
    jobs: (() => Promise<T>)[],
    options?: { minOk?: number | "all" },
  ): Promise<(T | null)[]>;
  /** Groups the steps that follow under this title. */
  phase(title: string): void;
  log(message: unknown): void;
  /** Runs a command on this machine. A string goes through the shell; an array does not. */
  exec(command: string | string[], options?: ExecOptions): Promise<ExecResult>;
  fetch: typeof fetch;
};
