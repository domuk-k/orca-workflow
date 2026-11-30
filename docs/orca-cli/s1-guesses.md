# Guesses left after stage 2, to check against the real Orca in S1

Raw captures (the `s1raw/` folder and the capture names in parentheses, such as `g8-T2-runuse-1`) are not published. The names stay so each verdict can be traced to its evidence.

From the runner subagent's report (2026-11-24). Not every one carries the word "Guess" in a code comment, so this list is the source.

Verdicts added by spike S1 on 2026-11-24. Orca reported `appVersion: "1.4.272"` (`s1raw/status.json`), not 1.4.271. Raw replies are in `s1raw/`. Each call has `<name>.json` (stdout), `<name>.exit` and, when there was any, `<name>.err` (stderr). The summary and change lists are in [s1.md](s1.md).

Handles used: `<T1>`, `<T2>`, `<T3>`, `<TX>` (four real terminal handles), and an unknown but well-formed all-zero UUID handle. Runs: A (made by T1), RC (made by T3), RX (made from TX after TX was closed). Below, `<run A>` and the like stand for the real Run ids in Orca's messages.

## In `src/workflow/orca-runner.ts`
1. `terminal_not_found` is the error code for a closed or unknown `--from`. Only `no_active_sender_terminal` and `consumer_fenced` were observed.

   **Wrong.** `terminal_not_found` never appeared. The codes I saw:
   - An unknown handle (well-formed or garbage) as `--from` or `--terminal`: exit 1, `error.code: "stable_pane_required"`, `"The coordinator terminal has no stable pane identity."` (`run-create` and `run-use` add `" Run this command inside a live Orca terminal."`). Seen on `run-create` twice, `check --peek`, consuming `check`, `run-use` (`g1-runcreate-unknown-from`, `g1-runcreate-garbage-from`, `g1-check-unknown-terminal`, `g1-consume-unknown-terminal`, `g1-runuse-unknown-from`).
   - An unknown handle on `worker-start`: `consumer_fenced`, `"worker-start needs the coordinator bound to the Run, or a worker on an active Dispatch in it."` The binding check runs before the sender check (`g1-start-unknown-from`).
   - An unknown handle on `terminal close`: `terminal_handle_stale` (`g1-terminal-close-unknown`).
   - A closed handle is not refused as a sender at all. `run-create --from <closed>` succeeded (`g1-runcreate-closed-from`), and so did `run-use --from <closed>` (`g13-T3closed-runuse`) and `send --from <closed>` (`g13-TX-send-from-closed`). `terminal show` for it says `orphaned: true`, `connected: false`, `exitCause.kind: "operator_close"` (`term-TX-show-after-close`). A closed handle is refused only where the Run binding matters, with `consumer_fenced` (items 8, 13).
   - Observed once each.

2. A `run-create` replay from a different `--from` is a `request_mismatch`, as `worker-start`'s is. So a new coordinator notes a new run intent; at worst one empty Run is left.

   **Confirmed by observation** (once). The same `--retry-request` from T1 replayed (`mutation.replayed: true`, `g2-runcreate-T1-replay`). From T2 it gave exit 1, `request_mismatch`, `"Mutation request … was already used with different input."` (`g2-runcreate-T2-sameid`). Adding `--full` did not count as different input.

3. `run-use` again from the same terminal is harmless.

   **Confirmed by observation** (3 times). T2 ran `run-use` twice in a row. Both succeeded, both `coordinator_handle: T2`, and `consumer_generation` stayed at 2. Each call got a fresh `mutation.requestId` (`g8-T2-runuse-1`, `g3-T2-runuse-2`). `run-use` from the terminal that was already bound also succeeded (`g8-T1-runuse-again`).

4. `agent installed` accepts `--environment local`.

   **Confirmed by observation** (once). Exit 0, `result.agents[]` with `id`, `name`, `default` (codex `default: true`) (`g4-agent-installed`).

5. `--limit 1000` on `inbox` covers one Run's mailbox.

   **Confirmed by observation**, for what can be observed (once each). `--limit` is honoured up to at least 1000. `inbox --limit 1000 --full` across all mailboxes returned exactly 1000 rows (`g5-inbox-all-limit1000`), and S3 got 3137 rows with `--limit 100000`. `--run A --limit 2` returned 2 of A's 3 messages (`g5-inbox-run-limit2`). Rows come newest first. The reply has only `messages` and `count`, with no cursor or truncation flag. So a Run with more than 1000 messages would silently lose its OLDEST mail, which is where the early reports are. I did not fill a Run with 1000 messages.

6. A CLI call that prints no reply is treated like Orca being down and retried. Every retried mutation carries a noted id except `terminal create`, which can leave an orphan tab.

   **Not verified.** I could not make the CLI print an empty stdout. Every refusal I hit printed a JSON `{"ok":false,"error":{…}}` on stdout with exit 1, plus `error: <code>: <message>` on stderr. That covers an unknown command, an unknown flag and a missing required flag, all `invalid_argument` (`g6-unknown-subcommand`, `g6-bad-flag`, `g6-missing-required`). One case prints no JSON: `--help --json` prints plain help text with exit 0 (`g6-help-with-json`). The runner never passes `--help`. The second half is documented: `terminal create --help` lists no `--retry-request` (`help-terminal-create`), so a retried `terminal create` can leave a second tab.

7. A lost-terminal reply to the FIRST send of a start means nothing started; the start is sent again from the new coordinator under its own id. (Over-caution: dying between that coordinator change and the new start note ends the step `unknown`.)

   **Confirmed by observation** (3 times) for the reply Orca actually gives, `consumer_fenced`. A first send refused from an unbound live terminal (`g14-start-from-unbound-T2`), an unknown handle (`g1-start-unknown-from`) and a closed handle on an unbound Run (`g7-start-closed-unbound`) each left no worker (`g14-worker-list`, `g1-worker-list-after-unknown`, `g7-worker-list-RX`). Two of them left no receipt (`request-show` `absent`, `g14-request-show`, `g7-request-show-refused`). Caveat: a closed coordinator does not always give a lost-terminal reply. A closed handle that is still bound to the Run starts a worker normally (paid worker 1, `g7-start-closed-bound`). It reported `succeeded`. The over-caution can be removed with item 12 (see [s1.md](s1.md)).

8. `consumer_fenced` means "this terminal has not taken the Run", so the runner replaces the coordinator. If it can also mean "another live consumer holds the Run", two runners would take it back and forth.

   **Wrong**: it also means "another live terminal holds the Run", and the back-and-forth works. With T1 and T2 both live: T1 created Run A, then T2 ran `run-use` (generation 2). After that, T1's peek and T1's consuming check both failed: exit 1, `consumer_fenced`, `"This caller is not bound to Run <run A>, which is bound to <T2>. Nothing changed."` (`g8-T1-peek-after-T2-took`, `g8-T1-consume-after-T2-took`). T1 `run-use` succeeded (generation 3, `g8-T1-runuse-back`), and then T2's peek and consume failed the same way, naming T1 (`g8-T2-peek-after-T1-back`, `g8-T2-consume-after-T1-back`). T2 `run-use` and T1 `run-use` both succeeded again (`g8-T2-runuse-again`, `g8-T1-runuse-again`). `run-list --full` showed generation 5 at the end (`g13-RC-run-show`). `run-use` never refused, so ping-pong is possible. Observed 4 `run-use` takeovers and 4 fenced reads.
   - The message tells the cases apart. Another holder: `"…which is bound to <handle>. Nothing changed."` Nobody bound (the coordinator was closed): `"This caller does not coordinate Run <id>, which has no coordinator now. Nothing changed."` (item 13). `worker-start` gives a third text that names no holder: `"worker-start needs the coordinator bound to the Run, or a worker on an active Dispatch in it."`
   - A refused consuming check does not record its `--retry-request`. The same id used after T1 took the Run back consumed normally (`g8-T1-consume-reuse-fenced-id`).

9. `worker-show` with `dispatch.status: failed` and `lastFailure: "stopped"` means stopped. Carried over from stage 1; source not re-checked.

   **Confirmed by observation** (once, paid worker 3, stopped during `sleep 300`). Before the stop: `status: "dispatched"`, `lastFailure: null` (`g9-show-before-stop`). `worker-stop` returned `state: "stopped"`, `alreadySettled: false`, `processAction: "closed_agent_terminal"` (`g9-stop`). After it, `worker-show --full` gave `dispatch.status: "failed"`, `lastFailure: "stopped"`, `terminationReason: null`, `failureCount: 0`, with `completedAt` set (`g9-show-after-stop-full`). The concise view gives `state: "stopped"`, `stage: "process_stopped"` (`g9-show-after-stop-concise`). `worker-list` gives `state: "stopped"`, `outcome: "failed"` (`g9-worker-list`). A replay of the same stop id gave `replayed: true` (`g9-stop-replay`). A new stop id gave `alreadySettled: true`, `processAction: "none"` (`g9-stop-again-newid`). The stop put no mail into the Run (`final-inbox-A`).

10. Pretty-printed `--full` output is one JSON document.

    **Confirmed by observation** (100 saved replies, plus 41 poll rounds of `worker-show --full` and `inbox --full`). Every non-help reply in `s1raw/` parses whole with `JSON.parse`, both the pretty ones and the one-line ones. The pollers logged `parse_failures: 0` (`au2-poll-w1.jsonl`, `au2-poll-w2.jsonl`, last line). Also observed: non-orchestration commands (`status`, `agent installed`, `terminal create/close/show/list`) print pretty JSON even without `--full`, and `--full` error replies are pretty too (`g13-TX-consume`).

## In `tests/workflow/support/fake-orca.mjs`
11. Orca fingerprints the spec text as well as its path.

    **Wrong**: Orca fingerprints the text and not the path. Worker 2 was started with `specs/w2.md` (`w2-start`). With the same id and arguments, the results were:
    - The same text at another path (`specs2/w2.md`) replayed the same dispatch (`au1-replay-other-path`).
    - Changed text at the same path gave `request_mismatch` (`g11-replay-changed-text`).
    - The original text restored replayed with `mutation.replayed: true` (`g11-replay-restored-full`).
    - A changed `--task-title` gave `request_mismatch` (`g11-replay-other-title`).
    - A changed `--from` gave `request_mismatch` (`g12-replay-from-T2`).

    Adding `--full` did not change the fingerprint. `worker-list` showed one worker throughout (`au1-worker-list`, `g11-worker-list`). The path still shows up in `originalCommand` of the error reply. That is only an echo. Each observed once.

12. A request id already recorded replays before Orca checks the sender, so a closed `--from` with a known id still replays.

    **Confirmed by observation** (twice). After `terminal close` of T1 (which unbound Run A), the recorded start id replayed from closed T1 and returned the same dispatch, worker 2 (`g12-replay-closed-unbound`). After T2 then took Run A with `run-use` (`g12-T2-runuse`), the replay from closed T1 still returned the same dispatch (`g12-replay-closed-other-bound`). So replay comes before the binding check too. No second worker (`g12-worker-list`).

13. A closed terminal that is still the bound one can consume. Only peek was observed.

    **Wrong** as stated, because on 1.4.272 a closed terminal is no longer the bound one. `terminal close` unbinds the Run. I tested it this way. T3 made Run RC, two messages were queued, then T3 was closed. After that, T3's peek and consuming check both gave exit 1, `consumer_fenced`, `"This caller does not coordinate Run <run RC>, which has no coordinator now. Nothing changed."` (`g13-T3closed-peek`, `g13-T3closed-consume`, `g13-T3closed-consume-replay`). The same happened on RX, which TX created while already closed. RX got `coordinator_handle: null` at the moment of my second `terminal close` of TX, judging by `updated_at` (inferred) (`g13-TX-peek`, `g13-TX-consume`, `g13-RC-run-show`). `run-use --from <closed T3>` succeeded (`g13-T3closed-runuse`). After that, the closed T3 could peek and consume: `deliveryId`, `count: 2`, `deliveryAcknowledged: true` (`g13-T3closed-peek-after-runuse`, `g13-T3closed-consume-after-runuse`). It could also start a worker (item 7). This differs from [g4-g3.md](g4-g3.md) G3.2 on 1.4.271, where an exited handle that was still bound could peek. Observed on 2 Runs.

14. `worker-start` does not check which terminal the Run is bound to.

    **Wrong.** `worker-start --from T2 --run A`, with A bound to T1 and T2 live, gave exit 1, `consumer_fenced`, `"worker-start needs the coordinator bound to the Run, or a worker on an active Dispatch in it. Orchestration mutation request ID: …"`. No worker started and the receipt is `absent` (`g14-start-from-unbound-T2`, `g14-worker-list`, `g14-request-show`). Observed 3 times with different senders (items 1, 7).

15. The `request-show` receipt keeps only the fields the runner reads.

    **Confirmed by observation** (once), meaning the fake is a faithful subset. The runner reads these fields: `state` (`"completed"`), `receipt.dispatchId`, `taskId`, `runId`, `effects[].kind/role/id`, and `launch.effective.agent/model/effort`. The real reply has all of them with the same types (`g15-request-show`, `g15-request-show-full`, the same with and without `--full`). The real one has more: top-level `method`, `createdAt`, `updatedAt`, `interpretation`; in `receipt`, `state: "ready"`, `stage`, `turnStart`, `setup`, `mode`, `timeoutMs: 60000`, `residualResources`, `next`, `keepOpenByDefault`, `run`, `mutation`. `effects` also holds a `{kind: "dispatch_input", role: "agent", id: <same structworker id>}` entry after the terminal one. The runner's `find(kind === "terminal" && role === "agent")` is not affected.

## Also unverified (from s3.md and stage 2)
- Whether a different spec-file path with the same content and retry id is a `request_mismatch` ([s3.md](s3.md), inferred).

  **Wrong**: it replays. It returned the same `dispatchId`, and `worker-list` still showed one worker (`au1-replay-other-path`, `au1-worker-list`). Observed once. See item 11.

- The order of a worker's settled record (`worker-show`) and its `worker_done` mail.

  **Not verified.** The order is below what I could resolve with polling every 0.3 s. I polled twice, once for each worker.
  - Worker 1 (`au2-poll-w1.jsonl`, `worker-show` asked before `inbox`): one round had `dispatched` and then the mail. The next round, 0.3 s later, had `completed`.
  - Worker 2 (`au2-poll-w2.jsonl`, `inbox` asked first): the mail and `completed` first appeared in the same round.
  - `completedAt` has milliseconds but the mail's `created_at` has only seconds. For worker 1 they are `07:00:14.999Z` and `07:00:14Z`, so the mail was created no later than the completion.
  - In both transcripts, the worker's single `orchestration send` returned `messageId=msg_… lifecycle=completed` (`au2-w1-read`, `au2-w2-read`). Inferred: one call files the mail and settles the dispatch.

- How `check --peek --wait` behaves when the wait window ends with no mail (reply shape, exit code).

  **Confirmed by observation** (3 times) that it ends normally. Exit 0, no stderr, `{"ok":true,"result":{"messages":[],"timedOut":true}}`, after 3.2 to 3.8 s for `--timeout-ms 3000` (`au3-peek-wait-empty`, `au3-peek-wait-empty-2`; elapsed time is in the `.exit` files). With `--full`: `runId`, `messages: []`, `count: 0`, `acknowledged: null`, `timedOut: true`, `cancelled: false`, `connectionLost: false` (`au3-peek-wait-empty-full`).

- Running out of time while Orca is down during `start` (`StartUnconfirmed`): no test covers it.

  **Not verified.** It needs Orca down, and this spike may not quit or restart Orca. [S14](s14.md) already observed what Orca answers while down (`runtime_unavailable`).

## Applied (2026-11-24, after S1)

The six wrong items (1, 8, 11, 13, 14, AU1) are fixed in `src/workflow/orca-runner.ts` and `tests/workflow/support/fake-orca.mjs`, each with a test that fails without the fix. The `request-show` lookup is gone: a start after a coordinator change resends its noted arguments. The three items that stay unverified (6, AU2, AU4) are still marked as guesses in the code. Four real runs of a research workflow on Orca 1.4.272 then went through the fixed runner (their captures are not published).
