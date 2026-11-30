# Orca CLI observations

These notes record how the Orca CLI behaved when the engine's runner was built. Each note names the Orca version and the date it was observed on. They are not documentation of Orca. Orca does not promise any of this, and a later version can behave differently. When a comment in the code and a note disagree with the Orca you run, trust what you observe and update both.

The engine's comments cite these notes by file and item, for example `(s1.md item 5)` or `(s3.md A4)`. The cited code is mostly in `src/workflow/orca-runner.ts`, `src/workflow/machine.ts`, `src/workflow/script-host.ts`, and the fake `orca` in `tests/workflow/support/`.

## Read an item

- An item id (a number in `s1.md`, `A4` or `C10` in `s3.md`, `G4.3` in `g4-g3.md`) stays the same, because the code cites it.
- "Observed" means the behaviour was seen in a real Orca. A count such as "Confirmed (3×)" says how often. "Inferred" means it follows from what was observed but was not seen. "Guess" and "Not verified" mean what they say.
- File names such as `s1raw/status.json` or `s12/create.json` name the raw captures that an item rests on. The raw captures are not published, because they hold the handles, paths, and session ids of the machine they came from. Ids in the notes are replaced by placeholders such as `<T1>` or `<run A>`.
- The calls ran through a wrapper that starts `orca` under `env -i` with only `HOME` and `PATH`. [RECIPE.md](RECIPE.md) explains why.

## The notes

| Note | Orca version | What it covers |
| --- | --- | --- |
| [RECIPE.md](RECIPE.md) | 1.4.271 | How to start a supervised worker from a process that is not an agent, and why the inherited agent environment must be dropped |
| [g4-g3.md](g4-g3.md) | 1.4.271 | G4: whether `--retry-request` makes a start idempotent. G3: what the coordinator terminal must be |
| [g8-g9-g10.md](g8-g9-g10.md) | 1.4.271 | G8: a worker in a folder that is not a git repository. G9: a worker on another agent. G10: where to read a worker's token usage |
| [s1-guesses.md](s1-guesses.md) | 1.4.272 | The runner's guesses about the CLI, with a verdict and evidence for each |
| [s1.md](s1.md) | 1.4.272 | Summary of the S1 verdicts by item number, and the changes they asked of the runner |
| [s2.md](s2.md) | 1.4.272 | Starting several workers at the same time |
| [s3.md](s3.md) | 1.4.271 | Reading mail without consuming it, finding a start whose reply was lost, and the start options (`--model`, `--effort`) |
| [s4.md](s4.md) | 1.4.272 | How a plugin worker finds `orca`, and whether a detached child outlives the worker |
| [s12.md](s12.md) | 1.4.272 | Grouping a run's sessions under a child workspace, and removing that workspace |
| [s14.md](s14.md) | 1.4.271 | What an Orca app restart leaves behind |
