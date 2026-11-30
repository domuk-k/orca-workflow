import { describe, expect, test } from "bun:test";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  agentLogPatterns,
  findAgentLog,
  readAgentUsage,
  readWorkerTranscript,
} from "../../src/workflow/worker-evidence";

const fixture = (name: string) =>
  readFileSync(join(import.meta.dir, "fixtures", name), "utf8");
const page = (name: string) => JSON.parse(fixture(name));

describe("readWorkerTranscript", () => {
  test("Codex search and opened page come from the web_search calls", () => {
    expect(readWorkerTranscript([page("codex-search-read-1.json")])).toEqual({
      agent: "codex",
      sessionId: "01a207a8-defe-7b02-85b1-8d7f32d30364",
      model: "gpt-6.2-astra",
      web: {
        searches: [
          "latest stable Bun JavaScript runtime release github oven-sh/bun releases latest",
        ],
        opened: ["https://github.com/oven-sh/bun/releases/latest"],
      },
    });
  });

  test("pages are read together, and a page seen twice adds nothing", () => {
    const one = readWorkerTranscript([page("codex-search-read-1.json")]);
    expect(
      readWorkerTranscript([
        page("codex-search-read-1.json"),
        page("codex-search-read-2.json"),
      ]),
    ).toEqual(one);
    expect(
      readWorkerTranscript([
        page("codex-search-read-1.json"),
        page("codex-search-read-1.json"),
      ]),
    ).toEqual(one);
  });

  test("Claude search is recorded, a page fetched with curl is not an open", () => {
    expect(readWorkerTranscript([page("claude-search-read.json")])).toEqual({
      agent: "claude",
      sessionId: "16acdec1-db2b-4e54-b876-5c39cac777b6",
      model: "claude-opus-5-5",
      web: { searches: ["Bun latest release version"], opened: [] },
    });
  });

  test("Claude WebFetch counts as an open (block shape from the tool schema, not a sample)", () => {
    const reply = page("claude-search-read.json");
    reply.result.transcript.messages.push({
      id: "orca:claude-tool%3A16acdec1-db2b-4e54-b876-5c39cac777b6%3Atoolu_x",
      blocks: [
        {
          type: "tool-call",
          name: "WebFetch",
          input: { url: "https://bun.sh/blog", prompt: "version?" },
        },
      ],
    });
    expect(readWorkerTranscript([reply]).web.opened).toEqual([
      "https://bun.sh/blog",
    ]);
  });

  test("an archived Codex worker has no model in its transcript", () => {
    expect(readWorkerTranscript([page("codex-archived-read.json")])).toEqual({
      agent: "codex",
      sessionId: "01a20af3-aae9-76d3-867d-f9233aa91bc2",
      model: undefined,
      web: { searches: [], opened: [] },
    });
  });

  test("a Claude transcript without a provider has no model", () => {
    const reply = page("claude-search-read.json");
    reply.result.projection.provider = null;
    expect(readWorkerTranscript([reply]).model).toBeUndefined();
  });

  test("an unknown agent gives empty lists and no session id", () => {
    const reply = page("claude-search-read.json");
    reply.result.provider = "opencode";
    expect(readWorkerTranscript([reply])).toEqual({
      agent: "unknown",
      model: "claude-opus-5-5",
      web: { searches: [], opened: [] },
    });
  });

  test("an empty transcript page, and no pages at all", () => {
    expect(readWorkerTranscript([page("codex-search-read-2.json")])).toEqual({
      agent: "codex",
      sessionId: undefined,
      model: "gpt-6.2-astra",
      web: { searches: [], opened: [] },
    });
    expect(readWorkerTranscript([])).toEqual({
      agent: "unknown",
      model: undefined,
      web: { searches: [], opened: [] },
    });
  });

  test("a page that is not a worker-read reply is skipped", () => {
    expect(
      readWorkerTranscript([
        { ok: false, error: { code: "x" } },
        "nonsense",
        page("claude-search-read.json"),
      ]).web.searches,
    ).toEqual(["Bun latest release version"]);
  });
});

describe("readAgentUsage", () => {
  test("Codex takes the last cumulative token_count", () => {
    expect(readAgentUsage("codex", fixture("codex-rollout.jsonl"))).toEqual({
      inputTokens: 164747,
      cacheReadTokens: 138496,
      outputTokens: 339,
    });
  });

  test("Claude counts each message once and adds cache reads and writes to input", () => {
    // 2 + 29802 + 27436 and 2 + 15593 + 57238, each repeated on two lines in the log.
    expect(readAgentUsage("claude", fixture("claude-session.jsonl"))).toEqual({
      inputTokens: 130073,
      cacheReadTokens: 84674,
      outputTokens: 334,
    });
  });

  test("lines that do not parse are skipped", () => {
    const log = `not json\n${fixture("claude-session.jsonl")}\n{"type":"assistant","mess`;
    expect(readAgentUsage("claude", log)?.inputTokens).toBe(130073);
    const codex = `${fixture("codex-rollout.jsonl")}{"type":"event_msg","payload":{"type":"token_count","info":`;
    expect(readAgentUsage("codex", codex)?.outputTokens).toBe(339);
  });

  test("a log with no usage gives undefined", () => {
    const meta = fixture("codex-rollout.jsonl").split("\n")[0] ?? "";
    expect(readAgentUsage("codex", meta)).toBeUndefined();
    expect(
      readAgentUsage("claude", '{"type":"user","message":{}}'),
    ).toBeUndefined();
    expect(readAgentUsage("claude", "")).toBeUndefined();
  });
});

describe("agentLogPatterns", () => {
  test("names the file each agent writes for its session", () => {
    expect(
      agentLogPatterns(
        "codex",
        "01a20aed-55d4-75f0-a9a5-c38a141925d7",
        "/Users/u",
      ),
    ).toEqual([
      "/Users/u/.codex/sessions/**/rollout-*-01a20aed-55d4-75f0-a9a5-c38a141925d7.jsonl",
      "/Users/u/Library/Application Support/orca/codex-accounts/*/home/sessions/**/rollout-*-01a20aed-55d4-75f0-a9a5-c38a141925d7.jsonl",
    ]);
    expect(
      agentLogPatterns(
        "claude",
        "bfaf4346-c5e4-4524-941b-006069fd7b11",
        "/Users/u",
      ),
    ).toEqual([
      "/Users/u/.claude/projects/*/bfaf4346-c5e4-4524-941b-006069fd7b11.jsonl",
      "/Users/u/Library/Application Support/orca/claude-profiles/*/home/projects/*/bfaf4346-c5e4-4524-941b-006069fd7b11.jsonl",
    ]);
  });

  test("refuses an id that is not a session id", () => {
    expect(agentLogPatterns("claude", "../../etc/passwd", "/Users/u")).toEqual(
      [],
    );
  });
});

describe("findAgentLog", () => {
  test("finds a log in an Orca account home that is not linked to ~/.codex", async () => {
    const home = mkdtempSync(join(tmpdir(), "evidence-home-"));
    try {
      const id = "01a20aed-55d4-75f0-a9a5-c38a141925d7";
      const day = join(
        home,
        "Library/Application Support/orca/codex-accounts/acct/home/sessions/2026/11/24",
      );
      mkdirSync(day, { recursive: true });
      const file = join(day, `rollout-2026-11-24T09-20-55-${id}.jsonl`);
      writeFileSync(file, "");
      expect(await findAgentLog("codex", id, home)).toBe(file);
      expect(
        await findAgentLog(
          "claude",
          "bfaf4346-c5e4-4524-941b-006069fd7b11",
          home,
        ),
      ).toBeUndefined();
    } finally {
      rmSync(home, { recursive: true, force: true });
    }
  });
});
