import { z } from "zod";

/** Tokens one agent call was billed for, as its CLI reported them. */
export const UsageSchema = z.object({
  inputTokens: z.number().nonnegative(),
  outputTokens: z.number().nonnegative(),
  cacheReadTokens: z.number().nonnegative(),
});
export type Usage = z.infer<typeof UsageSchema>;

const stepState = z.enum([
  "running",
  "done",
  "failed",
  "stopped",
  // Its end could not be confirmed. A person decides what happens next.
  "unknown",
]);

const stepRecord = z.object({
  // The step's position among the run's host calls, so a rerun of the same script names it the same.
  id: z.string(),
  kind: z.enum(["agent", "command"]),
  title: z.string(),
  state: stepState,
  // Steps started by one `parallel` call share this.
  group: z.string().optional(),
  // Unix epoch milliseconds.
  startedAt: z.number(),
  endedAt: z.number().optional(),
  // An agent step's way back to its agent after the engine restarts.
  handle: z.record(z.string(), z.string()).optional(),
  failure: z.string().optional(),
  // What was actually launched for an agent step, known once the agent has started.
  agent: z.string().optional(),
  model: z.string().optional(),
  effort: z.string().optional(),
  // Parts of the script's request the runner could not apply.
  notApplied: z.array(z.string()).optional(),
  usage: UsageSchema.optional(),
  web: z
    .object({ searches: z.array(z.string()), opened: z.array(z.string()) })
    .optional(),
});

const phaseRecord = z.object({
  title: z.string(),
  steps: z.array(stepRecord),
});

/** One run as the panel draws it. It is rebuilt from the run's journal and never stored. */
export const RunRecordSchema = z.object({
  id: z.uuid(),
  workflow: z.object({ name: z.string(), digest: z.string() }),
  inputs: z.unknown(),
  // The run's own folder, where its journal is; result files land in `files/`.
  directory: z.string(),
  createdAt: z.number(),
  endedAt: z.number().optional(),
  state: z.enum(["running", "passed", "failed", "stopped", "unknown"]),
  phases: z.array(phaseRecord),
  // Why the run failed, in words a person can act on.
  failure: z.string().optional(),
  // Names of the result files the script handed over.
  files: z.array(z.string()),
  test: z
    .object({ passed: z.boolean(), message: z.string().optional() })
    .optional(),
  // What changed in the workspace the run was started from, by its git status read when the run
  // was accepted and again when it ended. `none`: no comparison is recorded, as for a run that has
  // not ended or one written before the engine compared. `failed`: a status could not be read.
  workspaceChanges: z.discriminatedUnion("state", [
    z.object({ state: z.literal("none") }),
    z.object({ state: z.literal("failed"), reason: z.string() }),
    z.object({
      state: z.literal("compared"),
      // Each path whose status line differs; `before` or `after` is absent where it had none.
      files: z.array(
        z.object({
          path: z.string(),
          before: z.string().optional(),
          after: z.string().optional(),
        }),
      ),
    }),
  ]),
});

export type RunRecord = z.infer<typeof RunRecordSchema>;
export type PhaseRecord = RunRecord["phases"][number];
export type StepRecord = PhaseRecord["steps"][number];
export type WorkspaceChanges = RunRecord["workspaceChanges"];
