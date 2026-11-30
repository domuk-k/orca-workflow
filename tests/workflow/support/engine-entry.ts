// What the compiled CLI's `__workflow-engine` does, without the CLI: one engine for one run folder.
import { runEngine } from "../../../src/workflow/run-engine";

// The fake Orca a test passes, as the CLI passes the `--orca` it was given, then `--force-resume`.
process.exit(
  await runEngine(
    process.argv[2] as string,
    process.argv[3],
    process.argv[4] === "--force-resume",
  ),
);
