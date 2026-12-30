import { existsSync } from "node:fs";
import type { JournalEntry } from "./journal";
import { type Released, releaseBranch, releaseWorkspace } from "./orca-runner";
import type { RunState } from "./run-state";
import { type Cleaned, readCleaned, writeCleaned } from "./run-store";

/**
 * The child workspace a live run's agents share, from its name to its removal. The runner makes
 * or finds it through Orca and notes where it is (orca-runner.ts); everything after that is here.
 * It outlives the run until a person removes it, through the panel or the CLI, which leave
 * `cleaned.json` behind, or in Orca itself, which leaves no trace but a missing folder.
 */

/** The workspace's name: the same on every resume, since it names the run. */
export function groupName(workflowName: string, runId: string) {
  const slug = workflowName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
  return `wf-${slug || "run"}-${runId.slice(0, 8)}`;
}

/**
 * `kept`: it is there. `removed`: a person removed it through this product. `gone`: it was not
 * removed here and its folder is missing, so it went some other way and what it held is unknown.
 */
export type RunWorkspace = {
  path: string;
  branch?: string;
  /** The `at` of the journal's note of it, which tells it from a workspace made again later. */
  noted: number;
  state: "kept" | "removed" | "gone";
} & Omit<Cleaned, "noted">;

/**
 * Asks the folder, not Orca: observed, the workspaces removed here have no folder and the kept ones
 * do. Not yet observed: whether a workspace deleted from Orca's own screen always loses its folder.
 * If it does not, this is the one place to ask Orca's list instead.
 */
const missing = (path: string) => !existsSync(path);

/** The workspace the run's runner noted last, or undefined for a run that made none. */
export function readRunWorkspace(
  runFolder: string,
  entries: readonly JournalEntry[],
): RunWorkspace | undefined {
  // This file is the one place the host reads into a runner's notes: here only these two fields.
  const entry = entries
    .flatMap((e) =>
      e.type === "runner.note" && e.note.kind === "workspace" ? [e] : [],
    )
    .at(-1);
  const note = entry?.note;
  if (!entry || typeof note?.path !== "string") return undefined;
  const cleaned = readCleaned(runFolder);
  // A memory that names no workspace was written before the name was kept. It covers the workspace
  // noted before it, not one a later resume made.
  const removed =
    cleaned !== undefined &&
    (cleaned.noted === undefined
      ? cleaned.writtenAt >= entry.at
      : cleaned.noted === entry.at);
  return {
    path: note.path,
    ...(typeof note.branch === "string" ? { branch: note.branch } : {}),
    state: removed ? "removed" : missing(note.path) ? "gone" : "kept",
    ...(removed && cleaned.discarded ? { discarded: cleaned.discarded } : {}),
    ...(removed && cleaned.detail ? { detail: cleaned.detail } : {}),
    noted: entry.at,
  };
}

/**
 * Why a run whose agents were started with no workspace of their own cannot resume, even forced.
 * Only a shell script this version no longer has started such runs, and the runner here places
 * every agent in the run's workspace, so a resume would send the noted starts with other text.
 */
export function ungroupedResumeRefusal(entries: readonly JournalEntry[]) {
  const kinds = new Set(
    entries.flatMap((e) => (e.type === "runner.note" ? [e.note.kind] : [])),
  );
  if (
    kinds.has("start.sending") &&
    !kinds.has("workspace.creating") &&
    !kinds.has("workspace")
  )
    return "This run's agents were started in the workspace it was launched from, by a script this version no longer has, so it cannot be resumed. Its record can still be read; start the workflow again for a new run.";
  return undefined;
}

/**
 * Why the run may not resume as it stands, or undefined: its agents were told they share files a
 * person removed. A forced resume goes on in a new workspace.
 */
export function workspaceResumeRefusal(workspace: RunWorkspace | undefined) {
  if (workspace?.state === "removed")
    return "You removed this run's workspace, with the files its agents wrote there. Resume anyway to go on in a new workspace, where later agents will not find those files.";
  if (workspace?.state === "gone")
    return `This run's workspace ${workspace.path} was removed outside the panel, with the files its agents wrote there. Resume anyway to go on in a new workspace, where later agents will not find those files.`;
  return undefined;
}

export const RUNNING_CLEAN_REFUSAL =
  "The run is still running. Stop it before removing its workspace.";

/** Why a run's shared workspace may not be removed now, or undefined when it may. */
function cleanRefusal(state: RunState, force: boolean) {
  if (state.engine === "running") return RUNNING_CLEAN_REFUSAL;
  if (state.engine === "interrupted" && !force)
    return "The run has not ended and can still be resumed. Removing its workspace needs force.";
  if (state.record.state === "unknown" && !force)
    return "The run ended unknown, and a resume would need the shared files. Removing them needs force.";
  return undefined;
}

const ALREADY_GONE = "It was already gone; what it held is unknown.";

/**
 * With the run's lock held by the caller, removes the workspace through Orca and records the
 * removal. A retry after a crash or a removal in Orca itself may find the folder already gone:
 * nothing is read from the missing folder, and the branch `worktree rm` left is still cleared.
 */
export async function removeRunWorkspace(
  runFolder: string,
  state: RunState,
  options: { orca: string; repo: string; force: boolean; git?: string },
): Promise<
  { refused: string } | { cleaned: Cleaned; branch?: Released["branch"] }
> {
  const { workspace } = state;
  if (!workspace) return { refused: "This run left no workspace to remove." };
  if (workspace.state === "removed") {
    const { writtenAt: _, ...cleaned } = readCleaned(runFolder) ?? {
      writtenAt: 0,
    };
    return { cleaned };
  }
  const refusal = cleanRefusal(state, options.force);
  if (refusal) return { refused: refusal };
  if (workspace.state === "gone") {
    const branch = await releaseBranch({ ...options, workspace });
    const cleaned = { detail: ALREADY_GONE, noted: workspace.noted };
    writeCleaned(runFolder, cleaned);
    return { cleaned, branch: branch.branch };
  }
  const released = await releaseWorkspace({ ...options, workspace });
  if (!released.removed)
    return {
      refused: `Orca did not remove the workspace${released.detail ? `: ${released.detail}` : "."}`,
    };
  const cleaned = {
    noted: workspace.noted,
    ...(released.discarded ? { discarded: released.discarded } : {}),
    ...(released.detail ? { detail: released.detail } : {}),
  };
  writeCleaned(runFolder, cleaned);
  return { cleaned, branch: released.branch };
}
