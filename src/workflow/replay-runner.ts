import { z } from "zod";
import type {
  AgentRequest,
  AgentResult,
  AgentRunner,
  RunnerNotebook,
} from "./agent-runner";

/** One recorded reply, as `.odw/tests/*.json` writes it. Keys this runner cannot honour are refused. */
const ReplyEntry = z
  .object({
    label: z.string().optional(),
    phase: z.string().optional(),
    prompt: z.string().optional(),
    reply: z.unknown().optional(),
    fail: z.string().optional(),
    empty: z.literal(true).optional(),
    once: z.literal(true).optional(),
  })
  .strict();
type ReplyEntry = z.infer<typeof ReplyEntry>;

/**
 * What `workflow-test` checks beyond the run passing: strings each named result file holds, or
 * text the failure of a run that must fail holds. The CLI and panel check the same expectations.
 */
const CaseExpect = z
  .object({
    files: z.record(z.string(), z.array(z.string())).optional(),
    fails: z.string().optional(),
  })
  .strict()
  .refine((e) => !(e.files && e.fails !== undefined), {
    message:
      "`fails` cannot be combined with `files`: a failed run writes no result files",
  });

export const FixtureSchema = z.object({
  workflow: z.string().optional(),
  default: ReplyEntry.optional(),
  cases: z.array(
    z.object({
      name: z.string(),
      args: z.unknown().optional(),
      replies: z.array(ReplyEntry),
      default: ReplyEntry.optional(),
      expect: CaseExpect.optional(),
    }),
  ),
});
export type Fixture = z.infer<typeof FixtureSchema>;

/**
 * Answers each agent from one case's recorded replies, matched as the test runner of the engine this one replaced
 * matched them: the first entry whose label, phase and prompt all hold, where label and phase are
 * globs (`*`, `?`) and prompt is a substring. A `once` entry answers one agent and is used up, so
 * agents sharing a label take its entries in turn. Otherwise the case's default, then the file's.
 *
 * With a notebook, each answer is noted when its request first arrives, so a runner made again for
 * a resumed run gives the same answers and uses up the same `once` entries.
 */
export function replayRunner(
  fixture: Fixture,
  caseName: string,
  notebook?: RunnerNotebook,
): AgentRunner {
  const testCase = fixture.cases.find((c) => c.name === caseName);
  if (!testCase) throw new Error(`The fixture has no case named "${caseName}"`);
  const fallback = testCase.default ?? fixture.default;
  const used = new Set<number>();
  const answers = new Map<string, AgentResult>();
  for (const note of notebook?.notes ?? []) {
    answers.set(String(note.requestId), note.result as AgentResult);
    if (typeof note.entry === "number") used.add(note.entry);
  }

  const answer = (request: AgentRequest) => {
    const index = testCase.replies.findIndex(
      (entry, i) => matches(entry, request) && !(entry.once && used.has(i)),
    );
    const entry = testCase.replies[index] ?? fallback;
    if (entry?.once) used.add(index);
    return {
      entry: entry?.once ? index : undefined,
      result: result(entry, request),
    };
  };

  return {
    async start(request) {
      if (!answers.has(request.requestId)) {
        const { entry, result } = answer(request);
        notebook?.note({ requestId: request.requestId, entry, result });
        answers.set(request.requestId, result);
      }
      return {
        handle: { requestId: request.requestId },
        launched: { agent: request.agent ?? "replay" },
      };
    },
    async wait(handle) {
      return (
        answers.get(handle.requestId ?? "") ?? {
          outcome: "unknown",
          reason: "This runner never started that request.",
        }
      );
    },
    async stop() {
      return { confirmed: true };
    },
    async close() {},
  };
}

function result(
  entry: ReplyEntry | undefined,
  request: AgentRequest,
): AgentResult {
  if (!entry)
    return {
      outcome: "failed",
      reason: `unscripted agent \`${request.title}\`: no reply entry matches it and the case has no default`,
    };
  if (entry.fail)
    return { outcome: "failed", reason: `recorded failure: ${entry.fail}` };
  if (entry.empty) return { outcome: "succeeded", body: "" };
  return {
    outcome: "succeeded",
    body:
      typeof entry.reply === "string"
        ? entry.reply
        : JSON.stringify(entry.reply ?? null),
  };
}

function matches(entry: ReplyEntry, request: AgentRequest) {
  return (
    (entry.label === undefined || glob(entry.label).test(request.title)) &&
    (entry.phase === undefined ||
      (request.phase !== undefined && glob(entry.phase).test(request.phase))) &&
    (entry.prompt === undefined || request.prompt.includes(entry.prompt))
  );
}

function glob(pattern: string) {
  const escaped = pattern
    .replace(/[.+^${}()|[\]\\]/g, "\\$&")
    .replace(/\*/g, ".*")
    .replace(/\?/g, ".");
  return new RegExp(`^${escaped}$`, "s");
}
