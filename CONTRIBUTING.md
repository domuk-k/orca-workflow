# Contributing

Thank you for looking. This page says how a change gets accepted.

## Set up

1. Install [Bun](https://bun.sh) and the Orca app. The build calls `orca plugin types`, so it needs the `orca` command line tool. If `orca` is not on your `PATH`, set `ORCA_CLI_COMMAND` to its path.
2. Run `bun install`.

To run the fast checks before each commit, opt in to the repository's git hook:

```sh
git config core.hooksPath .githooks
```

The hook runs `bun run check` (type check, lint, and the document link check). `bun install` does not set this for you.

[Developing](docs/DEVELOPING.md) covers local installs and checks against a running Orca.

## The one gate

```sh
bun run verify
```

This runs the build, the type check, the linter, the document link check, and the tests. It must pass on your machine before you propose a change.

There is no hosted CI. The build calls `orca plugin types`, which needs the Orca app's command line tool, so the checks run on the contributor's machine.

## What a change should include

- A test that fails without the change. The tests use a fake `orca` and call no model.
- For a change that touches the journal, resuming a run, or files written into a person's workspace: say in the description how you checked it against a crash at each step. The engine writes to its journal before it acts, and a resumed run must send the same calls with the same arguments.

## Commit messages

Use conventional commit types (`feat`, `fix`, `docs`, `refactor`, `test`, `chore`) with one of the scopes that [AGENTS.md](AGENTS.md) lists: `engine`, `cli`, `ui`, `packaging`, `scripts`, `tooling`, `specs`. One commit has one scope. For example: `fix(engine): keep the journal's last line when the engine stops`.

## What will be declined

- Behaviour changes to the vendored files under `plugin/vendor/`. They are copied unchanged from their source, and the build checks their hashes.
- Renames of on-disk names that existing runs depend on, such as the store folder. Runs recorded under the old name would disappear from the panel.

## Questions

Ask in [GitHub issues](https://github.com/domuk-k/orca-workflow/issues).
