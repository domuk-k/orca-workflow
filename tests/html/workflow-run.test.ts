import { expect, test } from "bun:test";
import { queryCache } from "../../plugin/src/query";
import {
  forgetWorkspace,
  pollEvery,
  runSession,
  runSettled,
} from "../../plugin/src/workflow-run";
import type {
  WorkflowRun,
  WorkflowRunReply,
  WorkflowRunRequest,
} from "../../src/contracts/workflow-run";
import { fakeWorker as fake, revision, workflowRun } from "./workflow-fixture";

const input = {
  revision,
  mode: "live",
  caseName: undefined,
  args: { n: 1 },
} as const;

const starts = (requests: WorkflowRunRequest[]) =>
  requests.flatMap((r) => (r.kind === "start" ? [r.runId] : []));

test("a lost start reply is retried with the same run id, changed inputs get a new one", async () => {
  let lost = true;
  const services = fake(async (request) => {
    if (request.kind === "start" && lost) throw new Error("lost");
    return { kind: "unavailable", message: "no" };
  });
  const session = runSession(services, "w");
  await session.start(input);
  await session.start(input);
  lost = false;
  await session.start({ ...input, args: { n: 2 } });
  const [first, second, third] = starts(services.requests);
  expect(second).toBe(first);
  expect(third).not.toBe(first);
});

test("a lost start reply reloads the definition and keeps the retry notice", async () => {
  const services = fake(async (request) => {
    if (request.kind === "start") throw new Error("lost");
    return { kind: "unavailable", message: "later" };
  });
  const session = runSession(services, "w");
  await session.start(input);
  await Bun.sleep(5);
  expect(services.requests.map((r) => r.kind)).toEqual(["start", "describe"]);
  expect(session.getSnapshot()).toEqual({
    busy: false,
    exported: {},
    notice:
      "Could not confirm the run started. Start it again to retry the same request.",
  });
});

test("a request made while one is in flight sends nothing", async () => {
  let release: (reply: WorkflowRunReply) => void = () => {};
  const services = fake(
    () => new Promise<WorkflowRunReply>((resolve) => (release = resolve)),
  );
  const session = runSession(services, "w");
  const first = session.start(input);
  expect(session.getSnapshot().busy).toBe(true);
  expect(await session.start(input)).toBeUndefined();
  expect(await session.stop(crypto.randomUUID())).toBeUndefined();
  release({
    kind: "run",
    run: workflowRun({ id: starts(services.requests)[0] }),
  });
  expect((await first)?.state).toBe("running");
  expect(services.requests).toHaveLength(1);
});

test("resume pressed twice sends one request and stores the run it returns", async () => {
  const id = crypto.randomUUID();
  let release: (reply: WorkflowRunReply) => void = () => {};
  const services = fake(
    () => new Promise<WorkflowRunReply>((resolve) => (release = resolve)),
  );
  const session = runSession(services, "w");
  const first = session.resume(id);
  const second = session.resume(id);
  release({ kind: "run", run: workflowRun({ id }) });
  await Promise.all([first, second]);
  expect(services.requests).toEqual([
    { kind: "resume", workflowId: "w", runId: id },
  ]);
  expect(
    queryCache(services).snapshot<WorkflowRun>(`run:${id}`).data?.engine,
  ).toBe("running");
});

test("clean sends force only when asked, and an unavailable reply becomes the notice", async () => {
  const id = crypto.randomUUID();
  const services = fake(async () => ({
    kind: "unavailable",
    message: "The workspace is still in use.",
  }));
  const session = runSession(services, "w");
  await session.clean(id, false);
  await session.clean(id, true);
  expect(services.requests.filter((r) => r.kind === "clean")).toEqual([
    { kind: "clean", workflowId: "w", runId: id },
    { kind: "clean", workflowId: "w", runId: id, force: true },
  ]);
  expect(session.getSnapshot().notice).toBe("The workspace is still in use.");
});

test("stop stores the returned run and a failed stop says so", async () => {
  const id = crypto.randomUUID();
  let fail = false;
  const services = fake(async (request) => {
    if (request.kind === "stop" && fail) throw new Error("lost");
    return request.kind === "stop"
      ? { kind: "run", run: workflowRun({ id, state: "stopped" }) }
      : { kind: "unavailable", message: "x" };
  });
  const session = runSession(services, "w");
  expect((await session.stop(id))?.state).toBe("stopped");
  expect(
    queryCache(services).snapshot<WorkflowRun>(`run:${id}`).data?.state,
  ).toBe("stopped");
  fail = true;
  expect(await session.stop(id)).toBeUndefined();
  expect(session.getSnapshot().notice).toBe(
    "Could not confirm the run stopped.",
  );
});

test("only a run whose engine is running is read again", () => {
  const interrupted = workflowRun({ engine: "interrupted" });
  expect(interrupted.state).toBe("running");
  expect(runSettled(interrupted)).toBe(true);
  expect(pollEvery(interrupted)).toBe(false);
  expect(runSettled(workflowRun())).toBe(false);
  expect(pollEvery(workflowRun())).toBe(2000);
  expect(pollEvery(workflowRun({ mode: "replay" }))).toBe(1000);
});

test("a session is shared per services object and workflow until dropped", () => {
  const services = fake(async () => ({ kind: "unavailable", message: "" }));
  const session = runSession(services, "w");
  expect(runSession(services, "w")).toBe(session);
  expect(runSession(services, "other")).not.toBe(session);
  forgetWorkspace(services);
  expect(runSession(services, "w")).not.toBe(session);
});
