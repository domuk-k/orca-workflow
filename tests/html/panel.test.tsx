import "./setup";
import { expect, test } from "bun:test";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { createOpenLink, frameServices } from "../../plugin/src/frame-services";
import { PanelRoot } from "../../plugin/src/panel-root";
import { approval, runDoor } from "../../plugin/src/run-approval";
import {
  type WorkflowCatalogServices,
  WorkspaceWorkflowDetails,
  workflowArgs,
} from "../../plugin/src/workflow-list";
import { runSession } from "../../plugin/src/workflow-run";
import type {
  WorkflowRunReply,
  WorkflowRunRequest,
} from "../../src/contracts/workflow-run";
import { workflowCatalog } from "./host";
import { definition, revision, step, workflowRun } from "./workflow-fixture";

async function mount(catalog: WorkflowCatalogServices = workflowCatalog) {
  const element = document.createElement("div");
  document.body.append(element);
  const root = createRoot(element);
  await act(async () => root.render(<PanelRoot catalog={catalog} />));
  const button = (label: string) => {
    const found = Array.from(element.querySelectorAll("button")).find(
      (item) => item.textContent === label,
    );
    if (!found) throw new Error(`Missing ${label}`);
    return found;
  };
  return {
    element,
    button,
    async close() {
      await act(async () => root.unmount());
      element.remove();
    },
  };
}

test("home lists only the workspace's workflows and opens one's screen", async () => {
  const ui = await mount();
  try {
    const rows = Array.from(
      ui.element.querySelectorAll(
        '[aria-label="Workflow list"] .panel-list button',
      ),
      (row) => row.textContent,
    );
    expect(rows).toEqual(["harness-shortsWorkspace · harness-shorts.js"]);
    expect(ui.element.textContent).not.toContain("Mac mini");
    expect(ui.element.querySelector('[aria-label="Runs"]')).toBeNull();
    await act(async () =>
      ui.element
        .querySelector<HTMLButtonElement>(
          '[aria-label="Workflow list"] .panel-list button',
        )
        ?.click(),
    );
    expect(ui.element.querySelector("h1")?.textContent).toBe("harness-shorts");
    expect(ui.element.textContent).toContain("Workspace · harness-shorts.js");
    expect(
      ui.element.querySelector('[aria-label="Declared inputs"] li')
        ?.textContent,
    ).toBe("draftsExisting drafts in orderstring[] · min 2 · required");
    expect(ui.element.textContent).toContain(
      "Live execution is unavailable for this workflow.",
    );
    await act(async () => ui.button("← Workflows").click());
    expect(
      ui.element.querySelector('[aria-label="Workflow list"]'),
    ).not.toBeNull();
  } finally {
    await ui.close();
  }
});

test("a workspace with no workflows says where they are read from", async () => {
  const ui = await mount({
    ...workflowCatalog,
    async listWorkflows() {
      return {
        workspace: "available",
        workspaceName: "main",
        entries: [],
      };
    },
  });
  try {
    expect(ui.element.textContent).toContain("No workflows yet");
    expect(ui.element.textContent).toContain(
      "Workflows are read from this workspace's .odw/workflows folder.",
    );
  } finally {
    await ui.close();
  }
});

test("a workspace workflow runs a test case with the inputs entered in its form", async () => {
  const entry = (
    await workflowCatalog.listWorkflows(new AbortController().signal)
  ).entries[0];
  if (!entry) throw new Error("Missing workspace entry");
  const requests: WorkflowRunRequest[] = [];
  const run = workflowRun({ state: "passed", createdAt: Date.now() }, [
    step({
      id: "agent-1",
      title: "Lead",
      usage: {
        inputTokens: 206_483,
        outputTokens: 1_337,
        cacheReadTokens: 151_808,
      },
    }),
  ]);
  run.files = [
    { filename: "guide.md", content: "# Guide", format: "markdown", size: 7 },
  ];
  const element = document.createElement("div");
  document.body.append(element);
  const root = createRoot(element);
  const button = (label: string) => {
    const found = Array.from(element.querySelectorAll("button")).find(
      (item) => item.textContent === label,
    );
    if (!found) throw new Error(`Missing ${label}`);
    return found;
  };
  try {
    await act(async () => {
      root.render(
        <WorkspaceWorkflowDetails
          entry={entry}
          onBack={() => {}}
          services={{
            async saveWorkflowFile() {
              return true;
            },
            async runWorkflow(request) {
              requests.push(request);
              if (request.kind !== "describe") return { kind: "run", run };
              return definition();
            },
          }}
        />,
      );
    });
    const drafts = element.querySelectorAll("textarea");
    expect(Array.from(drafts, (item) => item.value)).toEqual(["one", "two"]);
    await act(async () => button("Add item").click());
    expect(element.querySelectorAll("textarea")).toHaveLength(3);
    await act(async () => button("Remove last").click());
    expect(element.querySelectorAll("textarea")).toHaveLength(2);
    // A script with no exec or fetch call runs its test at one press; nothing asks first.
    expect(button("Run live").disabled).toBe(false);
    await act(async () => button("Run test").click());
    const start = requests.find((request) => request.kind === "start");
    expect(start).toMatchObject({
      mode: "replay",
      caseName: "delivery",
      revision,
      args: { drafts: ["one", "two"] },
    });
    expect(element.querySelector("h1")?.textContent).toBe(
      "Live run · delivery",
    );
    expect(element.textContent).toContain(
      "Live · 206.5K in (151.8K cached) · 1.3K out",
    );
    const tab = (label: string) =>
      act(async () =>
        Array.from(
          element.querySelectorAll<HTMLButtonElement>(
            "paui-compact-tabs button",
          ),
        )
          .find((item) => item.textContent === label)
          ?.click(),
      );
    expect(element.querySelector("paui-step-list")).toBeNull();
    await tab("Progress");
    const steps = element.querySelector("paui-step-list");
    expect(Reflect.get(steps ?? {}, "steps")).toMatchObject([
      {
        id: "agent-1",
        label: "Lead",
        state: "done",
        description: "206.5K in (151.8K cached) · 1.3K out",
      },
    ]);
    await tab("Result");
    await act(async () =>
      element
        .querySelector<HTMLButtonElement>('[aria-label="Result files"] button')
        ?.click(),
    );
    expect(element.querySelector("h1")?.textContent).toBe("guide.md");
    const starts = () => requests.filter(({ kind }) => kind === "start");
    expect(starts()).toHaveLength(1);
    await act(async () => button("← Live run · delivery").click());
    await act(async () => button("← harness-shorts").click());
    await act(async () => button("Run live").click());
    expect(starts()).toHaveLength(1);
    const approval = element.querySelector("paui-approval-card");
    expect(Reflect.get(approval ?? {}, "request")).toMatchObject({
      title: "Run live",
    });
    // happy-dom does not send a slotted button's click through its slot; Ctrl+Enter is the card's.
    await act(async () =>
      approval?.shadowRoot?.dispatchEvent(
        new window.KeyboardEvent("keydown", {
          key: "Enter",
          ctrlKey: true,
        }) as unknown as Event,
      ),
    );
    expect(starts().at(-1)).toMatchObject({
      mode: "live",
      args: { drafts: ["one", "two"] },
    });
    expect(starts().at(-1)).not.toHaveProperty("caseName", "delivery");
  } finally {
    await act(async () => root.unmount());
    element.remove();
  }
});

test("a run screen stays through workspace events that do not change the focused workspace", async () => {
  const run = workflowRun({ mode: "replay" });
  const handlers = new Map<string, ((payload: unknown) => void)[]>();
  const fire = (event: string, payload: unknown) =>
    act(async () => {
      for (const handler of handlers.get(event) ?? []) handler(payload);
    });
  const focus = (workspaceId: string) =>
    fire("workspace.changed", {
      context: {
        workspaceId,
        branch: "main",
        displayName: "main",
        terminals: [],
      },
    });
  let inspects = 0;
  Reflect.set(window, "orca", {
    on(event: string, handler: (payload: unknown) => void) {
      handlers.set(event, [...(handlers.get(event) ?? []), handler]);
      return { dispose() {} };
    },
    plugin: {
      async request(name: string, input: WorkflowRunRequest) {
        if (name === "workflow.list")
          return workflowCatalog.listWorkflows(new AbortController().signal);
        if (input.kind === "describe") return definition({ recent: [run] });
        if (input.kind === "inspect") inspects++;
        return { kind: "run", run };
      },
    },
  });
  const catalog = frameServices();
  // Orca first tells a new subscriber which workspace is focused.
  await focus("main");
  const ui = await mount(catalog);
  try {
    const entry = (
      await workflowCatalog.listWorkflows(new AbortController().signal)
    ).entries[0];
    if (!entry) throw new Error("Missing workspace entry");
    await act(async () =>
      Array.from(ui.element.querySelectorAll("button"))
        .find((item) => item.textContent?.includes("harness-shorts"))
        ?.click(),
    );
    await act(async () =>
      Array.from(
        ui.element.querySelectorAll<HTMLButtonElement>(
          "paui-compact-tabs button",
        ),
      )
        .find((item) => item.textContent?.startsWith("History"))
        ?.click(),
    );
    await act(async () =>
      ui.element
        .querySelector<HTMLButtonElement>('[aria-label="Runs"] button')
        ?.click(),
    );
    const title = "Test run · delivery";
    expect(ui.element.querySelector("h1")?.textContent).toBe(title);
    const session = runSession(catalog, entry.id);
    // A live run's own workspace appearing, and its agents' terminals opening.
    await fire("workspace.created", { workspaceId: "wf-harness-shorts-1" });
    await focus("main");
    expect(ui.element.querySelector("h1")?.textContent).toBe(title);
    expect(runSession(catalog, entry.id)).toBe(session);
    const reads = inspects;
    await act(() => Bun.sleep(1200));
    expect(inspects).toBeGreaterThan(reads);
    await focus("other");
    expect(ui.element.querySelector("h1")?.textContent).not.toBe(title);
    expect(runSession(catalog, entry.id)).not.toBe(session);
  } finally {
    await ui.close();
    Reflect.deleteProperty(window, "orca");
  }
});

test("workflow inputs name the first missing or malformed value before a run starts", () => {
  const fields: Parameters<typeof workflowArgs>[0] = [
    { name: "topic", type: "string", required: true, control: "string" },
    {
      name: "drafts",
      type: "string[] · min 2",
      required: false,
      control: "string_list",
      minItems: 2,
    },
    { name: "extra", type: "unknown", required: false, control: "json" },
  ];
  expect(workflowArgs(fields, { topic: " " })).toEqual({
    error: "topic is required.",
  });
  expect(workflowArgs(fields, { topic: "a", drafts: ["x", ""] })).toEqual({
    error: "drafts needs at least 2 items.",
  });
  expect(workflowArgs(fields, { topic: "a", extra: "{" })).toEqual({
    error: "extra is not valid JSON.",
  });
  expect(
    workflowArgs(fields, { topic: "a", drafts: ["", ""], extra: '{"n":1}' }),
  ).toEqual({ args: { topic: "a", extra: { n: 1 } } });
});

test("the link opener opens only web pages, through Orca's shell", async () => {
  const url = "http://example.com/source?lang=ko";
  expect(await createOpenLink({})(url)).toBe(false);
  for (const [native, expected] of [
    [{ opened: true }, true],
    // Cancelling Orca's consent dialog is the person's choice, not a failure.
    [{ opened: false, reason: "cancelled" }, true],
    [{ opened: false, reason: "consent-unavailable" }, false],
    [{ opened: false }, false],
    [{ opened: "true" }, false],
    [undefined, false],
  ] as const) {
    const calls: string[] = [];
    const open = createOpenLink({
      shell: {
        async openExternal(target) {
          calls.push(target);
          return native;
        },
      },
    });
    for (const invalid of [
      "file:///tmp/report",
      "javascript:void(0)",
      "/relative",
    ])
      expect(await open(invalid)).toBe(false);
    expect(calls).toEqual([]);
    expect(await open(url)).toBe(expected);
    expect(calls).toEqual([url]);
  }
});

/** Orca's frame with one workflow whose script calls `exec`, and storage like Orca's bridge. */
function execFrame(storage: object) {
  const handlers = new Map<string, ((payload: unknown) => void)[]>();
  const starts: WorkflowRunRequest[] = [];
  const run = workflowRun({ mode: "replay", state: "passed" });
  Reflect.set(window, "orca", {
    on(event: string, handler: (payload: unknown) => void) {
      handlers.set(event, [...(handlers.get(event) ?? []), handler]);
      return { dispose() {} };
    },
    plugin: {
      async request(name: string, input: WorkflowRunRequest) {
        if (name === "workflow.list")
          return workflowCatalog.listWorkflows(new AbortController().signal);
        if (input.kind === "describe")
          return definition({
            blockers: [{ line: 4, column: 7, call: "exec" }],
          });
        if (input.kind === "start") starts.push(input);
        return { kind: "run", run };
      },
    },
    storage,
  });
  const focus = (workspaceId: string) =>
    act(async () => {
      for (const handler of handlers.get("workspace.changed") ?? [])
        handler({
          context: {
            workspaceId,
            branch: "main",
            displayName: "main",
            terminals: [],
          },
        });
    });
  return { starts, focus };
}

async function openWorkflow(ui: Awaited<ReturnType<typeof mount>>) {
  await act(async () =>
    Array.from(ui.element.querySelectorAll("button"))
      .find((item) => item.textContent?.includes("harness-shorts"))
      ?.click(),
  );
  await act(() => Bun.sleep(0));
}

const card = (ui: { element: HTMLElement }) =>
  ui.element.querySelector('[aria-label="Inputs"] paui-approval-card');
const approveCard = (ui: { element: HTMLElement }) =>
  act(async () =>
    card(ui)?.shadowRoot?.dispatchEvent(
      new window.KeyboardEvent("keydown", {
        key: "Enter",
        ctrlKey: true,
      }) as unknown as Event,
    ),
  );

test("an approved revision is remembered per workspace in the plugin's storage", async () => {
  const values = new Map<string, unknown>();
  const frame = execFrame({
    async get(key: string) {
      return values.get(key) ?? null;
    },
    // Orca's bridge refuses a value holding `undefined`, so this storage does too.
    async set(key: string, value: unknown) {
      const sent = JSON.parse(JSON.stringify(value) ?? "null");
      if (!Bun.deepEquals(sent, value, true))
        throw new Error("undefined is not a JSON value");
      values.set(key, value);
    },
  });
  let ui = await mount(frameServices());
  await frame.focus("ws-1");
  try {
    await openWorkflow(ui);
    await act(async () => ui.button("Run test").click());
    expect(frame.starts).toHaveLength(0);
    await approveCard(ui);
    expect(frame.starts).toHaveLength(1);
    expect([...values]).toEqual([
      [
        `approved-test-revision:${JSON.stringify(["ws-1", "workspace:.odw/workflows/harness-shorts.js"])}`,
        revision,
      ],
    ]);
  } finally {
    await ui.close();
  }
  // The panel opened again: the remembered revision runs at once.
  ui = await mount(frameServices());
  try {
    await frame.focus("ws-1");
    await openWorkflow(ui);
    await act(async () => ui.button("Run test").click());
    expect(card(ui)).toBeNull();
    expect(frame.starts).toHaveLength(2);
  } finally {
    await ui.close();
  }
  // Another workspace with a workflow at the same path has no record.
  ui = await mount(frameServices());
  try {
    await frame.focus("ws-2");
    await openWorkflow(ui);
    await act(async () => ui.button("Run test").click());
    expect(card(ui)).not.toBeNull();
  } finally {
    await ui.close();
    Reflect.deleteProperty(window, "orca");
  }
});

test("a storage that fails never blocks a run", async () => {
  const frame = execFrame({
    async get() {
      throw new Error("storage unavailable");
    },
    async set() {
      throw new Error("storage unavailable");
    },
  });
  const ui = await mount(frameServices());
  await frame.focus("ws-1");
  try {
    await openWorkflow(ui);
    await act(async () => ui.button("Run test").click());
    await approveCard(ui);
    expect(frame.starts).toHaveLength(1);
    expect(ui.element.querySelector("h1")?.textContent).toBe(
      "Test run · delivery",
    );
  } finally {
    await ui.close();
    Reflect.deleteProperty(window, "orca");
  }
});

test("the Run live card says where the run's things are kept", () => {
  const door = runDoor(definition(), "live", undefined);
  if (door.kind !== "confirm-live") throw new Error("Expected the live card");
  expect(approval(door).note).toEndWith(
    "Agents work in a new Orca workspace. The run's record and results are kept outside this workspace.",
  );
});

function unlistedCatalog(
  workflows: Extract<WorkflowRunReply, { kind: "unlisted" }>["workflows"],
) {
  const requests: WorkflowRunRequest[] = [];
  const catalog: WorkflowCatalogServices = {
    ...workflowCatalog,
    async runWorkflow(request) {
      requests.push(request);
      if (request.kind === "unlisted") return { kind: "unlisted", workflows };
      return { kind: "unavailable", message: "Refused." };
    },
  };
  return {
    catalog,
    asked: () => requests.filter((r) => r.kind === "unlisted").length,
    requests,
  };
}

test("home shows no entry for gone workflows when there are none", async () => {
  const fake = unlistedCatalog([]);
  const ui = await mount(fake.catalog);
  try {
    expect(fake.asked()).toBe(1);
    expect(ui.element.querySelector("paui-disclosure")).toBeNull();
  } finally {
    await ui.close();
  }
});

test("home lists gone workflows folded under the list, asked once, and opens one's runs", async () => {
  const run = workflowRun({ state: "passed" });
  const summary = {
    id: run.id,
    mode: run.mode,
    createdAt: run.createdAt,
    state: run.state,
    engine: run.engine,
  };
  const fake = unlistedCatalog([
    {
      workflowId: "workspace:.odw/workflows/reference-survey.js",
      name: "reference-survey",
      runs: [summary, { ...summary, id: crypto.randomUUID() }],
    },
  ]);
  const ui = await mount(fake.catalog);
  try {
    const entry = ui.element.querySelector("paui-disclosure");
    expect(entry?.textContent).toBe(
      "No longer in this workspace · 1reference-survey2 runs",
    );
    expect(Reflect.get(entry ?? {}, "expanded")).toBe(false);
    await act(() => Bun.sleep(1200));
    expect(fake.asked()).toBe(1);
    await act(async () => {
      entry?.shadowRoot?.querySelector("button")?.click();
    });
    expect(Reflect.get(entry ?? {}, "expanded")).toBe(true);
    await act(async () => ui.button("reference-survey2 runs").click());
    expect(ui.element.querySelector("h1")?.textContent).toBe(
      "reference-survey",
    );
    expect(ui.element.querySelector("paui-compact-tabs")).toBeNull();
    expect(
      ui.element.querySelectorAll('[aria-label="Runs"] button'),
    ).toHaveLength(2);
    expect(fake.requests.map((r) => r.kind)).toEqual(["unlisted"]);
    await act(async () => ui.button("← Workflows").click());
    // Coming back loads the list again, and the entry stays unfolded.
    expect(fake.asked()).toBe(2);
    expect(
      Reflect.get(
        ui.element.querySelector("paui-disclosure") ?? {},
        "expanded",
      ),
    ).toBe(true);
  } finally {
    await ui.close();
  }
});
test("live approval does not authorize commands during a later test", async () => {
  const values = new Map<string, unknown>();
  const frame = execFrame({
    async get(k: string) {
      return values.get(k) ?? null;
    },
    async set(k: string, v: unknown) {
      values.set(k, v);
    },
  });
  for (const action of ["Run live", "Run test"]) {
    const ui = await mount(frameServices());
    try {
      await frame.focus("ws-1");
      await openWorkflow(ui);
      await act(async () => ui.button(action).click());
      if (action === "Run live")
        expect(card(ui)?.textContent).toContain("exec");
      if (action === "Run live") await approveCard(ui);
      else expect(frame.starts).toHaveLength(1);
    } finally {
      await ui.close();
    }
  }
  Reflect.deleteProperty(window, "orca");
});

test("first use shows examples, offers an authoring prompt and can refresh an empty project", async () => {
  let copied = "";
  const catalog = await workflowCatalog.listWorkflows(
    new AbortController().signal,
  );
  let empty = true;
  const ui = await mount({
    ...workflowCatalog,
    copyText(text) {
      copied = text;
      return true;
    },
    async listWorkflows() {
      return {
        ...catalog,
        entries: empty ? [] : catalog.entries,
        examples: [
          {
            ...catalog.entries[0]!,
            id: "example:/code-review.js",
            name: "code-review",
          },
        ],
      };
    },
  });
  try {
    expect(ui.element.querySelector("details")?.open).toBe(true);
    expect(ui.element.textContent).toContain("code-review");
    await act(async () => ui.button("Copy prompt").click());
    expect(copied).toContain("workflow-guide");
    expect(copied).toContain("workflow-test --show");
    empty = false;
    await act(async () =>
      ui.element
        .querySelector<HTMLButtonElement>(
          'button[aria-label="Refresh workflows"]',
        )
        ?.click(),
    );
    expect(ui.element.textContent).toContain("harness-shorts");
    expect(ui.element.textContent).not.toContain("No workflows yet");
  } finally {
    await ui.close();
  }
});
