# Writing a workflow

A workflow is one JavaScript file that runs several agents in a fixed order and hands back files. A person starts it from the Flow panel, watches its steps, and can resume it after a crash. You write the file and its test; the person runs it live.

In the commands below, `WF` stands for the CLI. Substitute it; do not run `WF` literally.

```text
"$HOME/Library/Application Support/OrcaWorkflow/bin/orca-workflow"
```

## Steps

1. **Write the workflow** at `.odw/workflows/<name>.js` in the project root (the folder that holds `.git`). Use the file shape and the host functions below. Done when every agent the task needs is an `agent()` call with a `label` and a `schema`.
2. **Check it.** Run `WF workflow-check .odw/workflows/<name>.js`. Each finding names a line, a rule and a fix. Apply the fix and run it again. Done when it reports no errors and every remaining warning is one you can justify in one sentence.
3. **Write the test** at `.odw/tests/<name>.json`: a case with example `args` and a recorded reply for every agent, shaped as that agent's `schema` demands. Add a case for each branch the task describes (a step that fails, a loop that runs again, a run that must fail), and give each case an `expect` that states what the task asked of that branch. Done when every branch has a case with an `expect`.
4. **Test it.** Run `WF workflow-test .odw/workflows/<name>.js`. It runs the real script with the recorded replies standing in for the agents, so no model is called. Add `--show` to print each result file and read it once. Done when every case prints `pass` and each file reads as the task asked.
5. **Report** the two file paths, the last line of each command's output, and any warning you kept with its reason. Starting a live run is the person's call: it spends model usage.

## Commands

| Command | Use |
|---|---|
| `WF workflow-check <file> [--json]` | Reads the file without running it. Exit 0 with no errors, 1 with errors. `--json` gives the findings, the outline of phases and steps, and whether a run can be resumed. |
| `WF workflow-test <file> [--case <name>] [--show]` | Runs the cases in `.odw/tests/<name>.json`. `--case` runs one; `--show` prints the result files. Exit 0 when every case passed. |
| `WF workflow-guide` | Prints this guide. |

## File shape

```js
export const meta = {
  name: "compare-notes",
  description: "Summarises two notes and says where they disagree.",
  input: {
    type: "object",
    properties: {
      first: { type: "string", description: "The first note" },
      second: { type: "string", description: "The second note" },
    },
    required: ["first", "second"],
    additionalProperties: false,
  },
};

const summary = {
  type: "object",
  properties: { points: { type: "array", items: { type: "string" } } },
  required: ["points"],
  additionalProperties: false,
};

phase("Summarise");
const [a, b] = await parallel(
  [
    () => agent(`List the claims in this note.\n\n${args.first}`, { label: "first", schema: summary }),
    () => agent(`List the claims in this note.\n\n${args.second}`, { label: "second", schema: summary }),
  ],
  { minOk: "all" },
);

phase("Compare");
const verdict = await agent(
  `Where do these two lists disagree?\n\nA: ${a.points.join("; ")}\n\nB: ${b.points.join("; ")}`,
  {
    label: "compare",
    schema: {
      type: "object",
      properties: { differences: { type: "array", items: { type: "string" } } },
      required: ["differences"],
      additionalProperties: false,
    },
  },
);

return {
  deliverables: [
    { filename: "differences.md", markdown: `# Differences\n\n${verdict.differences.map((d) => `- ${d}`).join("\n")}\n` },
  ],
};
```

- **`meta` comes first** and holds only literals, because the panel reads it without running the file. `meta.input` is a JSON Schema of `type: "object"`; the panel builds its form from it and the host checks `args` against it before the body runs. A property left out of `required` is optional, so the body must treat a missing or empty value as absent.
- **The body runs top to bottom** with top-level `await`, and ends with a top-level `return`.
- **The file stands alone.** The host injects seven names and nothing else is in scope: `args`, `agent`, `parallel`, `phase`, `log`, `exec`, `fetch`. Helper functions live in the same file.
- **The body is replayed on resume.** A resumed run executes the file again and expects the same calls in the same order, so every value that shapes a call comes from `args` or from an earlier agent's reply. Put anything time-dependent or random into `args`.

## Host functions

| Call | What it does |
|---|---|
| `await agent(prompt, { label, schema, agent?, model?, effort? })` | Runs one Orca agent to its reply. With `schema` the reply must be JSON that satisfies it and the call resolves to the parsed value; the host tells the agent the schema and enforces all of it, value rules such as `minimum`, `enum` and `minItems` included. Without `schema` the call resolves to the reply's text. A failed agent or a reply that breaks its schema throws, which fails the run. |
| `await parallel(jobs, { minOk })` | Runs the jobs side by side and resolves to their results in order. Each job is a function: `() => agent(…)`. A job that fails, a reply that breaks its schema included, leaves `null` in its place. `minOk` sets how many must succeed or the call throws: `"all"`, a count (`2` means at least two), or a fraction below 1. Without it the call never throws, so check each result for `null`. A `null` carries no reason; the failure's text is in the run's record. |
| `phase(title)` | Groups the steps that follow under this title in the panel. Calling it inside a loop with a new title each time gives each round its own group. |
| `log(message)` | Adds a line to the run's record. |
| `await exec(command, options?)` | Runs a command on the person's machine; resolves to `{ stdout, stderr, exitCode, timedOut }`. An array runs without a shell. |
| `await fetch(url, init?)` | The standard `fetch`. |

- **`label`** names the step in the panel and matches the step to its recorded reply. Give each agent outside a loop its own label; agents made in a loop or a `map` may share one.
- **`schema`** is how one step's output reaches the next as data. Declare every property you read later, list them in `required`, and set `additionalProperties: false`. The agent sees the whole schema, so a property's `description` is an instruction to it.
- **`agent`, `model`, `effort`** pin where a step runs (for example `agent: "claude"`, `model: "claude-haiku-5-5"`, `effort: "low"`). Leave them out unless the person named a model: the step then runs on what they set in Orca.
- **A prompt carries everything its agent needs.** Each agent starts with no memory of the other steps, so paste earlier results into the prompt. Agents of one run share a workspace folder, so a later agent can read a file an earlier one wrote if the prompt names its path.
- **`exec` and `fetch` are real everywhere.** A workflow that calls either cannot be resumed after a crash, and the panel says so before the run. `workflow-test` also runs them for real: the command executes in the project folder and the request goes to the network. Prefer giving the work to an agent.
- **Limits.** A run starts at most 30 agents in total and 8 at a time.

## Result files

The value the body returns is the run's result. `deliverables` become the files the person opens in the panel.

```js
return { deliverables: [{ filename: "report.md", markdown: "# Report\n…" }] };
```

Filenames end in `.md`, start with a letter or digit, use only letters, digits, `.`, `_` and `-`, and are unique within the run even when compared without regard to case. For example, choose only one of `Report.md` and `report.md`.

## Test file

```json
{
  "workflow": "compare-notes",
  "cases": [
    {
      "name": "two short notes",
      "args": { "first": "Rent rises in May.", "second": "Rent rises in June." },
      "replies": [
        { "label": "first", "reply": { "points": ["Rent rises in May"] } },
        { "label": "second", "reply": { "points": ["Rent rises in June"] } },
        { "label": "compare", "reply": { "differences": ["The month of the rent rise"] } }
      ],
      "expect": { "files": { "differences.md": ["- The month of the rent rise"] } }
    },
    {
      "name": "one note cannot be read",
      "args": { "first": "Rent rises in May.", "second": "Rent rises in June." },
      "replies": [
        { "label": "first", "reply": { "points": ["Rent rises in May"] } },
        { "label": "second", "fail": "timed out" }
      ],
      "expect": { "fails": "minOk" }
    }
  ]
}
```

- **Matching.** An agent takes the first entry in which every key given (`label`, `phase`, `prompt`) matches. `label` and `phase` accept `*` and `?`; `prompt` matches when the agent's prompt contains that text. An entry with `"once": true` answers one agent and is then used up, so agents sharing a label take such entries in file order: that is how a loop gets a different reply each round. When they are used up the agent falls to the next matching entry, then to the default. Entries left unused do not fail a case, so state the round count in `expect` when it matters. To single out one agent among several with the same label, add `prompt` with text only its prompt holds, for example `{ "label": "angle", "prompt": "angle: risk", "fail": "timed out" }`.
- **Replies.** `reply` is the agent's answer: an object for an agent with a `schema`, a string for one without. `"fail": "reason"` makes that agent fail, and `"empty": true` makes it answer with nothing; use them in a second case to see what the workflow does when a step goes wrong.
- **Defaults.** A case's `default` entry answers every agent no entry matches. Without one, an unmatched agent fails the case and the output names its label.
- **`args`** must satisfy `meta.input`.
- **`expect`** states what the case must produce. `"files"` maps a result file to strings it must contain: `{ "files": { "report.md": ["## Summary", "did not reach the bar"] } }`. `"fails"` says the run must fail, with this text in its failure: `{ "fails": "minOk" }`. A case uses one or the other. Without `expect` a case passes whenever the run does. The panel and the CLI check the same expectations. The panel records the verdict when the test ends, so an expected failure can be a passing test.
- **Recorded replies are checked like live ones.** A reply that breaks its agent's `schema` makes that agent fail in the test, as it would in a live run.

A passing test proves the script's wiring: every call is made, every reply fits its schema, and the result files are produced. It does not judge the prompts. Say so in your report rather than claiming the workflow's answers are good.
