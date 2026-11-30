# Releasing the plugin

A release is what `orca plugin install <owner>/<repo>` installs. When Orca installs from Git, it does not build anything. It reads `orca-plugin.json` at the root of the repository. So a release is a commit of its own, apart from `main`, whose root holds only `orca-plugin.json` and the built `dist/`. Do not commit build output to `main`.

## Make a release

1. Raise `version` in `plugin/orca-plugin.json` and commit the change.
2. Run the checks. The build calls `orca plugin types` from your installed Orca CLI.

	```sh
	bun run verify
	```

3. Make the release commit and tag. The command refuses to run if a tracked file has changes that are not committed.

	```sh
	bun run release --out <new folder> --tag
	```

	The command builds `HEAD` and puts the files to install into `<new folder>`. It checks that they fit Orca's size limits (2,000 files and 50 MiB) and that they pass `orca plugin release-entry`. Then it makes a commit whose root is that folder and tags it `v<version>`. If an earlier release tag exists, its commit becomes the parent. The `release` field of the output is the entry to paste into a plugin catalog. Without `--tag`, the command makes only the folder and runs the checks. On 2026-11-27 a run without `--tag` gave a folder of 4.4 MB that held `orca-plugin.json` and `dist/`, and it passed the checks.

4. Push the tag. From this step on, other people can install the release.

	```sh
	git push origin v<version>
	```

5. To list the plugin in Orca's plugin list, make the repository public and add the `orca-plugin` topic. Only people with Git access to a private repository can install from it.

	```sh
	gh repo edit <owner>/<repo> --add-topic orca-plugin
	```

## Install a release

To install from Git:

```sh
orca plugin install <owner>/<repo>
```

To install from a checkout, build it first:

```sh
bun install --frozen-lockfile
bun run build
orca plugin install <path to this checkout>/plugin
```

The plugin id is `workflow`. Installed from a folder, its key is `local.workflow`. There is no setup command. The engine and the command line tool are JavaScript inside `dist/`, and they run on the Node that ships with Orca (`Orca Helper`).

## Know what an install leaves on disk

- **Orca's plugin folder.** Orca keeps the installed files under `~/Library/Application Support/orca/plugins/<key>/`.
- **The command line launcher.** The plugin's worker writes `~/Library/Application Support/OrcaWorkflow/bin/orca-workflow` each time it starts. The launcher is a shell script that runs the installed plugin's `dist/cli.mjs` on Orca's Node. On a new machine it exists only after the worker has started once, for example after you open the panel.
- **The run records.** The worker creates `~/Library/Application Support/OrcaWorkflow/data/research-pilot/` when it receives its first run request. Runs collect under `workflow-runs/` in that folder. The folder is outside Orca's plugin folder, so updating the plugin keeps it. The name `research-pilot` is from an earlier version of this plugin. It stays so that runs recorded under it remain visible.

To remove everything, uninstall the plugin in Orca and delete `~/Library/Application Support/OrcaWorkflow/`. Deleting `data/research-pilot/workflow-runs/` deletes every recorded run.

## Supported environments

- **macOS.** The store path (`~/Library/Application Support/OrcaWorkflow`) and the search for `orca` assume the macOS app layout. The search looks inside the running app bundle, then in `/Applications/Orca.app`, then on `PATH`. No code depends on the CPU architecture. Only one Apple Silicon Mac has run the plugin. Intel Macs are untested.
- **Orca 1.4.247 or newer.** This is `engines.orca` in the manifest.
- **Token counts.** The plugin reads them from the agents' own records, so it reads only Codex (`~/.codex`) and Claude (`~/.claude`).

## Known gaps

- **A replay run started by the panel's worker has not been watched in a real Orca.** On 2026-11-27 the engine ran on Orca's Node instead. It read the run list of a real store, and it resumed an interrupted replay run in a temporary store.
- **Without `orca`, there are no live runs.** If the plugin cannot find `orca`, the panel shows "Orca's command line tool was not found." and allows replay runs only.
