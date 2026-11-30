import type {
  WorkflowRun,
  WorkflowRunReply,
  WorkflowRunRequest,
} from "../../src/contracts/workflow-run";
import { queryCache } from "./query";

type RunServices = {
  runWorkflow(input: WorkflowRunRequest): Promise<WorkflowRunReply>;
};

export type Exported = Extract<WorkflowRunReply, { kind: "exported" }>;

/**
 * What the run actions last reported. `exported` holds each run's last put-into-workspace answer
 * by run id, here rather than in a screen, so a poll's re-render or a trip to a file keeps it.
 */
export type RunSnapshot = {
  busy: boolean;
  notice: string | undefined;
  exported: Readonly<Record<string, Exported>>;
};

export type StartInput = {
  revision: string;
  mode: "replay" | "live";
  caseName: string | undefined;
  args: unknown;
};

export const definitionKey = (workflowId: string) => `definition:${workflowId}`;
export const runKey = (runId: string) => `run:${runId}`;
export const unlistedKey = "unlisted";

/** Workflows this workspace ran whose file is gone. It reads the whole store: ask on demand. */
export const loadUnlisted = (services: RunServices) =>
  services.runWorkflow({ kind: "unlisted" });

/** The one read of a workflow's definition, shared by the screen and the session's reload. */
export const loadDefinition = (services: RunServices, workflowId: string) =>
  services.runWorkflow({ kind: "describe", workflowId });

/** Reads one run, for the screen that watches it. */
export async function loadRun(
  services: RunServices,
  workflowId: string,
  runId: string,
) {
  const reply = await services.runWorkflow({
    kind: "inspect",
    workflowId,
    runId,
  });
  if (reply.kind !== "run") throw new Error("The run is unavailable");
  return reply.run;
}

/**
 * Only a run whose engine is still writing it can change. An interrupted run's record still says
 * `running`, so the record's state cannot decide this.
 */
export const runSettled = (run: WorkflowRun) => run.engine !== "running";

export const pollEvery = (run: WorkflowRun | undefined) =>
  run?.engine === "running" && (run.mode === "live" ? 2000 : 1000);

function createRunSession(services: RunServices, workflowId: string) {
  const cache = queryCache(services);
  const listeners = new Set<() => void>();
  let snapshot: RunSnapshot = { busy: false, notice: undefined, exported: {} };
  // A start whose reply was lost is retried with the same id, so it cannot run twice.
  let unconfirmed: { key: string; runId: string } | null = null;

  const update = (next: Partial<RunSnapshot>) => {
    snapshot = { ...snapshot, ...next };
    for (const listener of listeners) listener();
  };
  const reload = () =>
    void cache.fetch(definitionKey(workflowId), () =>
      loadDefinition(services, workflowId),
    );

  // One request at a time: a second press of any action while one is in flight sends nothing.
  async function send(
    request: WorkflowRunRequest,
    failure: string,
    onReply?: () => void,
  ): Promise<WorkflowRun | undefined> {
    if (snapshot.busy) return undefined;
    update({ busy: true, notice: undefined });
    let notice: string | undefined;
    let run: WorkflowRun | undefined;
    try {
      const reply = await services.runWorkflow(request);
      onReply?.();
      if (reply.kind === "run") {
        run = reply.run;
        cache.set(runKey(run.id), run);
      } else {
        notice = reply.kind === "unavailable" ? reply.message : failure;
        reload();
      }
    } catch {
      notice = failure;
      reload();
    }
    update({ busy: false, notice });
    return run;
  }

  return {
    getSnapshot: () => snapshot,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    start(input: StartInput) {
      if (snapshot.busy) return Promise.resolve(undefined);
      const key = JSON.stringify([
        input.revision,
        input.mode,
        input.caseName,
        input.args,
      ]);
      if (unconfirmed?.key !== key)
        unconfirmed = { key, runId: crypto.randomUUID() };
      const { caseName, ...rest } = input;
      return send(
        {
          kind: "start",
          workflowId,
          ...rest,
          ...(caseName !== undefined && { caseName }),
          runId: unconfirmed.runId,
        },
        "Could not confirm the run started. Start it again to retry the same request.",
        () => {
          unconfirmed = null;
        },
      );
    },
    stop: (runId: string) =>
      send(
        { kind: "stop", workflowId, runId },
        "Could not confirm the run stopped.",
      ),
    resume: (runId: string, force = false) =>
      send(
        { kind: "resume", workflowId, runId, ...(force ? { force } : {}) },
        "Could not confirm the run resumed.",
      ),
    clean: (runId: string, force: boolean) =>
      send(
        { kind: "clean", workflowId, runId, ...(force ? { force } : {}) },
        "Could not confirm the workspace was removed.",
      ),
    inspect: (runId: string) =>
      send({ kind: "inspect", workflowId, runId }, "Could not open this run."),
    /** Copies the run's result files into the workspace; a refusal is the notice. */
    async exportResults(runId: string) {
      if (snapshot.busy) return;
      update({ busy: true, notice: undefined });
      const failure =
        "Could not confirm the results were put into the workspace.";
      let notice: string | undefined;
      try {
        const reply = await services.runWorkflow({
          kind: "export",
          workflowId,
          runId,
        });
        if (reply.kind === "exported")
          update({ exported: { ...snapshot.exported, [runId]: reply } });
        else notice = reply.kind === "unavailable" ? reply.message : failure;
      } catch {
        notice = failure;
      }
      update({ busy: false, notice });
    },
  };
}

export type RunSession = ReturnType<typeof createRunSession>;

const sessions = new WeakMap<object, Map<string, RunSession>>();

/** One session per services object and workflow, so a run in flight survives leaving the screen. */
export function runSession(services: RunServices, workflowId: string) {
  let byWorkflow = sessions.get(services);
  if (!byWorkflow) {
    byWorkflow = new Map();
    sessions.set(services, byWorkflow);
  }
  let session = byWorkflow.get(workflowId);
  if (!session) {
    session = createRunSession(services, workflowId);
    byWorkflow.set(workflowId, session);
  }
  return session;
}

/**
 * Forgets what was read and started for the workspace the panel showed. Workflow ids are paths
 * inside a workspace, so another workspace can reuse them.
 */
export function forgetWorkspace(services: object) {
  queryCache(services).clear("definition:");
  queryCache(services).clear(unlistedKey);
  sessions.delete(services);
}
