# Orca Workflow

English | [한국어](README.ko.md)

Orca Workflow is a plugin for Orca, the desktop app that runs coding agents in worktrees. It runs scripted multi-agent workflows from a panel inside Orca.

A workflow is one JavaScript file in your project that runs several agents in a fixed order and hands back files. Each `agent()` call in the script becomes one Orca worker. The engine moves the script forward, checks each reply against a JSON Schema, and writes every step to a journal before it acts. If the engine dies, you can resume the run from the panel.

## Screens

<table>
  <tr>
    <td><img src="docs/images/progress.png" width="260" alt="Progress tab of a running release-notes workflow: three steps ran in parallel on Codex and Claude, and the last step is running"></td>
    <td><img src="docs/images/timeline.png" width="260" alt="Timeline tab of the same run: each phase and step on one time axis, with its duration and provider mark"></td>
    <td><img src="docs/images/result.png" width="260" alt="Result tab of the same run: where its record is kept, release-notes.md put into the workspace, and the child workspace of the agents"></td>
  </tr>
</table>

These are the built panel rendered in a browser with sample data.

## What you need

- macOS.
- Orca 1.4.247 or newer. The manifest, `plugin/orca-plugin.json`, sets this minimum in `engines.orca`.
- [Bun](https://bun.sh) to build. The project was built with Bun 1.4.4.
- The `orca` command line tool. The build calls `orca plugin types`. If `orca` is not on your `PATH`, set `ORCA_CLI_COMMAND` to its path.

## Install

To install from this checkout, build it and install the `plugin` folder:

```sh
bun install --frozen-lockfile
bun run build
orca plugin install <path to this checkout>/plugin
```

Orca asks you to approve the plugin's permissions: a trusted worker, `workspace:read`, and `storage:own`. [Developing](docs/DEVELOPING.md) explains the approval step.

To install a released version from Git:

```sh
orca plugin install domuk-k/orca-workflow
```

A release is a commit of its own that holds the built files, so this needs no Bun and no build. [Releasing the plugin](docs/RELEASE.md) explains how releases are made.

## Write a first workflow

The plugin's worker writes a launcher for its command line tool when it starts. The launcher is at `~/Library/Application Support/OrcaWorkflow/bin/orca-workflow`. Open the panel once to create it. In a checkout of this repository, `bun src/cli/main.ts` runs the same commands.

1. In your project root (the folder that holds `.git`), save this as `.odw/workflows/hello.js`:

	```js
	export const meta = {
	  name: "hello",
	  description: "Asks an agent for a short greeting and saves it.",
	  input: {
	    type: "object",
	    properties: { name: { type: "string", description: "Who to greet" } },
	    required: ["name"],
	    additionalProperties: false,
	  },
	};

	phase("Greet");
	const reply = await agent(`Write a one-line greeting for ${args.name}.`, {
	  label: "greet",
	  schema: {
	    type: "object",
	    properties: { line: { type: "string" } },
	    required: ["line"],
	    additionalProperties: false,
	  },
	});

	return { deliverables: [{ filename: "greeting.md", markdown: `# Greeting\n\n${reply.line}\n` }] };
	```

2. Save its test as `.odw/tests/hello.json`. The test gives a recorded reply for each agent, so no model is called:

	```json
	{
	  "workflow": "hello",
	  "cases": [
	    {
	      "name": "greets by name",
	      "args": { "name": "Ada" },
	      "replies": [{ "label": "greet", "reply": { "line": "Hello, Ada." } }],
	      "expect": { "files": { "greeting.md": ["Hello, Ada."] } }
	    }
	  ]
	}
	```

3. Check the script without running it:

	```sh
	"$HOME/Library/Application Support/OrcaWorkflow/bin/orca-workflow" workflow-check .odw/workflows/hello.js
	```

	The command prints `No findings.` and says whether a crashed run can be resumed.

4. Run the test:

	```sh
	"$HOME/Library/Application Support/OrcaWorkflow/bin/orca-workflow" workflow-test .odw/workflows/hello.js --show
	```

	The command prints `pass greets by name`, the contents of `greeting.md`, and `1 of 1 cases passed.`

5. In Orca, open the **Orca Workflow** panel in that project's workspace, select **hello**, enter a name, click **Run live**, and confirm. A live run starts a real agent and uses your model quota. **Run test** replays the recorded replies instead and calls no model.

[Writing a workflow](docs/WRITING-WORKFLOWS.md) is the full guide: the host functions (`agent`, `parallel`, `phase`, `log`, `exec`, `fetch`), the test file format, and the limits. `orca-workflow workflow-guide` prints the same guide, so an agent can write workflows for you.

## What the panel shows

The panel lists the workflows in `.odw/workflows/` of the workspace that has focus in Orca. A workflow has three views:

- **Run** builds a form from `meta.input` and starts a live run or a test run.
- **History** lists the workflow's past runs.
- **Flow** shows the phases and steps that the checker reads from the script, with its findings.

A run has three views:

- **Progress** shows each phase and its steps as they run.
- **Timeline** shows when each step started and how long it took. A step's details name its agent, model, effort, and tokens used.
- **Result** shows the files that the script returned.

**Put into workspace** copies a run's result files into `.odw/results/<workflow>-<first 8 characters of the run id>/` in your workspace. **Copy path** copies the path of the run's record folder. If the engine stopped, **Run remaining steps** resumes the run from its journal. The agents of a live run work in a child Orca workspace named `wf-<workflow>-<id8>`. **Clean up** deletes that workspace.

## Where things are stored

| What | Where |
| --- | --- |
| Run records and result files | `~/Library/Application Support/OrcaWorkflow/data/research-pilot/workflow-runs/`, one folder per workspace and workflow |
| Command line launcher | `~/Library/Application Support/OrcaWorkflow/bin/orca-workflow` |
| Files the agents of a live run wrote | The child Orca workspace `wf-<workflow>-<id8>` |
| Result files you put into the workspace | `<workspace>/.odw/results/` |

The folder name `research-pilot` is left from an earlier version of this plugin. It stays so that runs recorded under it remain visible. A run folder holds the journal (`journal.ndjson`), a copy of the script (`workflow.js`), the result files (`files/`), and the engine's output (`engine.log`). These folders are outside Orca's plugin folder, so updating the plugin keeps them.

## Source layout

| Path | Contents |
| --- | --- |
| `src/workflow/` | The engine: the script host, the Orca worker runner, the replay runner, the checker, the journal, and the run store |
| `src/cli/main.ts` | The command line tool. The plugin's worker and each run's engine process use the same code |
| `src/contracts/` | The request and reply shapes shared by the panel, the worker, and the engine |
| `plugin/src/` | The panel and the plugin's worker |
| `plugin/vendor/plain-agent-ui/` | UI components from Affika UI (MIT), copied unchanged |
| `scripts/` | Build, release, package check, document link check, and `dump-replies.ts` |
| `tests/` | Tests. They use a fake `orca` and call no model |

The build puts the worker, the panel, and the command line tool into `plugin/dist/` as JavaScript. There is no separate binary. The panel's requests run inside the plugin's worker. Each run's engine is a separate process that runs on the Node that ships with Orca.

## Verify a change

```sh
bun run verify
```

This command runs the build, the type check, the linter, the document link check, and the tests, in that order. `bun run check` runs only the fast checks. [Developing](docs/DEVELOPING.md) covers local installs and checks against a running Orca.

## Status and limits

- The version is 0.1.0. Only one Apple Silicon Mac has run it. Intel Macs are untested. Other operating systems are not supported, because the store path and the search for `orca` assume the macOS app layout.
- A live run spends your own agent quota. Each `agent()` call starts a worker on the agent and model you set in Orca, unless the script names one.
- The plugin runs a trusted worker with your OS user permissions. A workflow's `exec()` runs commands on your machine, and `fetch()` reaches the network. Both also run for real in a test run. Read a workflow before you run it.
- A run starts at most 30 agents in total and 8 at a time.
- If the plugin cannot find `orca`, live runs are unavailable. The panel says so and allows test runs only.
- Token counts come from the agents' own records, so the panel shows them only for Codex and Claude.

## License

MIT. See [LICENSE](LICENSE). The vendored files in `plugin/vendor/plain-agent-ui/` carry their own MIT license.

## Documents

- [Writing a workflow](docs/WRITING-WORKFLOWS.md): the guide for writing and testing a workflow.
- [Developing](docs/DEVELOPING.md): checks, local installs, and checks against a running Orca.
- [Releasing the plugin](docs/RELEASE.md): release commits, installing from Git, and what an install leaves on disk.
- [Orca CLI observations](docs/orca-cli/README.md): how the Orca CLI behaved on the versions tested, cited by the engine's comments.
- [Contributing](CONTRIBUTING.md): setup, the check a change must pass, and what a change should include.
- [AGENTS.md](AGENTS.md): rules for anyone, person or coding agent, who changes this repository.
