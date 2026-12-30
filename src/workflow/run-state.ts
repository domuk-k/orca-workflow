import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import {
  JOURNAL_FILE,
  JOURNAL_LOCK,
  type JournalEntry,
  lockHeld,
  projectRecord,
  readJournal,
} from "./journal";
import type { RunRecord } from "./record";
import {
  type RunWorkspace,
  readRunWorkspace,
  ungroupedResumeRefusal,
  workspaceResumeRefusal,
} from "./run-workspace";

/** What a panel or CLI knows about a run folder from reading it, without taking the run. */
export type RunState = {
  record: RunRecord;
  // "running": an engine process holds the run. "interrupted": no run.ended (or an engine.started
  // after the last one) and no live engine: it died or was killed. "ended": the journal's last word.
  engine: "running" | "interrupted" | "ended";
  /** The live engine's pid when running. */
  pid?: number;
  /** `at` of the last journal entry; 0 for a journal the engine died before writing to. */
  lastWrittenAt: number;
  /**
   * Why not, in words for a person: the same words `resumeWorkflow` refuses with. `forcible`: the
   * one reason is the shared workspace, and a resume with force goes on in a new one.
   */
  resume: { possible: boolean; reason?: string; forcible?: true };
  stopRequested: boolean;
  /** The shared workspace the runner noted for this run, if any, so a caller can offer "clean". */
  workspace?: RunWorkspace;
};

export const noJournal = (directory: string) =>
  `${directory} holds no run journal`;

/**
 * Why `resumeWorkflow` refuses this run, apart from a live engine holding it. Both it and
 * `readRunState` ask here, so what a panel offers and what a resume does cannot drift apart.
 * `force` lets a run go on whose shared workspace was removed.
 */
export function resumeRefusal(
  directory: string,
  entries: readonly JournalEntry[],
  force = false,
): string | undefined {
  const [accepted] = entries;
  if (accepted?.type !== "run.accepted")
    return `${directory} holds no accepted run`;
  // An `unknown` end is the one a person may take further, once the agents can be reached.
  const last = entries.filter((e) => e.type === "run.ended").at(-1);
  if (last?.type === "run.ended" && last.state !== "unknown")
    return `the run already ended ${last.state}`;
  if (entries.some((e) => e.type === "external.used"))
    return "this run used exec or fetch and cannot be resumed";
  const ungrouped = ungroupedResumeRefusal(entries);
  if (ungrouped) return ungrouped;
  const copy = join(directory, accepted.script);
  if (
    !existsSync(copy) ||
    createHash("sha256").update(readFileSync(copy)).digest("hex") !==
      accepted.workflow.digest
  )
    return `${copy} is not the script this run began with`;
  return force
    ? undefined
    : workspaceResumeRefusal(readRunWorkspace(directory, entries));
}

/** Reads a run folder as it stands. Never takes the lock and never writes. */
export function readRunState(directory: string): RunState {
  if (!existsSync(join(directory, JOURNAL_FILE)))
    throw new Error(noJournal(directory));
  const entries = readJournal(directory);
  const lock = join(directory, JOURNAL_LOCK);
  // An engine's pid in the lock is taken as the engine. If it died and the system gave its pid
  // to another process, this says "running" until that process ends; the lock rule has the same
  // blind spot, so a resume would be refused the same way. A lock that names no process counts as
  // held too, with no pid: the same rule `takeLock` refuses by.
  const held = lockHeld(lock);
  const engine = held?.kind === "engine" ? held : undefined;
  const lastEnd = entries.map((e) => e.type).lastIndexOf("run.ended");
  const ended =
    lastEnd >= 0 &&
    !entries.slice(lastEnd).some((e) => e.type === "engine.started");
  const reason = held?.refusal ?? resumeRefusal(directory, entries, true);
  const workspace = readRunWorkspace(directory, entries);
  const unforced = reason ? undefined : workspaceResumeRefusal(workspace);
  return {
    record: projectRecord(entries, directory),
    engine: engine ? "running" : ended ? "ended" : "interrupted",
    ...(engine?.pid !== undefined ? { pid: engine.pid } : {}),
    lastWrittenAt: entries.at(-1)?.at ?? 0,
    resume: reason
      ? { possible: false, reason }
      : unforced
        ? { possible: false, reason: unforced, forcible: true }
        : { possible: true },
    stopRequested: entries.some((e) => e.type === "stop.requested"),
    ...(workspace ? { workspace } : {}),
  };
}
