// Writes every reply the run service gives for one workspace's runs, to compare before and after
// a change to the engine or the store. Read-only: it only describes and inspects.
//   bun scripts/dump-replies.ts --store <store copy> --workspace <dir> --out <file.json> [--cli <main.ts>]
// Copy the real store first and point --store at the copy. Run it once on the old code (for
// example a `git archive HEAD` extract, with --cli naming that extract's src/cli/main.ts) and once
// on the new, then diff the two files.
import { spawnSync } from "node:child_process";
import { realpathSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  runIds,
  workflowRuns,
  workflowsStartedIn,
} from "../src/workflow/run-store";

const flag = (name: string) => {
  const at = process.argv.indexOf(name);
  return at < 0 ? undefined : process.argv[at + 1];
};
const store = flag("--store");
const workspaceArg = flag("--workspace");
const out = flag("--out");
if (!store || !workspaceArg || !out) {
  console.error(
    "usage: dump-replies --store <dir> --workspace <dir> --out <file.json> [--cli <main.ts>]",
  );
  process.exit(2);
}
const workspace = realpathSync(workspaceArg);
const cli = flag("--cli") ?? resolve(import.meta.dir, "../src/cli/main.ts");

const ask = (request: object) => {
  const reply = spawnSync(
    process.execPath,
    [cli, "workflow-run", "--workspace", workspace, "--store", store],
    { input: JSON.stringify(request), encoding: "utf8" },
  );
  return JSON.parse(reply.stdout);
};

const replies: Record<string, unknown> = {};
for (const workflowId of workflowsStartedIn(store, workspace).sort()) {
  replies[`describe ${workflowId}`] = ask({ kind: "describe", workflowId });
  for (const runId of runIds(workflowRuns(store, workspace, workflowId)).sort())
    replies[`inspect ${workflowId} ${runId}`] = ask({
      kind: "inspect",
      workflowId,
      runId,
    });
}
writeFileSync(out, JSON.stringify(replies, null, 1));
console.log(`${Object.keys(replies).length} replies written to ${out}`);
