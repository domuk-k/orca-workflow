import { readdir, realpath, stat } from "node:fs/promises";
import { join } from "node:path";
import { z } from "zod";
import type { Usage } from "./record";

type AgentKind = "codex" | "claude" | "unknown";

type TranscriptEvidence = {
  agent: AgentKind;
  /** The agent's own session id, which also names its log file. */
  sessionId?: string;
  model?: string;
  web: { searches: string[]; opened: string[] };
};

const PageSchema = z.object({
  result: z.object({
    provider: z.string().nullish().catch(undefined),
    projection: z
      .object({
        provider: z.object({ model: z.string() }).nullish().catch(undefined),
      })
      .nullish()
      .catch(undefined),
    transcript: z
      .object({
        messages: z.array(
          z
            .object({
              id: z.string().optional(),
              blocks: z.array(z.unknown()).optional(),
            })
            .catch({}),
        ),
      })
      .optional()
      .catch(undefined),
  }),
});

const toolCall = <N extends string, I extends z.ZodType>(name: N, input: I) =>
  z.object({ type: z.literal("tool-call"), name: z.literal(name), input });

const CodexSearch = toolCall(
  "web_search",
  z.object({
    action: z.object({
      type: z.literal("search"),
      query: z.string().nullish(),
      queries: z.array(z.string()).nullish(),
    }),
  }),
);
const CodexOpen = toolCall(
  "web_search",
  z.object({
    action: z.object({ type: z.literal("openPage"), url: z.string() }),
  }),
);
const ClaudeSearch = toolCall("WebSearch", z.object({ query: z.string() }));
const ClaudeFetch = toolCall("WebFetch", z.object({ url: z.string() }));

// Session ids are UUIDs; anything else is refused so it can never reach a file path.
const SESSION_ID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/**
 * Reads what a worker did from `orca orchestration worker-read` replies, one per page, in order.
 * Pages that do not parse are skipped.
 *
 * Opened pages are only those the agent's own web tool recorded: Codex `web_search` with an
 * `openPage` action, Claude `WebFetch`. A page fetched any other way, such as `curl` in a shell
 * command, is not counted as opened.
 */
export function readWorkerTranscript(pages: unknown[]): TranscriptEvidence {
  const parsed = pages.flatMap((page) => {
    const result = PageSchema.safeParse(page);
    return result.success ? [result.data.result] : [];
  });
  const provider = parsed.find((page) => page.provider)?.provider;
  const agent: AgentKind =
    provider === "codex" || provider === "claude" ? provider : "unknown";
  const model = parsed.find((page) => page.projection?.provider)?.projection
    ?.provider?.model;
  if (agent === "unknown")
    return { agent, model, web: { searches: [], opened: [] } };
  const messages = parsed.flatMap((page) => page.transcript?.messages ?? []);
  const searches = new Set<string>();
  const opened = new Set<string>();
  let sessionId: string | undefined;

  for (const message of messages) {
    const id = message.id?.split(":");
    if (!sessionId && id?.[0] === agent && SESSION_ID.test(id[1] ?? ""))
      sessionId = id[1];
    for (const block of message.blocks ?? []) {
      if (agent === "codex") {
        const search = CodexSearch.safeParse(block);
        if (search.success) {
          const { query, queries } = search.data.input.action;
          for (const q of [query, ...(queries ?? [])]) if (q) searches.add(q);
        }
        const open = CodexOpen.safeParse(block);
        if (open.success) opened.add(open.data.input.action.url);
      } else {
        const search = ClaudeSearch.safeParse(block);
        if (search.success) searches.add(search.data.input.query);
        const fetch = ClaudeFetch.safeParse(block);
        if (fetch.success) opened.add(fetch.data.input.url);
      }
    }
  }
  return {
    agent,
    sessionId,
    model,
    web: { searches: [...searches], opened: [...opened] },
  };
}

const CodexTokenCount = z.object({
  payload: z.object({
    type: z.literal("token_count"),
    info: z.object({
      total_token_usage: z.object({
        input_tokens: z.number().nonnegative(),
        cached_input_tokens: z.number().nonnegative().default(0),
        output_tokens: z.number().nonnegative(),
      }),
    }),
  }),
});

const ClaudeAssistant = z.object({
  type: z.literal("assistant"),
  message: z.object({
    id: z.string(),
    usage: z.object({
      input_tokens: z.number().nonnegative(),
      cache_creation_input_tokens: z.number().nonnegative().nullish(),
      cache_read_input_tokens: z.number().nonnegative().nullish(),
      output_tokens: z.number().nonnegative(),
    }),
  }),
});

/**
 * Reads token usage from an agent's own log (JSON lines). Lines that do not parse are skipped,
 * and a log with no usage gives `undefined`.
 *
 * `inputTokens` is every prompt token the model read, cached or not, and `cacheReadTokens` is
 * the part of it served from cache, for both agents. The two logs need different sums for that:
 * - Codex `input_tokens` already includes `cached_input_tokens`. In the sample, the last
 *   `total_token_usage` has input 164747, cached 138496, output 339 and total 165086, and
 *   total = input + output, so the cached tokens sit inside input.
 * - Claude `input_tokens` excludes both cache reads and cache writes. In the sample, message
 *   one has input 2, cache write 29802 and cache read 27436, and the next message's cache read
 *   is 57238 = 29802 + 27436: its cached prefix is the whole first prompt, which input 2 alone
 *   cannot be. So input = input + cache write + cache read.
 * Claude repeats one message's usage on every content block line, so each `message.id` counts
 * once, using its last line.
 */
export function readAgentUsage(
  agent: Exclude<AgentKind, "unknown">,
  log: string,
): Usage | undefined {
  const lines = log.split("\n").flatMap((line) => {
    try {
      return [JSON.parse(line) as unknown];
    } catch {
      return [];
    }
  });
  if (agent === "codex") {
    const last = lines
      .flatMap((line) => {
        const result = CodexTokenCount.safeParse(line);
        return result.success
          ? [result.data.payload.info.total_token_usage]
          : [];
      })
      .at(-1);
    return (
      last && {
        inputTokens: last.input_tokens,
        cacheReadTokens: last.cached_input_tokens,
        outputTokens: last.output_tokens,
      }
    );
  }
  const byMessage = new Map<string, Usage>();
  for (const line of lines) {
    const result = ClaudeAssistant.safeParse(line);
    if (!result.success) continue;
    const { id, usage } = result.data.message;
    const cacheRead = usage.cache_read_input_tokens ?? 0;
    byMessage.set(id, {
      inputTokens:
        usage.input_tokens +
        (usage.cache_creation_input_tokens ?? 0) +
        cacheRead,
      cacheReadTokens: cacheRead,
      outputTokens: usage.output_tokens,
    });
  }
  if (byMessage.size === 0) return undefined;
  let total: Usage = { inputTokens: 0, cacheReadTokens: 0, outputTokens: 0 };
  for (const usage of byMessage.values())
    total = {
      inputTokens: total.inputTokens + usage.inputTokens,
      cacheReadTokens: total.cacheReadTokens + usage.cacheReadTokens,
      outputTokens: total.outputTokens + usage.outputTokens,
    };
  return total;
}

/**
 * Glob patterns, under `home`, for the log file an agent wrote for `sessionId`, most likely first.
 *
 * Orca runs agents with their own config homes (`CODEX_HOME`, `CLAUDE_CONFIG_DIR`) under its app
 * data. On the machine checked (2026-11-24) those homes link `sessions` and `projects` back to
 * `~/.codex` and `~/.claude`, so the first pattern finds the file; the second covers a home that
 * is not linked. Archived Codex sessions are `.jsonl.zst` and are not read.
 */
export function agentLogPatterns(
  agent: Exclude<AgentKind, "unknown">,
  sessionId: string,
  home: string,
): string[] {
  if (!SESSION_ID.test(sessionId)) return [];
  const orca = `${home}/Library/Application Support/orca`;
  return agent === "codex"
    ? [
        `${home}/.codex/sessions/**/rollout-*-${sessionId}.jsonl`,
        `${orca}/codex-accounts/*/home/sessions/**/rollout-*-${sessionId}.jsonl`,
      ]
    : [
        `${home}/.claude/projects/*/${sessionId}.jsonl`,
        `${orca}/claude-profiles/*/home/projects/*/${sessionId}.jsonl`,
      ];
}

/** The first file matching `agentLogPatterns`, or undefined when there is none. */
export async function findAgentLog(
  agent: Exclude<AgentKind, "unknown">,
  sessionId: string,
  home: string,
): Promise<string | undefined> {
  for (const pattern of agentLogPatterns(agent, sessionId, home)) {
    // Scan from the part before the first wildcard, so the walk never covers all of `home`.
    const at = pattern.search(/[*?[{]/);
    const root = pattern.slice(0, pattern.lastIndexOf("/", at));
    const found = await firstMatch(
      root,
      pattern.slice(root.length + 1).split("/"),
      new Set(),
    );
    if (found) return found;
  }
  return undefined;
}

/**
 * The first file under `dir` matching the path segments `parts`, where `*` matches within one
 * name and `**` matches any number of folders. Symlinked folders are followed, each real folder
 * once, and names starting with `.` match no wildcard, as `Bun.Glob` did before.
 */
async function firstMatch(
  dir: string,
  parts: string[],
  seen: Set<string>,
): Promise<string | undefined> {
  const [part, ...rest] = parts;
  if (part === undefined) return undefined;
  let names: string[];
  try {
    names = (await readdir(dir)).sort();
  } catch {
    // A folder that does not exist, or cannot be read, is simply no match.
    return undefined;
  }
  const kind = async (path: string) => {
    try {
      const info = await stat(path);
      return info.isFile() ? "file" : info.isDirectory() ? "dir" : undefined;
    } catch {
      return undefined;
    }
  };
  if (part === "**") {
    const real = await realpath(dir).catch(() => dir);
    if (seen.has(real)) return undefined;
    seen.add(real);
    const here = await firstMatch(dir, rest, seen);
    if (here) return here;
    for (const name of names) {
      if (name.startsWith(".")) continue;
      const path = join(dir, name);
      if ((await kind(path)) !== "dir") continue;
      const found = await firstMatch(path, parts, seen);
      if (found) return found;
    }
    return undefined;
  }
  const wild = part.includes("*");
  const matches = new RegExp(
    `^${part
      .split("*")
      .map((text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      .join(".*")}$`,
  );
  for (const name of names) {
    if (!matches.test(name) || (wild && name.startsWith("."))) continue;
    const path = join(dir, name);
    const type = await kind(path);
    if (!rest.length && type === "file") return path;
    if (rest.length && type === "dir") {
      const found = await firstMatch(path, rest, seen);
      if (found) return found;
    }
  }
  return undefined;
}
