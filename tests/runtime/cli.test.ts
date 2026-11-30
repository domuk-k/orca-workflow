import { afterEach, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import {
  chmodSync,
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { bundledOrca, onPath } from "../../src/workflow/machine";
import { runFolder, workflowRuns } from "../../src/workflow/run-store";
import { findAgentLog } from "../../src/workflow/worker-evidence";

const REPO = join(import.meta.dir, "..", "..");
const CLI = join(REPO, "src", "cli", "main.ts");
const roots: string[] = [];
afterEach(() => {
  for (const root of roots.splice(0))
    rmSync(root, { recursive: true, force: true });
});
function temp() {
  const root = realpathSync(mkdtempSync(join(tmpdir(), "orca-cli-")));
  roots.push(root);
  return root;
}
function cli(args: string[], input?: string) {
  const out = spawnSync(process.execPath, [CLI, ...args], {
    encoding: "utf8",
    input,
    env: { HOME: process.env.HOME ?? "", PATH: "/usr/bin:/bin" },
  });
  return { status: out.status, json: () => JSON.parse(out.stdout) };
}
function workspace(root: string) {
  const repo = join(root, "repo");
  mkdirSync(join(repo, ".git"), { recursive: true });
  for (const [folder, file] of [
    ["workflows", "polish-text.js"],
    ["tests", "polish-text.json"],
  ] as const) {
    mkdirSync(join(repo, ".odw", folder), { recursive: true });
    copyFileSync(
      join(REPO, "tests", "workflow", "fixtures", "workflows", file),
      join(repo, ".odw", folder, file),
    );
  }
  return repo;
}
const ID = "workspace:.odw/workflows/polish-text.js";

test("the CLI lists and runs a workspace's workflows against the store it is given, with no manifest", async () => {
  const root = temp();
  const repo = workspace(root);
  const store = join(root, "store");
  expect(cli(["workflow-list", "--workspace", repo]).json()).toMatchObject({
    workspace: "available",
    entries: [{ id: ID }],
  });
  const run = (request: object) =>
    cli(
      ["workflow-run", "--workspace", repo, "--store", store],
      JSON.stringify(request),
    ).json();
  const described = run({ kind: "describe", workflowId: ID });
  expect(described.kind).toBe("definition");
  const runId = randomUUID();
  expect(
    run({
      kind: "start",
      workflowId: ID,
      runId,
      revision: described.revision,
      mode: "replay",
      caseName: "기록된 응답",
    }),
  ).toMatchObject({ kind: "run", run: { id: runId } });
  let state = "";
  for (let i = 0; i < 200 && state !== "passed"; i++) {
    state = run({ kind: "inspect", workflowId: ID, runId }).run.state;
    await sleep(50);
  }
  expect(state).toBe("passed");
  const bad = cli(["research-gateway"]);
  expect(bad.status).toBe(1);
  expect(bad.json().ok).toBe(false);
}, 30_000);

test("the engine refuses a folder that is not a run folder of its store", () => {
  const root = temp();
  const store = join(root, "store");
  const workflow = workflowRuns(store, "/repo", ID);
  const inside = runFolder(workflow, randomUUID());
  const outside = join(root, "elsewhere", basename(workflow), randomUUID());
  mkdirSync(inside, { recursive: true });
  mkdirSync(outside, { recursive: true });
  symlinkSync(outside, runFolder(workflow, "linked"));
  for (const folder of [
    outside,
    runFolder(workflow, "linked"),
    join(dirname(workflow), "not-a-key", "run"),
    `${inside}/../${randomUUID()}`,
  ]) {
    const refused = cli(["__workflow-engine", "--store", store, folder]);
    expect(refused.status).toBe(1);
    expect(refused.json().error.message).toBe("Invalid workflow run directory");
  }
  // A folder inside the store gets past the check and fails only for want of a launch file.
  const accepted = cli(["__workflow-engine", "--store", store, inside]);
  expect(accepted.json().error.message).not.toBe(
    "Invalid workflow run directory",
  );
});

test("onPath finds what Bun.which found: the first executable file, skipping empty entries", () => {
  const root = temp();
  for (const dir of ["a", "b", "c", "d"]) mkdirSync(join(root, dir));
  writeFileSync(join(root, "a", "tool"), "");
  mkdirSync(join(root, "b", "tool"));
  writeFileSync(join(root, "c", "tool"), "");
  chmodSync(join(root, "c", "tool"), 0o755);
  writeFileSync(join(root, "d", "tool"), "");
  chmodSync(join(root, "d", "tool"), 0o755);
  const path = [
    "",
    join(root, "a"),
    join(root, "b"),
    join(root, "c"),
    join(root, "d"),
  ].join(":");
  expect(onPath("tool", path)).toBe(join(root, "c", "tool"));
  expect(onPath("missing", path)).toBeUndefined();
  expect(onPath("tool", "")).toBeUndefined();
});

test("the app bundle's orca is found from the helper binary's own path", () => {
  expect(
    bundledOrca(
      "/Applications/Orca.app/Contents/Frameworks/Orca Helper.app/Contents/MacOS/Orca Helper",
    ),
  ).toBe("/Applications/Orca.app/Contents/Resources/bin/orca");
  expect(bundledOrca("/opt/homebrew/bin/bun")).toBeUndefined();
});

test("findAgentLog follows symlinked folders and skips dot names, as Bun.Glob did", async () => {
  const home = temp();
  const id = "01a20aed-55d4-75f0-a9a5-c38a141925d7";
  const real = join(home, "elsewhere", "2026", "11");
  mkdirSync(real, { recursive: true });
  writeFileSync(join(real, `rollout-x-${id}.jsonl`), "");
  mkdirSync(join(home, ".codex", "sessions"), { recursive: true });
  symlinkSync(
    join(home, "elsewhere"),
    join(home, ".codex", "sessions", "linked"),
  );
  // A loop back to the sessions folder is walked once.
  symlinkSync(join(home, ".codex", "sessions"), join(real, "loop"));
  expect(await findAgentLog("codex", id, home)).toBe(
    join(
      home,
      ".codex",
      "sessions",
      "linked",
      "2026",
      "11",
      `rollout-x-${id}.jsonl`,
    ),
  );

  const claude = "bfaf4346-c5e4-4524-941b-006069fd7b11";
  mkdirSync(join(home, ".claude", "projects", ".hidden"), { recursive: true });
  writeFileSync(
    join(home, ".claude", "projects", ".hidden", `${claude}.jsonl`),
    "",
  );
  expect(await findAgentLog("claude", claude, home)).toBeUndefined();
  // `**` matches no folder at all.
  writeFileSync(
    join(home, ".codex", "sessions", `rollout-y-${claude}.jsonl`),
    "",
  );
  expect(await findAgentLog("codex", claude, home)).toBe(
    join(home, ".codex", "sessions", `rollout-y-${claude}.jsonl`),
  );
});
