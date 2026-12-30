import { spawn } from "node:child_process";
import {
  accessSync,
  closeSync,
  constants,
  mkdirSync,
  openSync,
  realpathSync,
  statSync,
} from "node:fs";
import { homedir } from "node:os";
import { delimiter, join } from "node:path";
import { engineLog } from "./run-store";

/** Where this machine keeps workflow runs, and how a run's engine process is started. */

const PRODUCT_ROOT = join(
  homedir(),
  "Library/Application Support/OrcaWorkflow",
);
/**
 * The store that holds every run (run-store.ts). The folder name is from an earlier version of the
 * plugin. It stays so runs made before the plugin carried its own engine are still listed and resumable.
 */
const STORE = join(PRODUCT_ROOT, "data", "research-pilot");
/** The stable command authoring agents call (docs/WRITING-WORKFLOWS.md). */
export const LAUNCHER = join(PRODUCT_ROOT, "bin", "orca-workflow");

/** The store's canonical path, made when missing. Run folders are compared against it. */
export function openStore(path = STORE) {
  mkdirSync(path, { recursive: true, mode: 0o700 });
  return realpathSync(path);
}

/** The first executable regular file named `name` in PATH, as `Bun.which` finds it. */
export function onPath(name: string, path = process.env.PATH ?? "") {
  for (const dir of path.split(delimiter)) {
    // An empty entry means the current folder to a shell; a command for an engine never does.
    if (!dir) continue;
    const file = join(dir, name);
    try {
      accessSync(file, constants.X_OK);
      if (statSync(file).isFile()) return file;
    } catch {}
  }
  return undefined;
}

/** The `orca` launcher inside the app bundle this process runs from, when it runs from one. */
export function bundledOrca(execPath = process.execPath) {
  const at = execPath.indexOf(".app/");
  return at < 0
    ? undefined
    : `${execPath.slice(0, at + ".app/".length)}Contents/Resources/bin/orca`;
}

/**
 * The Orca CLI a live run uses. No ORCA_* variable is read: a plugin worker has none, and from an
 * agent terminal they would tie the engine to that agent's session (docs/orca-cli/s4.md).
 */
export function findOrca(given?: string): string | null {
  return orcaCandidates(given)[0] ?? null;
}

/** Every Orca CLI `findOrca` could pick, first choice first. */
export function orcaCandidates(given?: string): string[] {
  return [
    given,
    bundledOrca(),
    "/Applications/Orca.app/Contents/Resources/bin/orca",
    onPath("orca"),
  ].filter((path): path is string => {
    try {
      return !!path && statSync(path).isFile();
    } catch {
      return false;
    }
  });
}

export function engineRuntime(execPath = process.execPath) {
  return execPath.replace(
    /\.app\/Contents\/Resources\/runtime\/bun-aot\/orca-runtime$/,
    ".app/Contents/Frameworks/Orca Helper.app/Contents/MacOS/Orca Helper",
  );
}

/**
 * Starts the engine for one run folder: a script runtime on `cli`, detached with its
 * output in the run's log, so it outlives whoever started it (docs/orca-cli/s4.md). It gets a small explicit
 * environment and nothing named ORCA_*. ELECTRON_RUN_AS_NODE makes Orca's helper binary plain
 * Node; the engine drops it before it runs anything. `orca` is a CLI this process was told to use,
 * which the engine then accepts as well as the ones it finds itself. Settles when the engine exits.
 */
export function spawnEngine(
  cli: string,
  store: string,
  folder: string,
  orca?: string,
  force = false,
) {
  const env: Record<string, string> = {
    HOME: process.env.HOME ?? homedir(),
    PATH: process.env.PATH ?? "/usr/bin:/bin",
    GIT_TERMINAL_PROMPT: "0",
    ELECTRON_RUN_AS_NODE: "1",
  };
  for (const name of ["TMPDIR", "SSH_AUTH_SOCK"] as const) {
    const value = process.env[name];
    if (value) env[name] = value;
  }
  const log = openSync(engineLog(folder), "a", 0o600);
  const child = spawn(
    engineRuntime(),
    [
      cli,
      "__workflow-engine",
      "--store",
      store,
      ...(orca ? ["--orca", orca] : []),
      ...(force ? ["--force-resume"] : []),
      folder,
    ],
    { cwd: folder, env, detached: true, stdio: ["ignore", log, log] },
  );
  closeSync(log);
  child.unref();
  return new Promise((resolve) => {
    child.once("exit", resolve);
    child.once("error", resolve);
  });
}
