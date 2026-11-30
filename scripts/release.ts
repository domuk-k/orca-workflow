import { execFileSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { z } from "zod";
import { verifyPluginPackage } from "./verify-package";

const orca = process.env.ORCA_CLI_COMMAND || "orca";
const run = (command: string, args: string[], cwd?: string) =>
  execFileSync(command, args, { cwd, encoding: "utf8" }).trim();
const git = (args: string[], cwd?: string) => run("git", args, cwd);

/**
 * Builds the committed source and lays out what `orca plugin install <owner>/<repo>` reads:
 * `orca-plugin.json` and `dist/` at the root of a tree. With `tag`, records that tree as a commit
 * of its own under `v<version>`, so `main` never carries build output. Nothing is pushed.
 */
export function release(input: { out: string; tag: boolean }) {
  if (git(["status", "--porcelain", "--untracked-files=no"]))
    throw new Error("Commit or stash tracked changes first.");
  const source = git(["rev-parse", "HEAD"]);
  run("bun", ["run", "build"]);
  const out = resolve(input.out);
  if (existsSync(out)) throw new Error(`${out} already exists.`);
  mkdirSync(out, { recursive: true });
  cpSync("plugin/orca-plugin.json", join(out, "orca-plugin.json"));
  cpSync("plugin/dist", join(out, "dist"), { recursive: true });
  // The release commit is a copy of the software on its own, so the license goes with it.
  cpSync("LICENSE", join(out, "LICENSE"));
  const { files, bytes } = verifyPluginPackage(out);
  const { version } = z
    .object({ version: z.string().regex(/^\d+\.\d+\.\d+$/) })
    .parse(JSON.parse(readFileSync(join(out, "orca-plugin.json"), "utf8")));

  // Orca hashes a commit, not a folder, so the tree is committed once in a scratch repository.
  const scratch = mkdtempSync(join(tmpdir(), "orca-workflow-release-"));
  cpSync(out, scratch, { recursive: true });
  git(["init", "--quiet"], scratch);
  git(["add", "--all", "--force"], scratch);
  git(
    [
      "-c",
      "user.name=release",
      "-c",
      "user.email=release@localhost",
      "commit",
      "--quiet",
      "-m",
      `v${version}`,
    ],
    scratch,
  );
  const entry = JSON.parse(
    run(orca, ["plugin", "release-entry", scratch, "--json"]),
  );
  rmSync(scratch, { recursive: true, force: true });
  if (!entry.ok) throw new Error(JSON.stringify(entry.error));

  let commit: string | undefined;
  if (input.tag) {
    const name = `v${version}`;
    if (git(["tag", "--list", name])) throw new Error(`${name} exists.`);
    const previous = git(["tag", "--list", "v*", "--sort=-v:refname"]).split(
      "\n",
    )[0];
    const index = join(
      mkdtempSync(join(tmpdir(), "orca-workflow-index-")),
      "index",
    );
    const env = { ...process.env, GIT_INDEX_FILE: index };
    const plumb = (args: string[]) =>
      execFileSync("git", args, { env, encoding: "utf8" }).trim();
    plumb(["--work-tree", out, "add", "--all", "--force"]);
    commit = plumb([
      "commit-tree",
      plumb(["write-tree"]),
      ...(previous ? ["-p", git(["rev-parse", `${previous}^{commit}`])] : []),
      "-m",
      `release ${name}\n\nBuilt from ${source}.`,
    ]);
    rmSync(index, { force: true });
    git(["tag", "-a", name, "-m", name, commit]);
  }
  return {
    version,
    source,
    tree: out,
    files: files.length,
    bytes,
    release: entry.result,
    ...(commit ? { tag: `v${version}`, commit } : {}),
  };
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  const out = args[args.indexOf("--out") + 1];
  if (!args.includes("--out") || !out) throw new Error("--out <new folder>");
  console.log(
    JSON.stringify(release({ out, tag: args.includes("--tag") }), null, 2),
  );
}
