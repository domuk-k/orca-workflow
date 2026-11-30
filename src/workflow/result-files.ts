import { createHash, randomUUID } from "node:crypto";
import {
  closeSync,
  fsyncSync,
  linkSync,
  lstatSync,
  mkdirSync,
  openSync,
  readdirSync,
  realpathSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, extname, join } from "node:path";
import { z } from "zod";
import type { WorkflowRunFile } from "../contracts/workflow-run";
import { resultFile } from "./run-store";
import { readRegularFile, writeDurably } from "./workflow-file";

/**
 * What a result file is: what a script may hand over, how a run writes the files into its folder,
 * how the panel reads one, and how a person puts copies into the workspace the run started from.
 * Where they lie in the run folder is run-store.ts's.
 */

export type ResultFile = { filename: string; content: string };
type DeclaredFile = { filename: string; sha256: string };

// The rule the engine this one replaced applied to deliverables, kept so existing workflows hand over the same files.
const Deliverables = z
  .array(
    z.object({
      filename: z.string().regex(/^[A-Za-z0-9][A-Za-z0-9._-]{0,95}\.md$/i),
      markdown: z.string(),
    }),
  )
  .min(1)
  .max(30)
  .refine(
    (items) => new Set(items.map((d) => d.filename)).size === items.length,
    "filenames repeat",
  );

/** The result files a script's return value hands over. Throws, in words for a person, when invalid. */
export function resultFiles(value: unknown): ResultFile[] {
  if (value === undefined) return [];
  if (value !== null && typeof value === "object" && "deliverables" in value) {
    const parsed = Deliverables.safeParse(value.deliverables);
    if (!parsed.success)
      throw new Error(
        `The returned deliverables are not valid: ${parsed.error.issues
          .map(
            (i) =>
              `${i.path.length ? `${i.path.join(".")}: ` : ""}${i.message}`,
          )
          .join("; ")}`,
      );
    return parsed.data.map(({ filename, markdown }) => ({
      filename,
      content: markdown,
    }));
  }
  // What the engine this one replaced showed for a result without deliverables.
  return [
    {
      filename: "workflow-result.json",
      content: JSON.stringify(value, null, 2),
    },
  ];
}

const sha256 = (bytes: string | Buffer) =>
  createHash("sha256").update(bytes).digest("hex");

/** The names and hashes the journal's `result.declared` records before the first file is written. */
export const declare = (files: ResultFile[]): DeclaredFile[] =>
  files.map((f) => ({ filename: f.filename, sha256: sha256(f.content) }));

/** Writes the files into the run folder in the order given, each whole or not at all. */
export function writeResultFiles(runFolder: string, files: ResultFile[]) {
  for (const { filename, content } of files) {
    const path = resultFile(runFolder, filename);
    mkdirSync(dirname(path), { recursive: true });
    writeDurably(path, content);
  }
}

/**
 * The most bytes of one result file a run's reply carries. A placeholder: nobody has measured how
 * large a reply between the panel and the worker can be when the panel asks for it every second.
 */
const PREVIEW_LIMIT = 1024 * 1024;

/** One result file of a run, with its content when it is within PREVIEW_LIMIT. */
export function readResultFile(
  runFolder: string,
  filename: string,
): WorkflowRunFile {
  const path = resultFile(runFolder, filename);
  const read = readRegularFile(path, PREVIEW_LIMIT);
  if (!read) throw new Error(`${path} is not a regular file`);
  const file = {
    filename,
    format: extname(filename) === ".json" ? "json" : "markdown",
    size: read.size,
  } as const;
  return read.bytes
    ? { ...file, content: read.bytes.toString("utf8") }
    : { ...file, omitted: "too-large" };
}

type ExportedFile =
  | { filename: string; outcome: "written"; size: number }
  | { filename: string; outcome: "present" }
  | { filename: string; outcome: "refused"; reason: string };

/** The workspace folder a run's results are put into, relative to the workspace. */
export const exportFolder = (workflowId: string, runId: string) =>
  join(
    ".odw",
    "results",
    `${
      basename(workflowId, ".js")
        .replace(/[^A-Za-z0-9._-]+/g, "-")
        .replace(/^[.-]+/, "")
        // A folder name may hold 255 bytes; the run id's eight follow.
        .slice(0, 100) || "workflow"
    }-${runId.slice(0, 8)}`,
  );

/**
 * Copies a run's result files into `folder` (relative) under `workspace` (canonical). A file
 * already there is left as it is; a file whose bytes are not the ones the journal declared is not
 * copied. Nothing follows a symlink: every folder on the way must be a real folder inside the
 * workspace, and each file is written under a temporary name, then linked to its own name, which
 * fails rather than replace anything.
 */
export function exportResultFiles(options: {
  runFolder: string;
  files: readonly string[];
  declared: readonly DeclaredFile[];
  workspace: string;
  folder: string;
}): { files: ExportedFile[] } | { refused: string } {
  const { workspace, folder } = options;
  let target = workspace;
  for (const part of folder.split("/")) {
    target = join(target, part);
    try {
      mkdirSync(target);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
    }
    if (!lstatSync(target).isDirectory())
      return {
        refused: `${target} is a symbolic link or not a folder, so nothing was put into the workspace.`,
      };
  }
  if (realpathSync(target) !== target)
    return {
      refused: `${target} resolves outside the workspace, so nothing was put into it.`,
    };
  // What an export that died mid-write left under a temporary name. Regular files only.
  for (const name of readdirSync(target))
    if (/^\..+\.[0-9a-f-]{36}\.partial$/.test(name)) {
      const leftover = join(target, name);
      if (lstatSync(leftover).isFile()) unlinkSync(leftover);
    }
  return {
    files: options.files.map((filename) =>
      exportOne(options.runFolder, target, filename, options.declared),
    ),
  };
}

function exportOne(
  runFolder: string,
  target: string,
  filename: string,
  declared: readonly DeclaredFile[],
): ExportedFile {
  const refused = (reason: string) =>
    ({ filename, outcome: "refused", reason }) as const;
  if (basename(filename) !== filename || filename.startsWith("."))
    return refused("Its name is not a plain file name.");
  const hash = declared.find((d) => d.filename === filename)?.sha256;
  if (!hash)
    return refused(
      "The run declared no hash for it, so its bytes cannot be checked.",
    );
  let bytes: Buffer | undefined;
  try {
    bytes = readRegularFile(
      resultFile(runFolder, filename),
      Number.POSITIVE_INFINITY,
    )?.bytes;
  } catch {}
  if (!bytes) return refused("The run's copy of it is missing or unreadable.");
  if (sha256(bytes) !== hash)
    return refused(
      "Its bytes differ from the hash the run declared; the engine may have stopped while writing it.",
    );
  const path = join(target, filename);
  const temp = join(target, `.${filename}.${randomUUID()}.partial`);
  const failed = (error: unknown) =>
    refused(`It could not be written: ${(error as Error).message}`);
  let fd: number;
  try {
    // Known limit: the folder is checked again right before each write, which narrows the gap in
    // which it could be swapped for a link but does not close it. Node has no openat; holding a
    // directory handle would close it.
    if (realpathSync(target) !== target)
      return refused(
        "The folder stopped being a plain folder inside the workspace.",
      );
    // `wx` creates the file and fails on anything already there, a symlink included.
    fd = openSync(temp, "wx");
  } catch (error) {
    return failed(error);
  }
  try {
    try {
      writeFileSync(fd, bytes);
      fsyncSync(fd);
    } finally {
      closeSync(fd);
    }
    linkSync(temp, path);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "EEXIST")
      return failed(error);
    return lstatSync(path).isSymbolicLink()
      ? refused(
          "A symbolic link of that name is in the folder; it was left as it is.",
        )
      : { filename, outcome: "present" };
  } finally {
    unlinkSync(temp);
  }
  return { filename, outcome: "written", size: bytes.length };
}
