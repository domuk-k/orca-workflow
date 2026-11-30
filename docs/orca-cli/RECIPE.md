# How to run an Orca supervised worker from a non-agent process

Observed on Orca 1.4.271 on 2026-11-23. Raw captures are not published. Use exactly this path. Do NOT call `orca orchestration ...` with your inherited environment: you run inside an Orca agent session, so a worker you start that way reports into the parent chat.

## The clean CLI

A small shell script, `clean-orca.sh`, runs `orca` under `env -i` with only HOME and PATH set, so no Orca session variables leak in. Call it `ORCA` below. Add `--environment local` to every command.

## Sequence

1. Coordinator terminal (a plain shell tab; give it a title that names your gate):
   `ORCA terminal create --environment local --worktree "path:<repo>" --title "<gate> coordinator" --json`
   The handle is at `.result.terminal.handle` (`term_…`).
2. Start a worker. Write the spec to a file with your file tool, never a heredoc:
   `ORCA orchestration worker-start --environment local --from <handle> --spec-file <path> --task-title "<title>" --worktree "path:<repo>" --agent codex --json`
   Receipt (about 4 s): `.result.dispatchId` (`ctx_…`), `.result.taskId`, `.result.runId` (`run_…`), `.result.mode` (was `structured`), `.result.terminal` (`structworker_…`). Later starts in the same Run add `--run <runId>`.
   Other flags that exist: `--model <id>`, `--effort <level>`, `--timeout-ms <n>`, `--retry-request <id>`, `--worktree new-child --name <n>` (creates a branch: do NOT use it).
3. Wait for the report:
   `ORCA orchestration check --environment local --terminal <handle> --run <runId> --wait --timeout-ms 150000 --json`
   A finished worker gives `.result.messages[]` with `type: "worker_done"`, `body` (the text the worker reported; a JSON body came back verbatim), and `payload.outcome` (`succeeded`). `check` marks the batch handled. `--peek` reads without marking.
4. Inspect: `ORCA orchestration worker-show --environment local --dispatch <dispatchId> --json --full` and `ORCA orchestration worker-read --environment local --dispatch <dispatchId> --json` (a normalized transcript: `.result.transcript.messages[]` with `role` and `blocks`).
5. Stop a running worker: `ORCA orchestration worker-stop --environment local --dispatch <dispatchId> --json` gave `state: "stopped"`, `processAction: "closed_agent_terminal"` in about 1 s.
6. Clean up when you finish: `ORCA terminal close --environment local --terminal <handle> --json`. Finished workers' terminals were released by Orca on their own (`ORCA orchestration worker-list --environment local --run <runId> --json`).

## Spec wording that worked

"Throwaway test for a prototype. Do not read, create, or edit any file … Report done with a body that is exactly this JSON on one line and nothing else: {…}". The worker is told by Orca how to report (`worker_done`); you only say what the body must be.

## Rules

- The repo at `<repo>` is the user's live checkout, and another session commits there. Workers run in it: every spec must forbid file edits unless your gate is about edits, and then only inside a scratch folder you name under `<scratch>/gates/`.
- Each worker start is a paid model call on the user's account. Stay within the budget in your brief.
- Never run `orca worktree activate`, never create worktrees or branches, never commit.
- Raw JSON replies go to files under the gates folder; your report quotes only the fields that matter.
