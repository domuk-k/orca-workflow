# Developing

Read this to build, install, and check a change to this repository. The [README](../README.md) says what the plugin does. [Releasing the plugin](RELEASE.md) covers releases.

## Run the checks

| Command | What it does | Time |
| --- | --- | --- |
| `bun run check` | Type check (`bun check --no-script`), lint (`biome check .`), and the document link check (`scripts/check-doc-links.ts`) | About 1 s |
| `bun run test` | All tests | About 1 min |
| `bun run build` | Builds the worker, the panel, and the command line tool into `plugin/dist/`, and checks the hashes of the vendored files. It calls `orca plugin types`, so it needs the `orca` command | A few seconds |
| `bun run verify` | Build, check, and tests, in that order | About 1 min |

The type check is `bun check --no-script`, not `bunx tsc`.

`git config core.hooksPath .githooks` makes `bun run check` run before each commit. Nothing sets this for you. The hook checks the working tree, not the staged content. If another process is editing files at the same time, the hook can fail because of that process.

The tests need no environment variables and no setup. They use a fake `orca` and call no model.

## Install the plugin in your Orca

```sh
bun run build
orca plugin install <path to this checkout>/plugin --json
```

- Exit code 3 means Orca asks for approval. Check that the reply lists three permissions: `trusted-worker`, `workspace:read`, and `storage:own`. Then run the command again with `--approve <fingerprint>`.
- The plugin key is `local.workflow`. The panel id is `review`.
- If you install from a different source folder, Orca asks for approval again, even when the permissions are the same.

## Know what is on disk

| What | Where |
| --- | --- |
| Run records and result files | `~/Library/Application Support/OrcaWorkflow/data/research-pilot/workflow-runs/`. The folder name is from an earlier version. Renaming it hides the runs recorded before |
| The command line launcher | `~/Library/Application Support/OrcaWorkflow/bin/orca-workflow`. The worker writes this shell script each time it starts. It runs the installed plugin's command line tool on the Node that ships with Orca |
| Files the agents of a live run wrote | The child Orca workspace `wf-<workflow>-<id8>` that each live run creates. The panel's **Clean up** deletes it |

To drive a run from a shell, pass `workflow-run --workspace <dir> [--orca <path>] [--store <dir>]` to the launcher and write the request as JSON to stdin. `workflow-list --workspace <dir>` lists a workspace's workflows. If you pass a temporary folder as `--store`, the real store stays untouched.

## Your own Orca is live while you develop

The Orca you develop against is probably the one you work in. Some commands change it. Others only look.

These commands change your Orca:

- Installing, updating, or removing a plugin.
- `orca worktree activate` and `orca open`. They change the view and the focus.
- Creating or deleting workspaces and terminals. A live run creates a child workspace.
- Restarting Orca or changing its settings. Quitting Orca kills every agent process.

These commands only look: `orca plugin shot`, `orca plugin list`, and `orca plugin logs`. `orca plugin dev load` adds a plugin, but a renamed copy leaves your installed plugin alone. The next section explains how.

## Look at the real panel without changing your install

- `orca plugin shot local.workflow --panel review --out <file.png>` takes a screenshot of the panel. It opens the panel again to take the shot, so the first image can show the loading state. Take a second shot a few seconds later.
- The panel shows only the workflows of the workspace that has focus in Orca. If the focus is somewhere else, the panel shows "No workflows yet" or a different list.
- To look without touching the installed plugin, copy the built `plugin/` folder and change `id` in the copy's `orca-plugin.json`. Then load the copy with `orca plugin dev load <copy>`. To test only the worker, use `orca plugin dev request <dev key> workflow.list --data '{}'`. When you are done, run `orca plugin dev unload <copy>`.
- The dev copy's worker also writes `bin/orca-workflow`, over the installed plugin's launcher. After you unload the copy, open the installed plugin's panel once so that its worker writes the launcher again.
- Orca's request channel refuses a request that holds an `undefined` value before the request reaches the worker. The fake channel in the tests must refuse it the same way.

## Use the cheaper checks first

A live agent run costs money. Use the first check on this list that can answer your question:

1. A replay run with recorded replies: `workflow-test`, or **Run test** in the panel. It calls no model.
2. The fake Orca CLI that the tests use (`tests/workflow/support/fake-orca.*`). It calls neither Orca nor a model.
3. A real session with a model id that does not exist. Orca does real work, but no model is called.
4. A small live run on the cheapest model.
5. A full live run.

A script's `exec()` and `fetch()` run for real, in a replay run too.

## Compare replies before and after an engine or store change

If a change to the engine or the store must not change behaviour, compare the run service's replies on a copy of a real store. Run `scripts/dump-replies.ts` once on the old code and once on the new code:

```sh
cp -R ~/Library/Application\ Support/OrcaWorkflow/data/research-pilot /tmp/store-copy
mkdir -p /tmp/head && git archive HEAD | tar -x -C /tmp/head
bun scripts/dump-replies.ts --store /tmp/store-copy --workspace <workspace> --out /tmp/before.json --cli /tmp/head/src/cli/main.ts
bun scripts/dump-replies.ts --store /tmp/store-copy --workspace <workspace> --out /tmp/after.json
diff /tmp/before.json /tmp/after.json
```

## Expect these Orca CLI behaviours

[Orca CLI observations](orca-cli/README.md) holds the evidence and the counts. These are the behaviours that catch people most often:

- The plugin worker runs on Orca's Node (`ELECTRON_RUN_AS_NODE=1`), and its environment has no `ORCA_*` variables. The engine finds `orca` from the worker's executable path, inside the app bundle ([s4.md](orca-cli/s4.md)).
- A process that the worker starts detached keeps running after the worker exits. The engine starts that way ([s4.md](orca-cli/s4.md)).
- Quitting the Orca app kills every agent process. Runs, dispatches, and unread reports stay. When Orca starts again, it resumes each worker on the same dispatch ([s14.md](orca-cli/s14.md)).
- `worktree create` has no retry id. Creating a workspace again with the same name is not refused. Orca adds `-2` to the name instead ([s12.md](orca-cli/s12.md)).
- `worktree rm` removes a workspace that holds untracked files only with `--force`. The branch stays ([s12.md](orca-cli/s12.md)).
- If you send an accepted `--retry-request` id again with the same arguments, Orca returns the recorded outcome and starts nothing. The same id with a different `--from` gives `request_mismatch` ([g4-g3.md](orca-cli/g4-g3.md) G4.2 and G4.3, [s1.md](orca-cli/s1.md) item 2).
