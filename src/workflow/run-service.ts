import { createHash } from "node:crypto";
import {
  existsSync,
  lstatSync,
  readFileSync,
  realpathSync,
  statSync,
} from "node:fs";
import { basename, dirname, extname, join, normalize } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { z } from "zod";
import type {
  WorkflowRun,
  WorkflowRunReply,
  WorkflowRunRequest,
  WorkflowRunSummary,
} from "../contracts/workflow-run";
import { examples } from "./bundled-examples";
import {
  JOURNAL_LOCK,
  JournalRefused,
  lockHeld,
  readJournal,
  takeLock,
} from "./journal";
import { readMeta } from "./meta-literal";
import { FixtureSchema } from "./replay-runner";
import {
  exportFolder,
  exportResultFiles,
  readResultFile,
} from "./result-files";
import { type RunState, readRunState } from "./run-state";
import {
  engineLog,
  type Launch,
  readLaunch,
  runFolder,
  runIds,
  workflowRuns,
  workflowsStartedIn,
  writeLaunch,
} from "./run-store";
import {
  groupName,
  RUNNING_CLEAN_REFUSAL,
  removeRunWorkspace,
} from "./run-workspace";
import { readWorkflowFile } from "./workflow-file";

/** Everything about where the service runs. Tests give their own `spawnEngine`. */
type RunServiceContext = {
  /** The store's root, laid out as run-store.ts says. */
  storeRoot: string;
  /** The focused workspace the workflow belongs to. */
  workspace: string;
  /** The Orca CLI to give a live run, or null when none was found. */
  orca: string | null;
  /**
   * Starts the engine for a run folder, detached. Settles when that engine process exits. `force`
   * resumes a run whose shared workspace was removed.
   */
  spawnEngine: (
    runFolder: string,
    options?: { force: boolean },
  ) => Promise<unknown>;
};

const RECENT = 20;
const WAIT_MS = 5000;

class Unavailable extends Error {}

const sha256 = (bytes: string | Buffer) =>
  createHash("sha256").update(bytes).digest("hex");

export async function handleWorkflowRun(
  request: WorkflowRunRequest,
  context: RunServiceContext,
): Promise<WorkflowRunReply> {
  try {
    return await handle(request, context);
  } catch (error) {
    if (error instanceof Unavailable)
      return { kind: "unavailable", message: error.message };
    throw error;
  }
}

async function handle(
  request: WorkflowRunRequest,
  context: RunServiceContext,
): Promise<WorkflowRunReply> {
  const workspace = realpathSync(context.workspace);
  if (request.kind === "unlisted") return unlisted(workspace, context);
  const base = workflowRuns(context.storeRoot, workspace, request.workflowId);
  if (request.kind === "describe")
    return describe(workspace, request.workflowId, base, context);
  if (request.kind === "start") return start(request, workspace, base, context);

  // The run's folder is found by the workflow id alone, so a run whose script was removed from the
  // workspace is still read, stopped, exported and cleaned. It is never resumed.
  const folder = runFolder(base, request.runId);
  if (!existsSync(folder))
    throw new Unavailable("This run is unavailable in the current workspace.");
  if (!accepted(folder)) throw new Unavailable(neverStarted(folder));
  const gone = !workflowScript(workspace, request.workflowId);
  if (request.kind === "inspect") return view(folder, gone);
  if (request.kind === "export")
    return exportRun(folder, workspace, request.workflowId);
  if (request.kind === "clean")
    return clean(folder, request.force ?? false, gone);
  const state = readRunState(folder);
  if (request.kind === "stop") {
    // The engine turns the signal into an abort and writes `stop.requested` itself.
    if (state.engine === "running" && state.pid !== undefined)
      process.kill(state.pid, "SIGTERM");
    return view(folder, gone);
  }
  const resume = resumeOf(state, gone);
  const force = request.force === true && resume.forcible === true;
  if (!resume.possible && !force)
    throw new Unavailable(resume.reason ?? "This run cannot resume.");
  const before = engineStarts(folder);
  const exited = watch(
    context.spawnEngine(folder, force ? { force } : undefined),
  );
  // Two resumes at once each start an engine; the journal lock lets one take the run, and both
  // replies then show it.
  await settle(folder, () => engineStarts(folder) > before, exited);
  return view(folder);
}

/** Whether the run can resume, as the panel is told and a resume decides. */
const resumeOf = (state: RunState, gone: boolean): RunState["resume"] =>
  gone && (state.resume.possible || state.resume.forcible)
    ? { possible: false, reason: SCRIPT_GONE }
    : state.resume;

const SCRIPT_GONE =
  "This run's workflow file is no longer in the workspace, so the run cannot resume. Its record can still be read, its results put into the workspace, and its workspace removed.";

/**
 * The workflows with runs started from this workspace whose script is gone from it. Reads one
 * launch file per workflow folder in the store, then the runs of the ones it returns.
 */
function unlisted(
  workspace: string,
  context: RunServiceContext,
): WorkflowRunReply {
  return {
    kind: "unlisted",
    workflows: workflowsStartedIn(context.storeRoot, workspace)
      .filter((id) => !workflowScript(workspace, id))
      .flatMap((workflowId) => {
        const base = workflowRuns(context.storeRoot, workspace, workflowId);
        const recent = runs(base);
        const [newest] = recent;
        if (!newest) return [];
        let name: string | undefined;
        try {
          name = readRunState(runFolder(base, newest.id)).record.workflow.name;
        } catch {}
        return [{ workflowId, ...(name ? { name } : {}), runs: recent }];
      })
      .sort(
        (a, b) => (b.runs[0]?.createdAt ?? 0) - (a.runs[0]?.createdAt ?? 0),
      ),
  };
}

/** Puts copies of an ended run's result files into the workspace it was started from. */
function exportRun(
  folder: string,
  workspace: string,
  workflowId: string,
): WorkflowRunReply {
  const launch = readLaunch(folder);
  if (launch.workspace !== workspace)
    throw new Unavailable(
      "This run was started from another workspace. Open that workspace to put its results there.",
    );
  const state = readRunState(folder);
  if (state.engine === "running")
    throw new Unavailable(
      "This run is still running. Its results can be put into the workspace once it ends.",
    );
  if (state.engine === "interrupted")
    throw new Unavailable(
      `This run stopped before it ended, so it has no result files yet.${state.resume.possible ? " Resume it first." : ""}`,
    );
  if (!state.record.files.length)
    throw new Unavailable(
      `This run ended ${state.record.state} and handed over no result files.`,
    );
  const declared = journalOf(folder).find((e) => e.type === "result.declared");
  const target = exportFolder(workflowId, state.record.id);
  const exported = exportResultFiles({
    runFolder: folder,
    files: state.record.files,
    declared: declared?.type === "result.declared" ? declared.files : [],
    workspace,
    folder: target,
  });
  if ("refused" in exported) throw new Unavailable(exported.refused);
  return { kind: "exported", folder: target, files: exported.files };
}

async function describe(
  workspace: string,
  workflowId: string,
  base: string,
  context: RunServiceContext,
): Promise<WorkflowRunReply> {
  const found = resolveWorkflow(workspace, workflowId);
  const source = readWorkflowFile(found.script);
  const report = (await import("./check-script")).checkScript(
    source,
    found.script,
  );
  const meta = MetaSchema.safeParse(metaOf(source)).data;
  const recent = runs(base);
  const busy = recent.find((r) => r.mode === "live" && r.engine === "running");
  return {
    kind: "definition",
    revision: sha256(source),
    name: meta?.name ?? basename(found.script, ".js"),
    ...(meta?.description ? { description: meta.description } : {}),
    ...(meta?.input ? { input: meta.input } : {}),
    cases: (readFixture(found.fixture)?.cases ?? []).map(({ name, args }) => ({
      name,
      args,
    })),
    recent,
    live: !context.orca
      ? { available: false, reason: "Orca's command line tool was not found." }
      : busy
        ? { available: false, reason: liveBusy(busy.id) }
        : { available: true },
    outline: report.outline,
    findings: report.findings,
    resumable: report.resume.supported,
    blockers: report.resume.blockers,
  };
}

async function start(
  request: Extract<WorkflowRunRequest, { kind: "start" }>,
  workspace: string,
  base: string,
  context: RunServiceContext,
): Promise<WorkflowRunReply> {
  const folder = runFolder(base, request.runId);
  const asked = requestDigest(request);
  if (existsSync(folder)) {
    // A retried start (its reply was lost) shows the run the first one started, and starts nothing.
    if (accepted(folder) || lockHeld(join(folder, JOURNAL_LOCK)))
      return started(folder, undefined);
    // The first attempt died between making the folder and the engine's first line. Starting the
    // engine now is safe: the journal lock lets one engine take the run.
    let prior: Launch | undefined;
    try {
      prior = readLaunch(folder);
    } catch {
      // Missing or torn: written again below, from this request.
    }
    if (prior) {
      if (prior.request !== asked)
        throw new Unavailable(
          "This run id was already used for another start. Start again.",
        );
      return started(folder, watch(context.spawnEngine(folder)));
    }
  }
  const found = resolveWorkflow(workspace, request.workflowId);
  const bytes = readWorkflowFile(found.script);
  if (sha256(bytes) !== request.revision)
    throw new Unavailable(
      "The script changed since you looked at it. Reopen the workflow.",
    );
  const fixtureText = found.fixture ? readWorkflowFile(found.fixture) : "";
  const fixture = readFixture(found.fixture);
  const selected = fixture?.cases.find((c) => c.name === request.caseName);
  if (request.caseName !== undefined && !selected)
    throw new Unavailable("This test case is no longer available.");
  const args = request.args !== undefined ? request.args : selected?.args;
  const common = {
    workflowId: request.workflowId,
    revision: request.revision,
    request: asked,
    args,
    workspace,
    createdAt: Date.now(),
  };
  let launch: Launch;
  if (request.mode === "replay") {
    if (!selected)
      throw new Unavailable("A replay needs one of the workflow's test cases.");
    launch = { mode: "replay", ...common, caseName: selected.name };
  } else {
    if (!context.orca)
      throw new Unavailable(
        "Live runs need Orca's command line tool, which was not found.",
      );
    const busy = runs(base).find(
      (r) => r.mode === "live" && r.engine === "running",
    );
    if (busy) throw new Unavailable(liveBusy(busy.id));
    const name = MetaSchema.safeParse(metaOf(bytes)).data?.name;
    if (!name) throw new Unavailable("The script's meta has no readable name.");
    launch = {
      mode: "live",
      ...common,
      ...(selected ? { caseName: selected.name } : {}),
      orca: context.orca,
      group: groupName(name, request.runId),
    };
  }
  writeLaunch(folder, launch, bytes, fixtureText);
  return started(folder, watch(context.spawnEngine(folder)));
}

/** Waits for the run's first journal entry, then shows the run. */
async function started(folder: string, exited: Watched | undefined) {
  await settle(folder, () => accepted(folder), exited);
  return view(folder);
}

type Watched = { done: boolean };
function watch(exit: Promise<unknown>): Watched {
  const watched = { done: false };
  const mark = () => {
    watched.done = true;
  };
  exit.then(mark, mark);
  return watched;
}

/**
 * Polls until `ready`, at most WAIT_MS. Gives up early when our engine exited and no other engine
 * holds the run. Refuses with the tail of the engine's log when the run never got there.
 */
async function settle(folder: string, ready: () => boolean, exited?: Watched) {
  const end = Date.now() + WAIT_MS;
  while (!ready()) {
    const other = exited?.done && engineOf(folder) === "running";
    if (Date.now() > end || (exited?.done && !other)) {
      if (ready()) return;
      throw new Unavailable(
        `The workflow engine did not take the run.${logTail(folder)}`,
      );
    }
    await sleep(50);
  }
}

const journalOf = (folder: string) => {
  try {
    return readJournal(folder);
  } catch {
    return [];
  }
};
/** Which start made a run, so a retry under the same run id can be told from another start. */
const requestDigest = (
  request: Extract<WorkflowRunRequest, { kind: "start" }>,
) =>
  sha256(
    JSON.stringify([
      request.revision,
      request.mode,
      request.caseName ?? null,
      request.args === undefined ? null : request.args,
    ]),
  );
const neverStarted = (folder: string) =>
  `This run never started: no engine took it.${logTail(folder)}`;
const accepted = (folder: string) =>
  journalOf(folder)[0]?.type === "run.accepted";
const engineStarts = (folder: string) =>
  journalOf(folder).filter((e) => e.type === "engine.started").length;
const engineOf = (folder: string) => {
  try {
    return readRunState(folder).engine;
  } catch {
    return undefined;
  }
};

function logTail(folder: string) {
  try {
    const lines = readFileSync(engineLog(folder), "utf8")
      .split("\n")
      .filter((l) => l.trim());
    return lines.length ? ` ${lines.slice(-5).join("\n").slice(-1000)}` : "";
  } catch {
    return "";
  }
}

const liveBusy = (runId: string) =>
  `Run ${runId} of this workflow is still running live. Stop it or wait for it to end.`;

function summary(launch: Launch, state: RunState): WorkflowRunSummary {
  const test = state.record.test;
  return {
    id: state.record.id,
    ...(test ? { test } : {}),
    mode: launch.mode,
    ...(launch.caseName !== undefined ? { caseName: launch.caseName } : {}),
    createdAt: launch.createdAt,
    state: state.record.state,
    engine: state.engine,
  };
}

/** This workflow's runs, newest first. A folder that cannot be read is left out. */
function runs(base: string): WorkflowRunSummary[] {
  return runIds(base)
    .flatMap((id) => {
      try {
        const folder = runFolder(base, id);
        // A run that never started has nothing to show.
        if (!accepted(folder)) return [];
        return [summary(readLaunch(folder), readRunState(folder))];
      } catch {
        return [];
      }
    })
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, RECENT);
}

/** The run as the panel shows it. `gone`: its workflow's script is no longer in the workspace. */
function view(folder: string, gone = false): WorkflowRunReply {
  if (!accepted(folder)) throw new Unavailable(neverStarted(folder));
  const launch = readLaunch(folder);
  const state = readRunState(folder);
  const run: WorkflowRun = {
    ...summary(launch, state),
    revision: launch.revision,
    record: state.record,
    resume: resumeOf(state, gone),
    stopRequested: state.stopRequested,
    ...(state.workspace
      ? {
          workspace: {
            path: state.workspace.path,
            state: state.workspace.state,
            ...(state.workspace.discarded
              ? { discarded: state.workspace.discarded }
              : {}),
            ...(state.workspace.detail
              ? { detail: state.workspace.detail }
              : {}),
          },
        }
      : {}),
    files:
      state.record.state === "passed"
        ? state.record.files.map((filename) => readResultFile(folder, filename))
        : [],
  };
  return { kind: "run", run };
}

async function clean(
  folder: string,
  force: boolean,
  gone: boolean,
): Promise<WorkflowRunReply> {
  const launch = readLaunch(folder);
  if (launch.mode !== "live")
    throw new Unavailable("This run left no workspace to remove.");
  const lock = join(folder, JOURNAL_LOCK);
  let release: () => void;
  try {
    release = takeLock(lock, "cleanup");
  } catch (error) {
    if (error instanceof JournalRefused)
      throw new Unavailable(
        lockHeld(lock)?.kind === "engine"
          ? RUNNING_CLEAN_REFUSAL
          : error.message,
      );
    throw error;
  }
  try {
    const removal = await removeRunWorkspace(folder, readRunState(folder), {
      // The same CLI the run used, so a later install elsewhere does not matter.
      orca: launch.orca,
      repo: launch.workspace,
      force,
    });
    if ("refused" in removal) throw new Unavailable(removal.refused);
  } finally {
    release();
  }
  return view(folder, gone);
}

const MetaSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  input: z.record(z.string(), z.unknown()).optional(),
});
function metaOf(source: string) {
  try {
    return readMeta(source).meta;
  } catch {
    // The checker's findings say why.
    return undefined;
  }
}

function readFixture(path: string | undefined) {
  if (!path) return undefined;
  const parsed = FixtureSchema.safeParse(
    (() => {
      try {
        return JSON.parse(readWorkflowFile(path));
      } catch {
        return undefined;
      }
    })(),
  );
  if (!parsed.success)
    throw new Unavailable(
      "The test file next to this workflow is not a valid test file.",
    );
  return parsed.data;
}

/**
 * A workspace workflow id is `workspace:<path from the workspace>` naming `<level>/.odw/workflows/
 * <name>.js` for one of the project's levels, as the catalog lists it. Its test cases are in
 * `<level>/.odw/tests/<name>.json`. Symlinks are refused, as the catalog refuses them.
 */
function resolveWorkflow(workspace: string, workflowId: string) {
  const script = workflowScript(workspace, workflowId);
  if (!script)
    throw new Unavailable(
      "This workflow is unavailable in the current workspace.",
    );
  const fixture = testFileOf(script);
  if (!existsSync(fixture)) return { script };
  if (realpathSync(fixture) !== fixture)
    throw new Unavailable("The test file must be a regular project file.");
  return { script, fixture };
}

/** The script a workflow id names, when it is a regular file where the catalog would list it. */
function workflowScript(workspace: string, workflowId: string) {
  if (workflowId.startsWith("example:")) {
    const path = examples.find((item) => item.id === workflowId)?.path;
    return path && existsSync(path) ? path : undefined;
  }
  if (!workflowId.startsWith("workspace:")) return undefined;
  const script = normalize(
    join(workspace, workflowId.slice("workspace:".length)),
  );
  const level = projectLevels(workspace).find(
    (l) => dirname(script) === join(l, ".odw", "workflows"),
  );
  if (!level || extname(script) !== ".js") return undefined;
  try {
    return realpathSync(script) === script && lstatSync(script).isFile()
      ? script
      : undefined;
  } catch {
    return undefined;
  }
}

/** `<level>/.odw/tests/<name>.json` for the script `<level>/.odw/workflows/<name>.js`. */
export const testFileOf = (script: string) =>
  join(dirname(dirname(script)), "tests", `${basename(script, ".js")}.json`);

/**
 * The workspace, then each parent up to the nearest holding `.git`, as the catalog of the engine this
 * one replaced walked them. A parent the current user does not own ends the walk, as git's safe.directory does.
 */
export function projectLevels(start: string): string[] {
  const levels: string[] = [];
  for (let dir = start; ; ) {
    if (dir !== start && statSync(dir).uid !== process.getuid?.())
      return [start];
    levels.push(dir);
    if (existsSync(join(dir, ".git"))) return levels;
    const parent = dirname(dir);
    if (parent === dir) return [start];
    dir = parent;
  }
}
