import guide from "../../docs/WRITING-WORKFLOWS.md" with { type: "text" };
import {
  WorkflowRunReplySchema,
  WorkflowRunRequestSchema,
} from "../contracts/workflow-run";
import { listWorkflowDefinitions } from "../workflow/catalog";
import { findOrca, openStore, spawnEngine } from "../workflow/machine";
import { runEngine } from "../workflow/run-engine";
import { handleWorkflowRun } from "../workflow/run-service";
import { isRunFolder } from "../workflow/run-store";

/** The cap on a `workflow-run` request read from stdin. */
const MAX_INPUT_BYTES = 32 * 1024;

function options(args: string[]): {
  words: string[];
  flags: Map<string, string | true>;
} {
  const words: string[] = [];
  const flags = new Map<string, string | true>();
  for (let index = 0; index < args.length; index++) {
    const item = args[index];
    if (!item) continue;
    if (!item.startsWith("--")) {
      words.push(item);
      continue;
    }
    if (flags.has(item)) throw new Error(`${item} is given twice.`);
    const next = args[index + 1];
    if (next && !next.startsWith("--")) {
      flags.set(item, next);
      index++;
    } else flags.set(item, true);
  }
  return { words, flags };
}
function stringOption(flags: Map<string, string | true>, name: string): string {
  const value = flags.get(name);
  if (typeof value !== "string") throw new Error(`${name} needs a value.`);
  return value;
}
async function stdinJson(): Promise<unknown> {
  let bytes = 0;
  const chunks: Buffer[] = [];
  for await (const raw of process.stdin) {
    const chunk = Buffer.isBuffer(raw) ? raw : Buffer.from(raw);
    bytes += chunk.length;
    if (bytes > MAX_INPUT_BYTES)
      throw new Error("The workflow-run request is over 32 KiB.");
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}
const AUTHORING_USAGE = `Usage:
  orca-workflow workflow-check <file> [--json]
  orca-workflow workflow-test <file> [--case <name>] [--show]
  orca-workflow workflow-guide`;

/**
 * The authoring commands need no manifest, store, Orca or network. The checker loads TypeScript,
 * so it is imported only here and never on the engine's path.
 */
async function authoring(command: string, args: string[]) {
  const words: string[] = [];
  let json = false;
  let show = false;
  let caseName: string | undefined;
  for (let index = 0; index < args.length; index++) {
    const item = args[index] as string;
    if (command === "workflow-check" && item === "--json") json = true;
    else if (command === "workflow-test" && item === "--show") show = true;
    else if (
      command === "workflow-test" &&
      item === "--case" &&
      args[index + 1] !== undefined &&
      caseName === undefined
    )
      caseName = args[++index];
    else if (item.startsWith("--")) return usage(`Unknown option ${item}.`);
    else words.push(item);
  }
  if (command === "workflow-guide") {
    if (words.length) return usage("workflow-guide takes no arguments.");
    process.stdout.write(guide.endsWith("\n") ? guide : `${guide}\n`);
    return 0;
  }
  const [file, ...extra] = words;
  if (!file || extra.length) return usage(`${command} takes one file.`);
  const { checkCommand, testCommand } = await import("../workflow/authoring");
  const { exitCode, output } =
    command === "workflow-check"
      ? checkCommand(file, json)
      : await testCommand(file, caseName, show);
  process.stdout.write(`${output}\n`);
  return exitCode;
}
function usage(problem: string) {
  process.stderr.write(`${problem}\n${AUTHORING_USAGE}\n`);
  return 2;
}

async function main(): Promise<void> {
  // Only Orca's helper binary needs it, to start as Node; nothing this process runs should see it.
  delete process.env.ELECTRON_RUN_AS_NODE;
  const [first, ...rest] = process.argv.slice(2);
  if (
    first === "workflow-check" ||
    first === "workflow-test" ||
    first === "workflow-guide"
  ) {
    process.exitCode = await authoring(first, rest);
    return;
  }
  try {
    const { words, flags } = options(process.argv.slice(2));
    const [command, ...positional] = words;
    const store = () =>
      openStore(
        flags.has("--store") ? stringOption(flags, "--store") : undefined,
      );
    if (command === "workflow-list" && !positional.length) {
      const workspace = flags.has("--workspace")
        ? stringOption(flags, "--workspace")
        : null;
      const result = listWorkflowDefinitions(workspace);
      process.stdout.write(`${JSON.stringify(result)}\n`);
      return;
    }
    if (command === "workflow-run" && !positional.length) {
      const request = WorkflowRunRequestSchema.parse(await stdinJson());
      const orca = flags.get("--orca");
      const given = typeof orca === "string" ? orca : undefined;
      const root = store();
      const cli = process.argv[1] as string;
      const reply = await handleWorkflowRun(request, {
        storeRoot: root,
        workspace: stringOption(flags, "--workspace"),
        orca: findOrca(given),
        spawnEngine: (folder, spawned) =>
          spawnEngine(cli, root, folder, given, spawned?.force),
      });
      process.stdout.write(
        `${JSON.stringify(WorkflowRunReplySchema.parse(reply))}\n`,
      );
      return;
    }
    if (command === "__workflow-engine" && positional.length === 1) {
      const folder = positional[0] as string;
      if (!isRunFolder(store(), folder))
        throw new Error("Invalid workflow run directory");
      const orca = flags.get("--orca");
      process.exit(
        await runEngine(
          folder,
          typeof orca === "string" ? orca : undefined,
          flags.has("--force-resume"),
        ),
      );
    }
    throw new Error(
      "Use workflow-list, workflow-run, workflow-check, workflow-test or workflow-guide.",
    );
  } catch (error) {
    process.stdout.write(
      `${JSON.stringify({
        ok: false,
        error: {
          code: "invalid_input",
          message:
            error instanceof Error
              ? error.message.slice(0, 2000)
              : "The request could not be read.",
        },
      })}\n`,
    );
    process.exitCode = 1;
  }
}
await main();
