import { existsSync } from "node:fs";
import { basename, join } from "node:path";
import type { AgentRunner, RunnerNotebook } from "./agent-runner";
import { type AppendHook, JOURNAL_FILE, JournalRefused } from "./journal";
import { orcaCandidates } from "./machine";
import { createOrcaRunner } from "./orca-runner";
import type { RunRecord } from "./record";
import { FixtureSchema, replayRunner } from "./replay-runner";
import { liveLock, readFixtureCopy, readLaunch, scriptCopy } from "./run-store";
import {
  ResumeRefused,
  type RunLimits,
  resumeWorkflow,
  runWorkflow,
  WorkflowRefused,
} from "./script-host";
import type { Expectation } from "./test-verdict";

/**
 * The engine process: one per run folder at a time, started detached by whoever accepted the run.
 * This file is on the run path, so it must never load the TypeScript checker.
 */

type Driven = { record: RunRecord } | { refused: string };
export const exitCode = (driven: Driven) =>
  "refused" in driven ? 2 : driven.record.state === "passed" ? 0 : 1;

/**
 * Starts the run in `directory` when `start` is given, else carries it on from its journal, until
 * it ends. SIGINT or SIGTERM aborts it once; the engine writes `stop.requested` itself.
 */
export async function driveRun(
  directory: string,
  options: {
    runner: (notebook: RunnerNotebook) => AgentRunner;
    start?: {
      file: string;
      args: unknown;
      runId: string;
      workspace: string;
      limits?: RunLimits;
      admit?: (digest: string) => string | undefined;
    };
    expectation?: Expectation;
    workflowLock?: string;
    /** On a resume: goes on although the run's shared workspace was removed. */
    force?: boolean;
    onAppend?: AppendHook;
    onLog?: (line: string) => void;
  },
): Promise<Driven> {
  const abort = new AbortController();
  const stop = () => abort.abort();
  process.on("SIGINT", stop);
  process.on("SIGTERM", stop);
  const { start, force, ...rest } = options;
  const host = { ...rest, signal: abort.signal };
  try {
    return {
      record: start
        ? await runWorkflow({ ...host, ...start, directory })
        : await resumeWorkflow({ ...host, directory, force }),
    };
  } catch (error) {
    if (
      error instanceof WorkflowRefused ||
      error instanceof ResumeRefused ||
      error instanceof JournalRefused
    )
      return { refused: error.message };
    throw error;
  } finally {
    process.off("SIGINT", stop);
    process.off("SIGTERM", stop);
  }
}

/**
 * Runs the engine for one run folder holding `launch.json`. Returns the process's exit code. The
 * folder is not trusted: the first engine runs only the approved revision, and every engine uses
 * only an Orca CLI it would find itself, or `orca`, the one its starter was told to use.
 */
export async function runEngine(
  runFolder: string,
  orca?: string,
  force = false,
): Promise<number> {
  const launch = readLaunch(runFolder);
  const strangeOrca =
    launch.mode === "live" && !orcaCandidates(orca).includes(launch.orca)
      ? `The run names an Orca command line tool this engine does not use: ${launch.orca}. Start the run again.`
      : undefined;
  let runner: (notebook: RunnerNotebook) => AgentRunner;
  let expectation: Expectation;
  if (launch.mode === "live") {
    runner = (notebook) =>
      createOrcaRunner({
        orca: launch.orca,
        title: `workflow ${basename(runFolder)}`,
        notebook,
        group: { repo: launch.workspace, name: launch.group },
        replaceLostWorkspace: force,
      });
  } else {
    const fixture = FixtureSchema.parse(readFixtureCopy(runFolder));
    expectation = fixture.cases.find((c) => c.name === launch.caseName)?.expect;
    runner = (notebook) => replayRunner(fixture, launch.caseName, notebook);
  }
  console.log(`engine pid ${process.pid}`);
  const first = !existsSync(join(runFolder, JOURNAL_FILE));
  // A resume refused here writes nothing, so the run can still be resumed where it is fixed.
  if (!first && strangeOrca) {
    console.error(`refused: ${strangeOrca}`);
    return exitCode({ refused: strangeOrca });
  }
  const driven = await driveRun(runFolder, {
    runner,
    expectation,
    force,
    ...(launch.mode === "live" ? { workflowLock: liveLock(runFolder) } : {}),
    ...(first
      ? {
          start: {
            file: scriptCopy(runFolder),
            args: launch.args,
            runId: basename(runFolder),
            workspace: launch.workspace,
            admit: (digest: string) =>
              digest !== launch.revision
                ? "The run's copy of the script is not the revision that was approved: it changed after the run was accepted. Start the run again."
                : strangeOrca,
          },
        }
      : {}),
    onLog: (line) => console.log(`log ${line}`),
  });
  if ("refused" in driven) console.error(`refused: ${driven.refused}`);
  else console.log(`run ${driven.record.state}`);
  return exitCode(driven);
}
