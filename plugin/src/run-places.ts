import type { Exported } from "./workflow-run";

/**
 * A path as a person reads it, with their home folder as `~`. The frame cannot ask for the home
 * folder, so it is read from the path itself.
 */
// Known limit: knows only /Users/<name> and /home/<name>; a home elsewhere shows in full. Reading
// the home folder from the host would lift it.
export const tilde = (path: string) =>
  path.replace(/^\/(?:Users|home)\/[^/]+(?=\/|$)/, "~");

/**
 * The run folder as one row shows it: its first two parts, then the first block of the run id
 * that names it. The full path is the row's title and what Copy path copies.
 */
export function recordPlace(directory: string) {
  const parts = tilde(directory).split("/");
  if (parts.length <= 4) return parts.join("/");
  return `${parts.slice(0, 2).join("/")}/…/${(parts.at(-1) ?? "").slice(0, 8)}`;
}

const outcomeText = {
  written: "Written",
  present: "Already there, left as it was",
} as const;

/** What putting a run's results into the workspace did, one line per file. */
export function exportedLines(exported: Exported) {
  return exported.files.map((file) => ({
    filename: file.filename,
    text:
      file.outcome === "refused"
        ? `Not written: ${file.reason}`
        : outcomeText[file.outcome],
    refused: file.outcome === "refused",
  }));
}
