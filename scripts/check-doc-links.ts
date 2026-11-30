// Fails when a Markdown file links to a path in this repository that git does not know.
//   bun scripts/check-doc-links.ts
// Links inside code fences, links with a scheme (https:, mailto:) and bare #anchors are skipped.
// A past record keeps a dead reference as plain text with the commit the file last existed in.
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, normalize } from "node:path";

// Tracked files, and new ones not yet added, so a document and a link to it can arrive together.
// Outside a git checkout (a source archive), every file on disk counts.
function files(): string[] {
  try {
    return execFileSync(
      "git",
      ["ls-files", "--cached", "--others", "--exclude-standard"],
      { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
    )
      .split("\n")
      .filter(Boolean);
  } catch {
    return readdirSync(".", { recursive: true, encoding: "utf8" }).filter(
      (file) =>
        !/(^|\/)(node_modules|dist|\.git)(\/|$)/.test(file) &&
        statSync(file).isFile(),
    );
  }
}
const tracked = files();
const known = new Set<string>();
for (const file of tracked) {
  const parts = file.split("/");
  for (let i = 1; i <= parts.length; i++)
    known.add(parts.slice(0, i).join("/"));
}

const dead: string[] = [];
for (const file of tracked) {
  if (!file.endsWith(".md") || file.startsWith("plugin/vendor/")) continue;
  let fenced = false;
  readFileSync(file, "utf8")
    .split("\n")
    .forEach((line, index) => {
      if (/^\s*(```|~~~)/.test(line)) fenced = !fenced;
      if (fenced) return;
      for (const [, raw] of line.matchAll(
        /\]\(<?([^)\s>]+)>?(?:\s+"[^"]*")?\)/g,
      )) {
        if (!raw || /^[a-z][a-z0-9+.-]*:/i.test(raw) || raw.startsWith("#"))
          continue;
        const target = decodeURIComponent(raw.split("#")[0] ?? "");
        if (!target) continue;
        const path = normalize(join(dirname(file), target)).replace(/\/$/, "");
        if (!known.has(path)) dead.push(`${file}:${index + 1}  ${raw}`);
      }
    });
}
if (dead.length) {
  console.error(
    `${dead.length} link(s) to paths this repository does not hold:\n${dead.join("\n")}`,
  );
  process.exit(1);
}
