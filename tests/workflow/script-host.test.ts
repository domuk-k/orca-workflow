import { describe, expect, test } from "bun:test";
import { randomUUID } from "node:crypto";
import {
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type {
  AgentRequest,
  AgentResult,
  AgentRunner,
} from "../../src/workflow/agent-runner";
import type { RunRecord } from "../../src/workflow/record";
import {
  type Fixture,
  FixtureSchema,
  replayRunner,
} from "../../src/workflow/replay-runner";
import type { ExecResult } from "../../src/workflow/script-api";
import {
  type RunCommand,
  runWorkflow,
  WorkflowRefused,
} from "../../src/workflow/script-host";

const repo = join(import.meta.dir, "../..");
const workflows = join(import.meta.dir, "fixtures/workflows");
const survey = join(workflows, "reference-survey.js");
const surveyFixture = FixtureSchema.parse(
  JSON.parse(readFileSync(join(workflows, "reference-survey.json"), "utf8")),
);
const surveyCase = surveyFixture.cases[0] as Fixture["cases"][number];

function folder() {
  return mkdtempSync(join(tmpdir(), "script-host-"));
}

function script(source: string) {
  const file = join(folder(), "workflow.js");
  writeFileSync(file, source);
  return file;
}

/** Answers from inline replies by label, and keeps every request it got. */
function recorded(runner: AgentRunner) {
  const requests: AgentRequest[] = [];
  return {
    requests,
    runner: {
      ...runner,
      start: (request: AgentRequest, signal: AbortSignal) => (
        requests.push(request), runner.start(request, signal)
      ),
    },
  };
}

function replies(byLabel: Record<string, unknown>) {
  return replayRunner(
    {
      cases: [
        {
          name: "c",
          replies: Object.entries(byLabel).map(([label, reply]) => ({
            label,
            reply,
          })),
        },
      ],
    },
    "c",
  );
}

async function run(
  file: string,
  runner: AgentRunner,
  extra: {
    args?: unknown;
    runId?: string;
    signal?: AbortSignal;
    exec?: RunCommand;
    fetch?: typeof fetch;
  } = {},
) {
  const records: RunRecord[] = [];
  const directory = folder();
  const record = await runWorkflow({
    file,
    args: extra.args,
    runId: extra.runId ?? randomUUID(),
    workspace: repo,
    directory,
    runner: () => runner,
    signal: extra.signal ?? new AbortController().signal,
    onRecord: (r) => records.push(r),
    exec: extra.exec,
    fetch: extra.fetch,
  });
  const steps = record.phases.flatMap((p) => p.steps);
  return { record, records, steps, directory };
}

describe("runWorkflow", () => {
  test("reference-survey runs unchanged on its recorded replies", async () => {
    const { requests, runner } = recorded(
      replayRunner(surveyFixture, surveyCase.name),
    );
    const { record, records, steps, directory } = await run(survey, runner, {
      args: surveyCase.args,
    });

    expect(record.state).toBe("passed");
    expect(record.workflow.name).toBe("reference-survey");
    const names = [
      "00-overview.md",
      "01-alpha-flow.md",
      "02-beta-desk.md",
      "03-gamma-ops.md",
      "04-delta-run.md",
      "05-epsilon-hub.md",
    ];
    expect(record.files).toEqual(names);
    expect(readdirSync(join(directory, "files")).sort()).toEqual(names);
    expect(
      readFileSync(join(directory, "files/01-alpha-flow.md"), "utf8"),
    ).toContain("## 5. 우리 제품에 주는 시사점");

    expect(record.phases.map((p) => [p.title, p.steps.length])).toEqual([
      ["참고 대상 찾기", 1],
      ["원페이저 작성", 5],
      ["묶기", 0],
    ]);
    const [scout, ...analysts] = steps;
    expect(scout?.group).toBeUndefined();
    expect(new Set(analysts.map((s) => s.group)).size).toBe(1);
    expect(analysts[0]?.group).toBeDefined();
    expect(
      steps.every((s) => s.state === "done" && s.kind === "agent" && s.handle),
    ).toBe(true);
    expect(requests.map((r) => r.title)).toEqual(steps.map((s) => s.title));
    expect(requests[1]?.phase).toBe("원페이저 작성");

    expect(records[0]?.state).toBe("running");
    expect(
      records.some(
        (r) =>
          r.phases[0]?.steps[0]?.state === "running" &&
          r.phases[0].steps[0].handle,
      ),
    ).toBe(true);
    expect(records.at(-1)).toEqual(record);
  });

  test("request ids are stable across reruns and distinct between agents", async () => {
    const runId = randomUUID();
    const ids = async (id: string) => {
      const { requests, runner } = recorded(
        replayRunner(surveyFixture, surveyCase.name),
      );
      await run(survey, runner, { args: surveyCase.args, runId: id });
      return requests.map((r) => r.requestId);
    };
    const first = await ids(runId);
    expect(await ids(runId)).toEqual(first);
    expect(new Set(first).size).toBe(6);
    expect(
      first.every((id) =>
        /^[0-9a-f]{8}-[0-9a-f]{4}-8[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(
          id,
        ),
      ),
    ).toBe(true);
    expect((await ids(randomUUID()))[0]).not.toBe(first[0]);
  });

  test("a reply that breaks its schema fails its step and, under minOk all, the run", async () => {
    const file = script(`export const meta = { name: "t" };
const shape = { type: "object", properties: { n: { type: "integer" } }, required: ["n"] };
return await parallel([
  () => agent("a", { label: "a", schema: shape }),
  () => agent("b", { label: "b", schema: shape }),
], { minOk: "all" });
`);
    const { record, steps } = await run(
      file,
      replies({ a: { n: 1 }, b: { n: "x" } }),
    );
    expect(steps.map((s) => s.state)).toEqual(["done", "failed"]);
    expect(steps[1]?.failure).toContain("does not match its schema: n:");
    expect(record.state).toBe("failed");
    expect(record.failure).toContain("parallel(): 1 of 2 ok");
  });

  test("a non-JSON reply to a schema call throws an Error the script can catch", async () => {
    const file = script(`export const meta = { name: "t" };
try {
  await agent("x", { label: "x", schema: { type: "object" } });
  return { caught: false };
} catch (error) {
  return { caught: error instanceof Error, text: await agent("y", { label: "y" }) };
}
`);
    const { record, steps, directory } = await run(
      file,
      replies({ x: "not json", y: "plain text" }),
    );
    expect(steps[0]?.failure).toContain("not JSON");
    expect(record.state).toBe("passed");
    expect(record.files).toEqual(["workflow-result.json"]);
    expect(
      JSON.parse(
        readFileSync(join(directory, "files/workflow-result.json"), "utf8"),
      ),
    ).toEqual({
      caught: true,
      text: "plain text",
    });
  });

  test("args that break meta.input fail the run before any agent, naming the field", async () => {
    const { requests, runner } = recorded(
      replayRunner(surveyFixture, surveyCase.name),
    );
    const { record } = await run(survey, runner, {
      args: { product: "p", perspectives: "five" },
    });
    expect(record.state).toBe("failed");
    expect(record.failure).toContain("perspectives");
    expect(requests).toEqual([]);
  });

  test("a file without a pure-literal meta first is refused", async () => {
    const { requests, runner } = recorded(replies({}));
    const refused = (source: string) => run(script(source), runner);
    await expect(refused(`return await agent("x");`)).rejects.toThrow(
      /no `export const meta/,
    );
    await expect(
      refused(`const n = "t";\nexport const meta = { name: "t" };\nreturn 1;`),
    ).rejects.toThrow(/no `export const meta/);
    await expect(
      refused(`export const meta = {\n  name: n };\nreturn 1;`),
    ).rejects.toThrow(/2: meta must be a pure literal; `n };` is not/);
    await expect(
      refused(`export const meta = { name: "t" };\nreturn {`),
    ).rejects.toBeInstanceOf(WorkflowRefused);
    expect(requests).toEqual([]);
  });

  test("a call to a name the host does not give fails the run there, unless the script declares it", async () => {
    const { requests, runner } = recorded(replies({ a: "done" }));
    const { record, steps } = await run(
      script(`export const meta = { name: "t" };
await agent("a", { label: "a" });
return await pipeline([1], (x) => agent(x));
`),
      runner,
    );
    expect(record.state).toBe("failed");
    expect(record.failure).toBe("pipeline is not defined (line 3)");
    expect(steps.map((s) => s.state)).toEqual(["done"]);
    expect(requests.map((r) => r.title)).toEqual(["a"]);

    const own = await run(
      script(`export const meta = { name: "t" };
const pipeline = (items) => items.map((x) => x * 2);
function budget() { return 3; }
return { piped: pipeline([1, 2]), budget: budget(), meta };
`),
      replies({}),
    );
    expect(own.record.state).toBe("passed");
    expect(
      JSON.parse(
        readFileSync(join(own.directory, "files/workflow-result.json"), "utf8"),
      ),
    ).toEqual({ piped: [2, 4], budget: 3, meta: { name: "t" } });
  });

  test("a script failure records its message and line", async () => {
    const file = script(
      `export const meta = { name: "t" };\nphase("one");\nthrow new Error("boom");\n`,
    );
    const { record } = await run(file, replies({}));
    expect(record.state).toBe("failed");
    expect(record.failure).toBe("boom (line 3)");
  });

  test("an unknown outcome ends the step and, uncaught, the run as unknown", async () => {
    const runner: AgentRunner = {
      start: async () => ({ handle: { id: "1" }, launched: { agent: "t" } }),
      wait: async (): Promise<AgentResult> => ({
        outcome: "unknown",
        reason: "lost the agent",
      }),
      stop: async () => ({ confirmed: true }),
      close: async () => {},
    };
    const file = script(
      `export const meta = { name: "t" };\nreturn await agent("x", { label: "x" });\n`,
    );
    const { record, steps } = await run(file, runner);
    expect(steps.map((s) => [s.state, s.failure])).toEqual([
      ["unknown", "lost the agent"],
    ]);
    expect(record.state).toBe("unknown");
  });

  test("a stop during a parallel group stops every running agent, starts nothing new, and an unconfirmed stop keeps the run open", async () => {
    const controller = new AbortController();
    const stopped: string[] = [];
    const { requests, runner } = recorded({
      start: async (request) => {
        if (request.title === "c") queueMicrotask(() => controller.abort());
        return { handle: { title: request.title }, launched: { agent: "t" } };
      },
      wait: () => new Promise<AgentResult>(() => {}),
      stop: async (handle) => (
        stopped.push(handle.title ?? ""), { confirmed: handle.title !== "b" }
      ),
      close: async () => {},
    });
    const file = script(`export const meta = { name: "t" };
await parallel(["a", "b", "c"].map((label) => () => agent(label, { label })));
await agent("after", { label: "after" });
`);
    const { record, steps } = await run(file, runner, {
      signal: controller.signal,
    });
    // b did not confirm its stop, so the run is not final: a resume sends the stop again.
    expect(record.state).toBe("unknown");
    expect(requests.map((r) => r.title)).toEqual(["a", "b", "c"]);
    expect(stopped.sort()).toEqual(["a", "b", "c"]);
    expect(steps.map((s) => [s.title, s.state])).toEqual([
      ["a", "stopped"],
      ["b", "unknown"],
      ["c", "stopped"],
    ]);
  });

  test("a deliverable filename outside the safe set fails the run and writes nothing", async () => {
    const file = script(`export const meta = { name: "t" };
return { deliverables: [{ filename: "../escape.md", markdown: "x" }] };
`);
    const { record, directory } = await run(file, replies({}));
    expect(record.state).toBe("failed");
    expect(record.failure).toContain("deliverables");
    expect(record.files).toEqual([]);
    expect(existsSync(join(directory, "escape.md"))).toBe(false);
    expect(existsSync(join(directory, "files"))).toBe(false);
  });

  test("stopping a run aborts fetch and finishes even if the fetch is still pending", async () => {
    const controller = new AbortController();
    const response = Promise.withResolvers<Response>();
    let signal: AbortSignal | null | undefined;
    const file = script(`export const meta = { name: "t" };
await fetch("https://example.invalid/");
await agent("after", { label: "after" });
`);
    const { requests, runner } = recorded(replies({}));
    const pending = run(file, runner, {
      signal: controller.signal,
      fetch: ((_input, init) => {
        signal = init?.signal;
        controller.abort();
        return response.promise;
      }) as typeof fetch,
    });
    const finished = await Promise.race([
      pending,
      Bun.sleep(100).then(() => undefined),
    ]);
    response.resolve(new Response("ok"));
    await pending;
    expect(finished?.record.state).toBe("stopped");
    expect(signal?.aborted).toBe(true);
    expect(requests).toEqual([]);
  });

  test.each([
    ["Request", "new Request(url, { signal: caller.signal })"],
    [
      "init",
      "new Request(url, { signal: new AbortController().signal }), { signal: caller.signal }",
    ],
  ])(
    "fetch preserves the caller's abort signal from %s",
    async (_source, fetchArgs) => {
      const controller = new AbortController();
      const file = script(`export const meta = { name: "t" };
const caller = new AbortController();
const url = "https://example.invalid/";
queueMicrotask(() => caller.abort(new Error("fetch timeout")));
try { await fetch(${fetchArgs}); }
catch (error) { return error.message; }
`);
      let fetchSignal: AbortSignal | null | undefined;
      const { record, directory } = await run(file, replies({}), {
        signal: controller.signal,
        fetch: (async (input, init) => {
          fetchSignal =
            init?.signal ?? (input instanceof Request ? input.signal : null);
          await Promise.resolve();
          if (fetchSignal?.aborted) throw fetchSignal.reason;
          return new Response("ok");
        }) as typeof fetch,
      });
      expect(fetchSignal?.reason).toEqual(new Error("fetch timeout"));
      expect(controller.signal.aborted).toBe(false);
      expect(record.state).toBe("passed");
      expect(
        JSON.parse(
          readFileSync(join(directory, "files/workflow-result.json"), "utf8"),
        ),
      ).toBe("fetch timeout");
    },
  );

  test("fetch keeps inherited and non-enumerable request options", async () => {
    const file = script(`export const meta = { name: "t" };
const init = Object.create({ method: "POST" }, { body: { value: "payload" } });
await fetch("https://example.invalid/", init);
`);
    let received: [string, string] | undefined;
    const { record } = await run(file, replies({}), {
      fetch: (async (input, init) => {
        const request = new Request(input, init);
        received = [request.method, await request.text()];
        return new Response("ok");
      }) as typeof fetch,
    });
    expect(record.state).toBe("passed");
    expect(received).toEqual(["POST", "payload"]);
  });

  test("exec resolves to its result on success and on a non-zero exit", async () => {
    const calls: { command: string | string[]; cwd: string; input?: string }[] =
      [];
    const exec: RunCommand = async (command, options): Promise<ExecResult> => {
      calls.push({ command, cwd: options.cwd, input: options.input });
      return command === "good"
        ? { stdout: "ok\n", stderr: "", exitCode: 0, timedOut: false }
        : { stdout: "", stderr: "no", exitCode: 3, timedOut: false };
    };
    const file = script(`export const meta = { name: "t" };
const good = await exec("good");
const bad = await exec(["bad", "arg"], { label: "bad one", input: "in", cwd: "sub" });
return { good: good.stdout, bad: bad.exitCode };
`);
    const { record, steps, directory } = await run(file, replies({}), { exec });
    expect(record.state).toBe("passed");
    expect(steps.map((s) => [s.kind, s.title, s.state, s.failure])).toEqual([
      ["command", "good", "done", undefined],
      ["command", "bad one", "failed", "exited with code 3"],
    ]);
    expect(calls).toEqual([
      { command: "good", cwd: repo, input: undefined },
      { command: ["bad", "arg"], cwd: join(repo, "sub"), input: "in" },
    ]);
    expect(
      JSON.parse(
        readFileSync(join(directory, "files/workflow-result.json"), "utf8"),
      ),
    ).toEqual({
      good: "ok\n",
      bad: 3,
    });
  });
});
