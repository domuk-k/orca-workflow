import { createHash, randomUUID } from "node:crypto";
import {
  closeSync,
  existsSync,
  fsyncSync,
  linkSync,
  mkdirSync,
  openSync,
  readFileSync,
  renameSync,
  rmSync,
  truncateSync,
  writeFileSync,
  writeSync,
} from "node:fs";
import { join } from "node:path";
import { z } from "zod";
import type {
  PhaseRecord,
  RunRecord,
  StepRecord,
  WorkspaceChanges,
} from "./record";
import { RunRecordSchema, UsageSchema } from "./record";

/**
 * A run's journal is the only original of what happened in it: `journal.ndjson` in the run's
 * folder, one JSON entry per line, appended and flushed to disk before the engine acts on it.
 * The run record the panel draws is rebuilt from these lines and is never written on its own.
 *
 * Adding an entry type, or changing what an entry means, raises the version. A reader refuses a
 * version it does not know and, within a version, a type it does not know, and leaves the file as
 * it is. So a newer engine writes a new version, and the reader for every older version stays.
 */
export const JOURNAL_FILE = "journal.ndjson";
/** Next to the journal; held by the engine or by workspace cleanup. */
export const JOURNAL_LOCK = "journal.lock";
/**
 * The version this engine writes. Version 2 adds `workspace.status`. Every line carries the
 * version of the engine that wrote it, so a version 1 run resumed here goes on in version 2 lines,
 * and an engine that knows only version 1 then refuses the journal, as the rule above says.
 */
const JOURNAL_VERSION = 2;

const stepEnd = z.enum(["done", "failed", "stopped", "unknown"]);

/** Every entry carries the format version and when it was written, in Unix epoch milliseconds. */
const entry = <V extends number, T extends string, S extends z.ZodRawShape>(
  v: V,
  type: T,
  shape: S,
) =>
  z.object({
    v: z.literal(v),
    at: z.number(),
    type: z.literal(type),
    ...shape,
  });

/** The entry types of version 1, which every later version keeps. */
const versionOne = <V extends number>(v: V) =>
  [
    // Always the first line. `script` names the copy of the workflow file inside the run's folder,
    // which is what runs, now and on every resume; `digest` is the sha256 of that copy.
    entry(v, "run.accepted", {
      runId: z.uuid(),
      workflow: z.object({ name: z.string(), digest: z.string() }),
      script: z.string(),
      inputs: z.unknown(),
      workspace: z.string(),
      limits: z.object({
        agentCalls: z.number().int(),
        concurrentAgents: z.number().int(),
      }),
    }),
    // One per engine process that takes the run, the first one included.
    entry(v, "engine.started", { pid: z.number().int() }),
    entry(v, "phase.opened", { title: z.string() }),
    // Written before the step does anything. `request` is the sha256 of an agent step's request, so
    // a resumed run can tell that the script now asks for something else at this position.
    entry(v, "step.started", {
      id: z.string(),
      kind: z.enum(["agent", "command"]),
      title: z.string(),
      phase: z.string(),
      group: z.string().optional(),
      request: z.string().optional(),
      admission: z.enum(["admitted", "refused"]).optional(),
    }),
    // Written as soon as the runner hands back a started agent.
    entry(v, "step.attached", {
      id: z.string(),
      handle: z.record(z.string(), z.string()),
      launched: z.object({
        agent: z.string(),
        model: z.string().optional(),
        effort: z.string().optional(),
      }),
      notApplied: z.array(z.string()).optional(),
    }),
    // `body` is an agent's reply as it sent it. A resumed run answers the same call from it.
    entry(v, "step.ended", {
      id: z.string(),
      state: stepEnd,
      failure: z.string().optional(),
      body: z.string().optional(),
      model: z.string().optional(),
      usage: UsageSchema.optional(),
      web: z
        .object({ searches: z.array(z.string()), opened: z.array(z.string()) })
        .optional(),
    }),
    // The script used `exec` or `fetch`. Such a run cannot be resumed: a second pass would not
    // make the same calls.
    entry(v, "external.used", { call: z.enum(["exec", "fetch"]) }),
    // The runner's own notebook. The engine stores these lines and never reads into them.
    entry(v, "runner.note", { note: z.record(z.string(), z.unknown()) }),
    // Written before any agent is asked to stop. After it, no engine starts a new agent in this run.
    entry(v, "stop.requested", {}),
    // The result files, named and hashed before the first of them is written.
    entry(v, "result.declared", {
      files: z.array(z.object({ filename: z.string(), sha256: z.string() })),
    }),
    // The end of a run. Only the runner's notes of closing up may follow it, unless the end is
    // `unknown`: a person may resume such a run once its agents can be reached, and the journal
    // goes on from `engine.started`.
    entry(v, "run.ended", {
      state: z.enum(["passed", "failed", "stopped", "unknown"]),
      failure: z.string().optional(),
      files: z.array(z.string()),
      test: RunRecordSchema.shape.test,
    }),
  ] as const;

const V1 = z.discriminatedUnion("type", versionOne(1));
const JournalEntrySchema = z.discriminatedUnion("type", [
  ...versionOne(2),
  // The git status of the workspace the run was started from, the one its `exec` calls run in:
  // `before` once, right after the run is accepted, and `after` right before each `run.ended`.
  // `failure` when it could not be read, such as in a folder that is not a git repository.
  entry(2, "workspace.status", {
    when: z.enum(["before", "after"]),
    status: z.union([
      z.object({ lines: z.array(z.string()) }),
      z.object({ failure: z.string() }),
    ]),
  }),
]);
/** The reader for each version a line may carry. */
const READERS: Record<number, typeof V1 | typeof JournalEntrySchema> = {
  1: V1,
  2: JournalEntrySchema,
};

export type JournalEntry =
  | z.infer<typeof V1>
  | z.infer<typeof JournalEntrySchema>;
type Unstamped<E> = E extends unknown ? Omit<E, "v" | "at"> : never;
/** What a caller appends. The journal adds `v` and `at`. */
export type JournalEvent = Unstamped<JournalEntry>;

/** An open journal, held by the one engine process that may write the run. */
export type Journal = {
  /** Every entry on disk: what was there when the journal was opened, then what was appended. */
  readonly entries: readonly JournalEntry[];
  /** Returns only after the line is on disk. */
  append(event: JournalEvent): void;
  /** Releases the run's lock. The file stays. */
  close(): void;
};

/** Called around every append. Tests throw from it to stand for the process dying there. */
export type AppendHook = (
  event: JournalEvent,
  stage: "before" | "after",
) => void;

/** The journal cannot be read or taken: it is left exactly as it was. */
export class JournalRefused extends Error {}

/**
 * Takes the run's lock and reads what is on disk. A torn last line is the trace of a process that
 * died mid-append, before it acted on that line, so it is cut off. Anything else broken is refused.
 */
export function openJournal(directory: string, onAppend?: AppendHook): Journal {
  mkdirSync(directory, { recursive: true });
  const release = takeLock(join(directory, JOURNAL_LOCK));
  try {
    const file = join(directory, JOURNAL_FILE);
    const content = existsSync(file) ? readFileSync(file, "utf8") : "";
    const { entries, length } = parse(content, file);
    if (length < Buffer.byteLength(content)) truncateSync(file, length);
    const fd = openSync(file, "a");
    // After a failed write the file's tail is unknown; one more line could land after a partial
    // one and break the middle of the journal, so every later append fails too.
    let broken: unknown;
    let closed = false;
    return {
      entries,
      append(event) {
        if (closed)
          throw new Error(`${file} is closed; nothing more is written to it`);
        if (broken !== undefined) throw broken;
        // Checked before anything is written: an entry refused here leaves the journal as it was.
        const line = JournalEntrySchema.parse({
          v: JOURNAL_VERSION,
          at: Date.now(),
          ...event,
        });
        try {
          onAppend?.(event, "before");
          writeSync(fd, `${JSON.stringify(line)}\n`);
          fsyncSync(fd);
          entries.push(line);
          onAppend?.(event, "after");
        } catch (error) {
          broken = error;
          throw error;
        }
      },
      close() {
        closed = true;
        closeSync(fd);
        release();
      },
    };
  } catch (error) {
    release();
    throw error;
  }
}

/** Reads a run's journal without taking it, for a panel or CLI. Never changes the file. */
export function readJournal(directory: string): JournalEntry[] {
  const file = join(directory, JOURNAL_FILE);
  return parse(readFileSync(file, "utf8"), file).entries;
}

function parse(content: string, file: string) {
  const lines = content.split("\n");
  // What follows the last newline is a line whose append never finished. A last full line that
  // is not JSON is torn too; with anything after it, it is a broken middle.
  const torn = lines.pop() !== "";
  const entries: JournalEntry[] = [];
  let length = 0;
  for (const [i, line] of lines.entries()) {
    let json: unknown;
    try {
      json = JSON.parse(line);
    } catch {
      if (i === lines.length - 1 && !torn) break;
      throw new JournalRefused(
        `${file}:${i + 1} is not JSON; the journal is left as it is`,
      );
    }
    const v = (json as { v?: unknown } | null)?.v;
    const parsed = READERS[typeof v === "number" ? v : 0]?.safeParse(json);
    if (!parsed?.success)
      throw new JournalRefused(
        `${file}:${i + 1} is not an entry of a journal version this engine knows (1 to ${JOURNAL_VERSION}); the journal is left as it is`,
      );
    entries.push(parsed.data);
    length += Buffer.byteLength(line) + 1;
  }
  return { entries, length };
}

/**
 * A lock file holding the holder's pid and a token of its own. A lock whose process is gone is
 * stale and is taken over. Returns the release.
 *
 * The lock appears with its content in one step (a full file linked to the lock's name), so a
 * reader never sees an empty lock. A stale lock is replaced only by the one process that creates
 * a marker named after exactly that stale content; every other contender loses.
 */
export function takeLock(
  path: string,
  kind: "engine" | "cleanup" = "engine",
): () => void {
  const mine = `${process.pid} ${randomUUID()}${kind === "cleanup" ? " cleanup" : ""}`;
  const temp = `${path}.${randomUUID()}.new`;
  writeFileSync(temp, mine);
  try {
    for (;;) {
      try {
        linkSync(temp, path);
        break;
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
      }
      const found = readLock(path);
      if (found === undefined) continue; // released between our two calls
      const held = holder(path, found);
      if (held) throw new JournalRefused(held.refusal);
      // Known limit: a marker stays behind for each stale lock taken over. Removing it would let a slow
      // contender that read the same stale content replace the new holder's live lock.
      const marker = `${path}.taken-${createHash("sha256").update(found).digest("hex").slice(0, 16)}`;
      try {
        linkSync(temp, marker);
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
        throw new JournalRefused(
          `${path} is being taken over by another process; if no engine runs, remove ${path} and ${marker}`,
        );
      }
      if (readLock(path) !== found)
        throw new JournalRefused(`${path} changed while it was taken over`);
      renameSync(temp, path);
      break;
    }
  } finally {
    rmSync(temp, { force: true });
  }
  return () => {
    if (readLock(path) === mine) rmSync(path, { force: true });
  };
}

/** A lock file's content, or undefined when there is none. */
function readLock(path: string) {
  try {
    return readFileSync(path, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined;
    throw error;
  }
}

type LockHolder =
  | { kind: "engine"; pid?: number; refusal: string }
  | { kind: "cleanup"; refusal: string };

/** The lock's holder, or undefined for a stale lock. Malformed locks still exclude contenders. */
function holder(path: string, content: string): LockHolder | undefined {
  const match = /^(\d+)(?: \S+( cleanup)?)?$/.exec(content);
  if (!match)
    return {
      kind: "engine",
      refusal: `${path} does not name a process; if no engine runs this run, remove it`,
    };
  const pid = Number(match[1]);
  if (!alive(pid)) return undefined;
  if (match[2])
    return {
      kind: "cleanup",
      refusal:
        "This run's workspace is being removed. Try again when cleanup finishes.",
    };
  return { kind: "engine", pid, refusal: `${path} is held by process ${pid}` };
}

/** The live holder of a lock, as `takeLock` would see it, without trying to take it. */
export function lockHeld(path: string) {
  const content = readLock(path);
  return content === undefined ? undefined : holder(path, content);
}

function alive(pid: number) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return (error as NodeJS.ErrnoException).code === "EPERM";
  }
}

/** The run record, rebuilt from the journal. The last `step.ended` of a step is the one that holds. */
export function projectRecord(
  entries: readonly JournalEntry[],
  directory: string,
): RunRecord {
  const record: RunRecord = {
    id: "",
    workflow: { name: "", digest: "" },
    inputs: null,
    directory,
    createdAt: 0,
    state: "running",
    phases: [],
    files: [],
    workspaceChanges: { state: "none" },
  };
  type Status = Extract<JournalEntry, { type: "workspace.status" }>["status"];
  let before: Status | undefined;
  let after: Status | undefined;
  const phase = (title: string) => {
    let found = record.phases.find((p) => p.title === title);
    if (!found) record.phases.push((found = { title, steps: [] }));
    return found as PhaseRecord;
  };
  const steps = new Map<string, StepRecord>();
  for (const e of entries) {
    if (e.type === "run.accepted")
      Object.assign(record, {
        id: e.runId,
        workflow: e.workflow,
        inputs: e.inputs,
        createdAt: e.at,
      });
    else if (e.type === "engine.started") {
      // A run taken up again after an `unknown` end is running, not ended.
      record.state = "running";
      record.files = [];
      after = undefined;
      delete record.endedAt;
      delete record.failure;
      delete record.test;
    } else if (e.type === "workspace.status") {
      if (e.when === "before") before ??= e.status;
      else after = e.status;
    } else if (e.type === "phase.opened") phase(e.title);
    else if (e.type === "step.started") {
      const step: StepRecord = {
        id: e.id,
        kind: e.kind,
        title: e.title,
        state: "running",
        startedAt: e.at,
        ...(e.group ? { group: e.group } : {}),
      };
      steps.set(e.id, step);
      phase(e.phase).steps.push(step);
    } else if (e.type === "step.attached") {
      const step = steps.get(e.id);
      if (step)
        Object.assign(
          step,
          defined({
            handle: e.handle,
            ...e.launched,
            notApplied: e.notApplied,
          }),
        );
    } else if (e.type === "step.ended") {
      const step = steps.get(e.id);
      if (!step) continue;
      delete step.failure;
      const { state, failure, model, usage, web } = e;
      Object.assign(step, defined({ state, failure, model, usage, web }), {
        endedAt: e.at,
      });
    } else if (e.type === "run.ended")
      Object.assign(
        record,
        defined({ state: e.state, failure: e.failure, test: e.test }),
        {
          files: e.files,
          endedAt: e.at,
        },
      );
  }
  record.workspaceChanges = compare(before, after);
  return structuredClone(record);
}

/** Paths whose `git status --porcelain` line differs between the two readings. */
function compare(
  before: { lines: string[] } | { failure: string } | undefined,
  after: { lines: string[] } | { failure: string } | undefined,
): WorkspaceChanges {
  if (!before || !after) return { state: "none" };
  if ("failure" in before) return { state: "failed", reason: before.failure };
  if ("failure" in after) return { state: "failed", reason: after.failure };
  // `XY path`, where a rename's path is `from -> to`.
  const byPath = (lines: string[]) =>
    new Map(lines.map((line) => [line.slice(3), line.slice(0, 2)]));
  const was = byPath(before.lines);
  const is = byPath(after.lines);
  const files = [...new Set([...was.keys(), ...is.keys()])]
    .filter((path) => was.get(path) !== is.get(path))
    .sort()
    .map((path) => ({
      path,
      ...(was.has(path) ? { before: was.get(path) } : {}),
      ...(is.has(path) ? { after: is.get(path) } : {}),
    }));
  return { state: "compared", files };
}

function defined(values: Record<string, unknown>) {
  return Object.fromEntries(
    Object.entries(values).filter(([, v]) => v !== undefined),
  );
}
