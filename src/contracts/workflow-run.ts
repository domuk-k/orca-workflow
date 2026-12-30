import { z } from "zod";
import { RunRecordSchema } from "../workflow/record";

/**
 * What the panel asks about one workspace workflow, and what it gets back. A workflow is a script
 * in the focused workspace; a run of it is a folder holding the run's journal, and everything the
 * panel shows of a run is read from that journal.
 */
const selection = { workflowId: z.string().min(1).max(2048) };
// The sha256 of the script's bytes. A start names the revision the person looked at and allowed.
const revision = z.string().regex(/^[a-f0-9]{64}$/);
const run = { ...selection, runId: z.uuid() };

export const WorkflowRunRequestSchema = z.discriminatedUnion("kind", [
  z.strictObject({ kind: z.literal("describe"), ...selection }),
  z.strictObject({
    kind: z.literal("start"),
    ...run,
    revision,
    // `live` runs every agent as an Orca worker. `replay` answers them from a test case's recorded
    // replies: no Orca, no model, no cost.
    mode: z.enum(["live", "replay"]),
    // The test case a replay answers from; a live run may borrow a case's input by naming it.
    caseName: z.string().min(1).max(200).optional(),
    // The input to run with; absent runs the named case's own.
    args: z.unknown().optional(),
  }),
  z.strictObject({ kind: z.literal("inspect"), ...run }),
  // Asks the engine to stop; the reply may still show the run running.
  z.strictObject({ kind: z.literal("stop"), ...run }),
  // Continues a run whose engine is gone. Refused when the reply's `resume.possible` is false,
  // unless `resume.forcible` is true and `force` is given: then the run goes on in a new shared
  // workspace, and its later agents are told the earlier agents' files are gone.
  z.strictObject({
    kind: z.literal("resume"),
    ...run,
    force: z.boolean().optional(),
  }),
  // Removes the workspace a live run left in Orca, with the files agents wrote there. `force` is
  // needed for a run that ended `unknown`, because cleaning it rules out resuming it.
  z.strictObject({
    kind: z.literal("clean"),
    ...run,
    force: z.boolean().optional(),
  }),
  // Copies a run's result files into `.odw/results/<workflow>-<first 8 of run id>/` of the
  // workspace the run was started from, never replacing a file already there. Only for a run that
  // ended. The run's journal and record are not touched.
  z.strictObject({ kind: z.literal("export"), ...run }),
  // The workflows this workspace has runs of whose script is no longer in the workspace. It reads
  // every workflow folder in the store, so ask on demand, not on a poll.
  z.strictObject({ kind: z.literal("unlisted") }),
]);
export type WorkflowRunRequest = z.infer<typeof WorkflowRunRequestSchema>;

const summary = z.object({
  id: z.uuid(),
  mode: z.enum(["live", "replay"]),
  caseName: z.string().optional(),
  createdAt: z.number(),
  state: RunRecordSchema.shape.state,
  test: RunRecordSchema.shape.test,
  // Who is writing the run. `interrupted`: the journal has no end and no engine process holds it,
  // so the engine died or was killed; the record's own state still says `running`.
  engine: z.enum(["running", "interrupted", "ended"]),
});

const resultFile = {
  filename: z.string(),
  format: z.enum(["markdown", "json"]),
  size: z.number().int().nonnegative(),
};

const outlineStep = z.object({
  kind: z.enum(["agent", "command"]),
  // Null when the label is built at run time in a way the checker cannot read.
  label: z.string().nullable(),
  line: z.number(),
  parallel: z.boolean(),
  repeated: z.boolean(),
  hasSchema: z.boolean(),
});

const exportedFile = z.discriminatedUnion("outcome", [
  // Written now; `size` in bytes.
  z.object({
    filename: z.string(),
    outcome: z.literal("written"),
    size: z.number().int().nonnegative(),
  }),
  // A file of that name was already in the folder, and was left as it is.
  z.object({ filename: z.string(), outcome: z.literal("present") }),
  // Not written; `reason` is for the person.
  z.object({
    filename: z.string(),
    outcome: z.literal("refused"),
    reason: z.string(),
  }),
]);

export const WorkflowRunReplySchema = z.discriminatedUnion("kind", [
  // The request could not be served; `message` is for the person.
  z.object({ kind: z.literal("unavailable"), message: z.string() }),
  z.object({
    kind: z.literal("definition"),
    revision,
    name: z.string(),
    description: z.string().optional(),
    // JSON Schema of the run's input, from the script's `meta.input`.
    input: z.record(z.string(), z.unknown()).optional(),
    cases: z.array(
      z.object({ name: z.string().min(1).max(200), args: z.unknown() }),
    ),
    recent: z.array(summary),
    // Whether a live run can start now, and why not.
    live: z.object({ available: z.boolean(), reason: z.string().optional() }),
    // The script read without running it: its phases and call sites, and what the checker found.
    outline: z.object({
      phases: z.array(
        z.object({
          title: z.string(),
          line: z.number(),
          steps: z.array(outlineStep),
        }),
      ),
    }),
    findings: z.array(
      z.object({
        severity: z.enum(["error", "warning"]),
        rule: z.string(),
        line: z.number(),
        column: z.number(),
        message: z.string(),
        fix: z.string(),
      }),
    ),
    // False for a script that calls `exec` or `fetch`: a run of it that dies cannot be continued.
    resumable: z.boolean(),
    // The script's `exec` and `fetch` call sites, with calls into helpers followed. A test run
    // answers agents from recorded replies but runs these for real.
    blockers: z.array(
      z.object({
        line: z.number(),
        column: z.number(),
        call: z.enum(["exec", "fetch"]),
      }),
    ),
  }),
  z.object({
    kind: z.literal("run"),
    run: summary.extend({
      revision,
      record: RunRecordSchema,
      resume: z.object({
        possible: z.boolean(),
        reason: z.string().optional(),
        // Refused only because the run's shared workspace was removed (`removed` or `gone`); a
        // resume request with `force` goes on.
        forcible: z.literal(true).optional(),
      }),
      stopRequested: z.boolean(),
      // The workspace a live run's sessions and shared files are in. Absent for a replay and for a
      // run that has not made one yet. `removed`: removed through the panel or the script. `gone`:
      // not removed there, and its folder is missing, so what it held is unknown.
      workspace: z
        .object({
          path: z.string(),
          state: z.enum(["kept", "removed", "gone"]),
          // After a `clean`: files that went with it, as `git status --short` lines.
          discarded: z.array(z.string()).optional(),
          detail: z.string().optional(),
        })
        .optional(),
      // The result files, with their contents and sizes in bytes. A file over the preview limit
      // comes without its content, marked `omitted`. Empty until the run passes.
      files: z.array(
        z.union([
          z.object({ ...resultFile, content: z.string() }),
          z.object({ ...resultFile, omitted: z.literal("too-large") }),
        ]),
      ),
    }),
  }),
  z.object({
    kind: z.literal("exported"),
    // The folder the files are in, relative to the workspace, with `/` between its parts.
    folder: z.string(),
    files: z.array(exportedFile),
  }),
  z.object({
    kind: z.literal("unlisted"),
    workflows: z.array(
      z.object({
        workflowId: z.string(),
        // The script's meta name, as its newest run recorded it.
        name: z.string().optional(),
        // As `describe` lists recent runs: newest first, at most 20. Each can be inspected,
        // exported and cleaned under this `workflowId`; none can be started or resumed.
        runs: z.array(summary),
      }),
    ),
  }),
]);
export type WorkflowRunReply = z.infer<typeof WorkflowRunReplySchema>;
export type WorkflowDefinition = Extract<
  WorkflowRunReply,
  { kind: "definition" }
>;
export type WorkflowRun = Extract<WorkflowRunReply, { kind: "run" }>["run"];
export type WorkflowRunSummary = z.infer<typeof summary>;
export type WorkflowRunFile = WorkflowRun["files"][number];
/** A result file that came with its content, the only kind the panel can show or save. */
export type PreviewedRunFile = Extract<WorkflowRunFile, { content: string }>;
