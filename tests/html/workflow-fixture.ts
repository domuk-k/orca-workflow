import type {
  WorkflowDefinition,
  WorkflowRun,
  WorkflowRunReply,
  WorkflowRunRequest,
} from "../../src/contracts/workflow-run";
import type { StepRecord } from "../../src/workflow/record";

export const revision = "a".repeat(64);

export function step(overrides: Partial<StepRecord> = {}): StepRecord {
  return {
    id: crypto.randomUUID(),
    kind: "agent",
    title: "Lead",
    state: "done",
    startedAt: 1_000,
    endedAt: 4_000,
    ...overrides,
  };
}

export function workflowRun(
  overrides: Partial<WorkflowRun> = {},
  steps: StepRecord[] = [],
): WorkflowRun {
  const id = overrides.id ?? crypto.randomUUID();
  const state = overrides.state ?? "running";
  return {
    id,
    mode: "live",
    caseName: "delivery",
    createdAt: 0,
    state,
    engine: state === "running" ? "running" : "ended",
    revision,
    record: {
      id,
      workflow: { name: "harness-shorts", digest: revision },
      inputs: {},
      directory: "/runs/x",
      createdAt: 0,
      state,
      phases: [{ title: "Brief", steps }],
      files: [],
      workspaceChanges: { state: "none" },
    },
    resume: { possible: false },
    stopRequested: false,
    files: [],
    ...overrides,
  };
}

export function definition(
  overrides: Partial<WorkflowDefinition> = {},
): WorkflowDefinition {
  return {
    kind: "definition",
    revision,
    name: "harness-shorts",
    cases: [{ name: "delivery", args: { drafts: ["one", "two"] } }],
    recent: [],
    live: { available: true },
    outline: { phases: [] },
    findings: [],
    resumable: true,
    blockers: [],
    ...overrides,
  };
}

const sendable = (value: unknown): unknown =>
  Array.isArray(value)
    ? value.map(sendable)
    : typeof value === "object" && value !== null
      ? Object.fromEntries(
          Object.entries(value).map(([key, item]) => [
            key,
            item === undefined ? null : sendable(item),
          ]),
        )
      : value;

/** A worker that records every request and answers with `respond`. */
export function fakeWorker(
  respond: (request: WorkflowRunRequest) => Promise<WorkflowRunReply>,
) {
  const requests: WorkflowRunRequest[] = [];
  return {
    requests,
    runWorkflow(request: WorkflowRunRequest) {
      // As Orca's bridge does: a request holding an `undefined` value never reaches the worker.
      if (JSON.stringify(request) !== JSON.stringify(sendable(request)))
        return Promise.reject(new Error("input: Invalid input"));
      requests.push(request);
      return respond(request);
    },
    async saveWorkflowFile() {
      return true;
    },
  };
}
