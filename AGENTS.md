# orca-workflow

This repository is an Orca plugin. It runs a workspace's workflow scripts (`.odw/workflows/*.js`) with the engine in `src/workflow/` and shows the runs in a panel. The command line tool is `src/cli/main.ts`, and the panel and the plugin's worker are in `plugin/src/`.

If `notes/AGENTS.local.md` exists, read it too: the maintainer's local rules.

## Before you say a change is done

`bun run verify` must pass. It runs the build, the type check, the linter, the document link check, and the tests. The type check is `bun check --no-script`, not `bunx tsc`.

## Before you change something, read this

| Before you change | Read |
| --- | --- |
| The build, a local install, a check in a running Orca, a call to `orca`, or a live agent run | [docs/DEVELOPING.md](docs/DEVELOPING.md) |
| How the engine calls the Orca CLI (`src/workflow/orca-runner.ts`, `machine.ts`, the fake `orca` in `tests/workflow/support/`) | [docs/orca-cli/README.md](docs/orca-cli/README.md) and the notes that the code's comments cite |
| A workflow script, the script API, or the authoring guide | [docs/WRITING-WORKFLOWS.md](docs/WRITING-WORKFLOWS.md). The command line tool embeds this file, and a test runs its example |
| A release or the files an install leaves on disk | [docs/RELEASE.md](docs/RELEASE.md) |

## Rules that hold only in this repository

- **The engine writes before it acts.** The journal is the only source of truth, and the run record is a projection of it. A resumed run sends the same calls again with the same arguments.
- **Only `src/workflow/run-store.ts` knows the layout of a run folder.** Do not build run paths or file names anywhere else.
- **Panel state logic lives in plain TypeScript, outside React hooks.** Panel text is English.
- **Import each file directly.** Do not re-export through an `index.ts` barrel file.
- **Do not edit the vendored files under `plugin/vendor/`.** They are copies of Affika UI. `SOURCE.json` records their hashes, and the build checks them. If a component is missing something, work around it in `plugin/src/`.
- **Live agent runs cost money.** Use the cheaper checks first, in the order that [docs/DEVELOPING.md](docs/DEVELOPING.md) gives. Install or remove plugins and start live runs only when the person you work for asks.
- **Commit scopes name an area:** `engine`, `cli`, `ui`, `packaging`, `scripts`, `tooling`, or `specs`. One commit has one scope. Use conventional commit types (`feat`, `fix`, `docs`, `refactor`, `test`, `chore`).
