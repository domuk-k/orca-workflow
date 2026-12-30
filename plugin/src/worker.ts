import {
  chmodSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import { dirname, isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { OrcaWorkerApi } from "orca/worker";
import { WorkflowCatalogRequestSchema } from "../../src/contracts/workflow-catalog";
import {
  type WorkflowRunReply,
  WorkflowRunRequestSchema,
} from "../../src/contracts/workflow-run";
import {
  bundledExamples,
  listWorkflowDefinitions,
} from "../../src/workflow/catalog";
import {
  engineRuntime,
  findOrca,
  LAUNCHER,
  openStore,
  spawnEngine,
} from "../../src/workflow/machine";
import { handleWorkflowRun } from "../../src/workflow/run-service";
import "./protocol";

async function focusedLocalWorkspace(orca: OrcaWorkerApi) {
  const focused = await orca.host.call("workspace.readContext", {});
  if (!focused?.workspaceId) return null;
  const listed = await orca.host.call("workspace.list", {});
  const workspace = listed.workspaces.find(
    (item) => item.id === focused.workspaceId,
  );
  if (!workspace || (workspace.hostId !== "local" && workspace.hostId !== null))
    return null;
  return isAbsolute(workspace.path) ? workspace.path : null;
}

const quoted = (text: string) => `'${text.replaceAll("'", `'\\''`)}'`;

/** The launcher script that runs `cli` on the Node at `node` (Orca's helper binary). */
export function launcherScript(node: string, cli: string) {
  return `#!/bin/sh
# Written by the Flow plugin each time it starts. It runs that plugin's CLI on Orca's Node.
ELECTRON_RUN_AS_NODE=1
export ELECTRON_RUN_AS_NODE
exec ${quoted(node)} ${quoted(cli)} "$@"
`;
}

/** Writes `content` to `path` whole, and only when it differs. Returns whether it wrote. */
export function writeLauncher(path: string, content: string) {
  try {
    // A symlink (the compiled CLI's old link) is replaced, never followed.
    if (lstatSync(path).isFile() && readFileSync(path, "utf8") === content)
      return false;
  } catch {}
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  const tmp = `${path}.${process.pid}.tmp`;
  writeFileSync(tmp, content, { mode: 0o755 });
  chmodSync(tmp, 0o755);
  renameSync(tmp, path);
  return true;
}

export type WorkerPaths = {
  /** The CLI file this plugin ships; the engine runs from it. */
  cli: string;
  /** The store's folder, made when missing. The default store when left out. */
  store?: string;
  launcher: string;
};

const here = dirname(fileURLToPath(import.meta.url));

export default function activate(
  orca: OrcaWorkerApi,
  paths: WorkerPaths = {
    cli: join(here, "cli.mjs"),
    launcher: LAUNCHER,
  },
): void {
  try {
    writeLauncher(paths.launcher, launcherScript(engineRuntime(), paths.cli));
  } catch (error) {
    console.error(`Could not write ${paths.launcher}: ${error}`);
  }
  orca.panels.handle("workflow.list", async (input) => {
    WorkflowCatalogRequestSchema.parse(input);
    const workspace = await focusedLocalWorkspace(orca).catch(() => null);
    const catalog = listWorkflowDefinitions(workspace);
    return workspace ? { ...catalog, examples: bundledExamples() } : catalog;
  });
  orca.panels.handle(
    "workflow.run",
    async (input): Promise<WorkflowRunReply> => {
      try {
        const request = WorkflowRunRequestSchema.parse(input);
        const workspace = await focusedLocalWorkspace(orca).catch(() => null);
        if (!workspace)
          return {
            kind: "unavailable",
            message: "Select a local workspace to run its workflows.",
          };
        const store = openStore(paths.store);
        return await handleWorkflowRun(request, {
          storeRoot: store,
          workspace,
          orca: findOrca(),
          spawnEngine: (folder, spawned) =>
            spawnEngine(paths.cli, store, folder, undefined, spawned?.force),
        });
      } catch (error) {
        // One request's failure is its own reply; the worker keeps serving the others.
        console.error(error);
        return {
          kind: "unavailable",
          message: `The workflow request failed: ${error instanceof Error ? error.message : String(error)}`,
        };
      }
    },
  );
}
