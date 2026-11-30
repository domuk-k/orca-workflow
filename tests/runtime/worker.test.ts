import { afterEach, expect, test } from "bun:test";
import { randomUUID } from "node:crypto";
import {
  copyFileSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import type { OrcaWorkerApi } from "orca/worker";
import activate, {
  launcherScript,
  writeLauncher,
} from "../../plugin/src/worker";
import type { WorkflowCatalog } from "../../src/contracts/workflow-catalog";
import type {
  WorkflowRunReply,
  WorkflowRunRequest,
} from "../../src/contracts/workflow-run";

const REPO = join(import.meta.dir, "..", "..");
const CLI = join(REPO, "src", "cli", "main.ts");
const roots: string[] = [];
afterEach(() => {
  for (const root of roots.splice(0))
    rmSync(root, { recursive: true, force: true });
});
function temp() {
  const root = realpathSync(mkdtempSync(join(tmpdir(), "orca worker ")));
  roots.push(root);
  return root;
}

/** A worker activated against a fake Orca whose focused workspace holds polish-text. */
function worker(options: { store?: string } = {}) {
  const root = temp();
  const workspace = join(root, "repo");
  mkdirSync(join(workspace, ".git"), { recursive: true });
  for (const [folder, file] of [
    ["workflows", "polish-text.js"],
    ["tests", "polish-text.json"],
  ] as const) {
    mkdirSync(join(workspace, ".odw", folder), { recursive: true });
    copyFileSync(
      join(REPO, "tests", "workflow", "fixtures", "workflows", file),
      join(workspace, ".odw", folder, file),
    );
  }
  const handlers = new Map<string, (input: unknown) => Promise<unknown>>();
  const orca = {
    host: {
      call: async (method: string) =>
        method === "workspace.readContext"
          ? { workspaceId: "w1" }
          : { workspaces: [{ id: "w1", hostId: "local", path: workspace }] },
    },
    panels: {
      handle: (name: string, handler: (input: unknown) => Promise<unknown>) =>
        handlers.set(name, handler),
    },
  } as unknown as OrcaWorkerApi;
  const launcher = join(root, "bin", "orca-workflow");
  const store = options.store ?? join(root, "store");
  activate(orca, { cli: CLI, store, launcher });
  const call = (name: string, input: unknown) => {
    const handler = handlers.get(name);
    if (!handler) throw new Error(`no handler ${name}`);
    return handler(input);
  };
  return {
    root,
    store,
    launcher,
    list: () => call("workflow.list", {}) as Promise<WorkflowCatalog>,
    run: (request: WorkflowRunRequest) =>
      call("workflow.run", request) as Promise<WorkflowRunReply>,
  };
}

const ID = "workspace:.odw/workflows/polish-text.js";

test("the worker answers list, describe, and a replay start and inspect in its own process", async () => {
  const w = worker();
  expect(await w.list()).toMatchObject({
    workspace: "available",
    entries: [{ id: ID }],
  });
  const described = await w.run({ kind: "describe", workflowId: ID });
  if (described.kind !== "definition") throw new Error(described.kind);
  expect(described.cases.map((c) => c.name)).toEqual(["기록된 응답"]);

  const runId = randomUUID();
  const started = await w.run({
    kind: "start",
    workflowId: ID,
    runId,
    revision: described.revision,
    mode: "replay",
    caseName: "기록된 응답",
  });
  // A start is answered only once the engine has durably accepted the run.
  expect(started).toMatchObject({ kind: "run", run: { id: runId } });
  let inspected: WorkflowRunReply | undefined;
  for (let i = 0; i < 200; i++) {
    inspected = await w.run({ kind: "inspect", workflowId: ID, runId });
    if (inspected.kind === "run" && inspected.run.state !== "running") break;
    await sleep(50);
  }
  expect(inspected).toMatchObject({
    kind: "run",
    run: {
      state: "passed",
      engine: "ended",
      files: [{ filename: "polished.md" }],
    },
  });
}, 30_000);

test("a request that throws is answered unavailable, and the worker keeps answering", async () => {
  const root = temp();
  const store = join(root, "not-a-folder");
  writeFileSync(store, "");
  const w = worker({ store });
  const reply = await w.run({ kind: "describe", workflowId: ID });
  expect(reply.kind).toBe("unavailable");
  if (reply.kind === "unavailable")
    expect(reply.message).toStartWith("The workflow request failed: ");
  expect((await w.list()).entries).toHaveLength(1);
});

test("activation writes a launcher that runs the plugin's CLI from a path with spaces and no environment", () => {
  const w = worker();
  expect(readFileSync(w.launcher, "utf8")).toBe(
    launcherScript(process.execPath, CLI),
  );
  expect(statSync(w.launcher).mode & 0o777).toBe(0o755);
  const out = Bun.spawnSync([
    "/usr/bin/env",
    "-i",
    w.launcher,
    "workflow-guide",
  ]);
  expect(out.exitCode).toBe(0);
  expect(out.stdout.toString()).toStartWith("#");
});

test("the launcher quotes its paths and is rewritten only when its content would change", () => {
  const root = temp();
  expect(launcherScript("/A b/it's", "/c d/cli.mjs")).toBe(
    `#!/bin/sh
# Written by the Orca Workflow plugin each time it starts. It runs that plugin's CLI on Orca's Node.
ELECTRON_RUN_AS_NODE=1
export ELECTRON_RUN_AS_NODE
exec '/A b/it'\\''s' '/c d/cli.mjs' "$@"
`,
  );
  // The compiled CLI's link is replaced; the file it pointed at is left alone.
  const old = join(root, "runtimes", "orca-workflow");
  mkdirSync(join(root, "runtimes"));
  writeFileSync(old, "binary");
  const path = join(root, "bin", "orca-workflow");
  mkdirSync(join(root, "bin"));
  symlinkSync(old, path);
  expect(writeLauncher(path, "one")).toBe(true);
  expect(lstatSync(path).isFile()).toBe(true);
  expect(readFileSync(old, "utf8")).toBe("binary");
  const inode = statSync(path).ino;
  expect(writeLauncher(path, "one")).toBe(false);
  expect(statSync(path).ino).toBe(inode);
  expect(writeLauncher(path, "two")).toBe(true);
  expect(readFileSync(path, "utf8")).toBe("two");
});

test("activation does not fail when the launcher cannot be written", () => {
  const root = temp();
  writeFileSync(join(root, "bin"), "");
  const handlers: string[] = [];
  activate(
    {
      panels: { handle: (name: string) => handlers.push(name) },
    } as unknown as OrcaWorkerApi,
    { cli: CLI, store: join(root, "store"), launcher: join(root, "bin", "x") },
  );
  expect(handlers).toEqual(["workflow.list", "workflow.run"]);
});
