import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  realpathSync,
  renameSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, join } from "node:path";
import { z } from "zod";
import { readWorkflowFile } from "./workflow-file";

/**
 * Where a run's files are, and what they are called. Under a store root, the runs of one workflow
 * of one workspace share a folder, `workflow-runs/<sha256 of [workspace, workflow id]>/`, which
 * holds a live lock and one folder per run, named by its run id. The journal's two files in a run
 * folder belong to journal.ts; every other name in it is here.
 */

const RUNS = "workflow-runs";

/** The folder of the runs of `workflowId` in `workspace` (a canonical path). */
export const workflowRuns = (
  storeRoot: string,
  workspace: string,
  workflowId: string,
) =>
  join(
    storeRoot,
    RUNS,
    createHash("sha256")
      .update(JSON.stringify([workspace, workflowId]))
      .digest("hex"),
  );

/** The run ids in a workflow's folder, in no order. Other entries are left out. */
export const runIds = (workflowFolder: string) =>
  existsSync(workflowFolder)
    ? readdirSync(workflowFolder).filter((id) => z.uuid().safeParse(id).success)
    : [];

/**
 * The workflow ids with runs started from `workspace` (canonical). A workflow folder's name cannot
 * be turned back into its pair, so each is read: the first launch file that names the pair its
 * folder is keyed by decides the folder. Folders and launch files that cannot be read are skipped.
 * The cost grows with the number of workflow folders in the store, not with their runs.
 */
export function workflowsStartedIn(storeRoot: string, workspace: string) {
  const found: string[] = [];
  let keys: string[];
  try {
    keys = readdirSync(join(storeRoot, RUNS));
  } catch {
    return found;
  }
  for (const key of keys) {
    if (!/^[a-f0-9]{64}$/.test(key)) continue;
    const folder = join(storeRoot, RUNS, key);
    let ids: string[];
    try {
      ids = runIds(folder);
    } catch {
      continue;
    }
    for (const id of ids) {
      let launch: Launch;
      try {
        launch = readLaunch(runFolder(folder, id));
      } catch {
        continue;
      }
      if (
        workflowRuns(storeRoot, launch.workspace, launch.workflowId) !== folder
      )
        continue;
      if (launch.workspace === workspace) found.push(launch.workflowId);
      break;
    }
  }
  return found;
}

export const runFolder = (workflowFolder: string, runId: string) =>
  join(workflowFolder, runId);

/** Whether `folder` is a run folder of `store` (canonical), the only kind an engine accepts. */
export function isRunFolder(store: string, folder: string) {
  const key = basename(dirname(folder));
  try {
    return (
      /^[a-f0-9]{64}$/.test(key) &&
      folder === join(store, RUNS, key, basename(folder)) &&
      realpathSync(folder) === folder
    );
  } catch {
    return false;
  }
}

/** Above the run, in its workflow's folder: one live run per workflow at a time. */
export const liveLock = (runFolder: string) =>
  join(dirname(runFolder), "live.lock");

/** The name of the verified script copy, as the journal's `run.accepted` records it. */
export const SCRIPT_COPY = "workflow.js";
export const scriptCopy = (runFolder: string) => join(runFolder, SCRIPT_COPY);

/** The engine processes' output, appended by each. */
export const engineLog = (runFolder: string) => join(runFolder, "engine.log");

/** The spec text of one agent start, named by its retry key. */
export const specFile = (runFolder: string, retry: string) =>
  join(runFolder, "specs", `${retry}.md`);

/** A result file the run wrote. */
export const resultFile = (runFolder: string, filename: string) =>
  join(runFolder, "files", filename);

/** What the run was started with; see LaunchSchema. */
export const launchFile = (runFolder: string) => join(runFolder, "launch.json");
// A replay's test file as it was at start, so a resume answers from the same replies.
const FIXTURE = "fixture.json";

const common = {
  workflowId: z.string(),
  revision: z.string(),
  // The digest of the start request that wrote this file.
  request: z.string(),
  args: z.unknown().optional(),
  workspace: z.string(),
  createdAt: z.number(),
};
/** What the run was started with, written before the engine is started and read by every engine. */
const LaunchSchema = z.discriminatedUnion("mode", [
  z.object({
    mode: z.literal("live"),
    ...common,
    caseName: z.string().optional(),
    orca: z.string(),
    group: z.string(),
  }),
  z.object({ mode: z.literal("replay"), ...common, caseName: z.string() }),
]);
export type Launch = z.infer<typeof LaunchSchema>;

/** Read without following a link and with a size cap: the walk over the store reads many of these. */
export const readLaunch = (runFolder: string): Launch =>
  LaunchSchema.parse(JSON.parse(readWorkflowFile(launchFile(runFolder))));

/**
 * Fills a run folder for its first engine: the script copy, a replay's test file, then the launch
 * file, written last and whole, so an engine that finds it finds everything it needs. A folder a
 * first attempt left without its launch file is filled in again.
 */
export function writeLaunch(
  runFolder: string,
  launch: Launch,
  script: string,
  fixture: string,
) {
  mkdirSync(dirname(runFolder), { recursive: true, mode: 0o700 });
  try {
    mkdirSync(runFolder, { mode: 0o700 });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
  }
  writeFileSync(scriptCopy(runFolder), script, { mode: 0o600 });
  if (launch.mode === "replay")
    writeFileSync(join(runFolder, FIXTURE), fixture, { mode: 0o600 });
  const tmp = `${launchFile(runFolder)}.tmp`;
  writeFileSync(tmp, JSON.stringify(launch), { mode: 0o600 });
  renameSync(tmp, launchFile(runFolder));
}

/** A replay's test file as `writeLaunch` kept it, parsed as JSON. */
export const readFixtureCopy = (runFolder: string): unknown =>
  JSON.parse(readFileSync(join(runFolder, FIXTURE), "utf8"));

// A remembered `clean`, so later inspections say the workspace is gone.
const CLEANED = "cleaned.json";
const CleanedSchema = z.object({
  discarded: z.array(z.string()).optional(),
  detail: z.string().optional(),
  // The `at` of the journal's note of the workspace removed. A run resumed with force notes a new
  // one after it, which this does not cover. Absent in files written before it was kept.
  noted: z.number().optional(),
});
export type Cleaned = z.infer<typeof CleanedSchema>;

/**
 * What `clean` remembered of removing the run's workspace, or undefined when it never did, with
 * when the memory was written: an older file names no workspace, and its time is what tells
 * which one it meant.
 */
export function readCleaned(
  runFolder: string,
): (Cleaned & { writtenAt: number }) | undefined {
  const path = join(runFolder, CLEANED);
  if (!existsSync(path)) return undefined;
  return {
    ...CleanedSchema.parse(JSON.parse(readWorkflowFile(path))),
    writtenAt: statSync(path).mtimeMs,
  };
}

export const writeCleaned = (runFolder: string, cleaned: Cleaned) =>
  writeFileSync(join(runFolder, CLEANED), JSON.stringify(cleaned), {
    mode: 0o600,
  });
