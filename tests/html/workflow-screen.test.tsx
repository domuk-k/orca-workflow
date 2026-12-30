import "./setup";
import { expect, test } from "bun:test";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { elapsedText } from "../../plugin/src/panel-parts";
import {
  claudeIcon,
  geminiIcon,
  openaiIcon,
  providerIcon,
} from "../../plugin/src/provider-icons";
import { WorkspaceWorkflowDetails } from "../../plugin/src/workflow-list";
import { runTitle } from "../../plugin/src/workflow-run-view";
import type {
  WorkflowRun,
  WorkflowRunReply,
  WorkflowRunRequest,
  WorkflowRunSummary,
} from "../../src/contracts/workflow-run";
import { workflowCatalog } from "./host";
import {
  definition,
  fakeWorker,
  revision,
  step,
  workflowRun,
} from "./workflow-fixture";

const listed = (
  await workflowCatalog.listWorkflows(new AbortController().signal)
).entries[0];
if (!listed) throw new Error("Missing workspace entry");
const entry = listed;

async function mount(
  services: Parameters<typeof WorkspaceWorkflowDetails>[0]["services"],
  unlisted?: WorkflowRunSummary[],
) {
  const element = document.createElement("div");
  document.body.append(element);
  const root = createRoot(element);
  await act(async () =>
    root.render(
      <WorkspaceWorkflowDetails
        entry={entry}
        services={services}
        onBack={() => {}}
        unlisted={unlisted}
      />,
    ),
  );
  const buttons = () => Array.from(element.querySelectorAll("button"));
  const find = (label: string) =>
    buttons().find((item) => item.textContent?.trim() === label);
  const button = (label: string) => {
    const found = find(label);
    if (!found) throw new Error(`Missing ${label}`);
    return found;
  };
  // A click on a tab also moves the focus to it, which happy-dom's click() does not.
  const tab = (label: string) =>
    act(async () => {
      const button = Array.from(
        element.querySelectorAll<HTMLButtonElement>("paui-compact-tabs button"),
      ).find((item) => item.textContent?.trim().startsWith(label));
      button?.focus();
      button?.click();
    });
  return {
    element,
    find,
    button,
    tab,
    text: () => element.textContent ?? "",
    click: (label: string) => act(async () => button(label).click()),
    async openFirstRun() {
      await tab("History");
      await act(async () =>
        element
          .querySelector<HTMLButtonElement>('[aria-label="Runs"] button')
          ?.click(),
      );
    },
    close: async () => {
      await act(async () => root.unmount());
      element.remove();
    },
  };
}

/** A worker that lists `run` in its history and answers every run request from `answer`. */
function worker(
  run: WorkflowRun,
  answer: (request: WorkflowRunRequest, inspects: number) => WorkflowRun,
  overrides: Parameters<typeof definition>[0] = {},
) {
  let inspects = 0;
  const services = fakeWorker(async (request): Promise<WorkflowRunReply> => {
    if (request.kind === "describe")
      return definition({ recent: [run], ...overrides });
    if (request.kind === "inspect") inspects++;
    return { kind: "run", run: answer(request, inspects) };
  });
  return {
    services,
    inspects: () => inspects,
    sent: (kind: WorkflowRunRequest["kind"]) =>
      services.requests.filter((request) => request.kind === kind),
  };
}

const settle = (ms: number) => act(() => Bun.sleep(ms));

/** Every item the run screen handed to its Affika step lists, in screen order. */
const items = (view: { element: HTMLElement }) =>
  Array.from(view.element.querySelectorAll("paui-step-list")).flatMap(
    (list) =>
      Reflect.get(list, "steps") as Record<string, string | undefined>[],
  );

const approve = (card: Element | null | undefined) =>
  act(async () =>
    card?.shadowRoot?.querySelector<HTMLButtonElement>(".approve")?.click(),
  );

/**
 * Decides on a card whose buttons are the panel's own, in the card's slots. happy-dom does not
 * send a slotted button's events through its slot, so this presses the card's own shortcut
 * (Esc, or Ctrl+Enter), which a real browser handles the same way.
 */
const press = (
  card: Element | null | undefined,
  decision: "approve" | "deny",
) =>
  act(async () =>
    card?.shadowRoot?.dispatchEvent(
      new window.KeyboardEvent("keydown", {
        key: decision === "deny" ? "Escape" : "Enter",
        ctrlKey: decision === "approve",
      }) as unknown as Event,
    ),
  );
const workspaceCard = (view: { element: HTMLElement }) =>
  view.element.querySelector('[aria-label="Workspace"] paui-approval-card');

test("a running run is watched until it passes, then read no more", async () => {
  const id = crypto.randomUUID();
  const running = workflowRun({ id, mode: "replay" }, [
    step({ state: "running", endedAt: undefined }),
  ]);
  const passed = workflowRun({ id, mode: "replay", state: "passed" }, [step()]);
  const w = worker(running, (_, inspects) => (inspects < 3 ? running : passed));
  const view = await mount(w.services);
  try {
    await view.openFirstRun();
    expect(view.text()).toContain("Running");
    expect(view.text()).toContain("Test: recorded replies, no model");
    await settle(1300);
    expect(view.text()).toContain("Passed");
    const reads = w.inspects();
    await settle(1200);
    expect(w.inspects()).toBe(reads);
  } finally {
    await view.close();
  }
});

test("a run that stopped midway is not watched, resumes once, and is watched again", async () => {
  const id = crypto.randomUUID();
  const interrupted = workflowRun(
    { id, mode: "replay", engine: "interrupted", resume: { possible: true } },
    [step({ endedAt: 60_000 }), step({ state: "running", endedAt: undefined })],
  );
  const running = workflowRun({ id, mode: "replay" });
  let resumed = false;
  const w = worker(interrupted, (request) => {
    if (request.kind === "resume") resumed = true;
    return resumed ? running : interrupted;
  });
  const view = await mount(w.services);
  try {
    await view.openFirstRun();
    expect(view.text()).toContain("Stopped midway");
    expect(view.text()).toContain("Last progress");
    expect(view.find("Stop run")).toBeUndefined();
    const reads = w.inspects();
    await settle(1200);
    expect(w.inspects()).toBe(reads);
    await act(async () => {
      view.button("Run remaining steps").click();
      view.button("Run remaining steps").click();
    });
    expect(w.sent("resume")).toHaveLength(1);
    expect(view.text()).toContain("Running");
    expect(view.find("Stop run")).toBeDefined();
    await settle(1200);
    expect(w.inspects()).toBeGreaterThan(reads);
  } finally {
    await view.close();
  }
});

test("the header holds the run's one action; what an action reports appears under the tabs", async () => {
  const run = workflowRun({
    engine: "interrupted",
    resume: { possible: true },
    workspace: { path: "/w/run-1", state: "kept" },
  });
  const view = await mount(
    fakeWorker(async (request) => {
      if (request.kind === "describe") return definition({ recent: [run] });
      if (request.kind === "resume")
        return { kind: "unavailable", message: "The engine could not start." };
      return { kind: "run", run };
    }),
  );
  try {
    await view.openFirstRun();
    const header = view.element.querySelector(".workflow-run > .panel-section");
    expect(
      Array.from(
        header?.querySelectorAll("button") ?? [],
        (b) => b.textContent,
      ),
    ).toEqual(["Run remaining steps"]);
    const tabs = view.element.querySelector("paui-compact-tabs");
    await view.click("Run remaining steps");
    const alert = view.element.querySelector('[role="alert"]');
    expect(alert?.textContent).toBe("The engine could not start.");
    expect(alert?.previousElementSibling).toBe(tabs);
  } finally {
    await view.close();
  }
});

test("a run that cannot be resumed says why and offers no button", async () => {
  const run = workflowRun({
    engine: "interrupted",
    resume: { possible: false, reason: "It ran a command whose end was lost." },
  });
  const view = await mount(worker(run, () => run).services);
  try {
    await view.openFirstRun();
    expect(view.text()).toContain("It ran a command whose end was lost.");
    expect(view.find("Run remaining steps")).toBeUndefined();
  } finally {
    await view.close();
  }
});

test("a phase's commands are one Affika tool-call group, and a failed command keeps its failure", async () => {
  const run = workflowRun({ state: "failed" }, [
    step({ id: "c1", kind: "command", title: "npm test", state: "done" }),
    step({
      id: "c2",
      kind: "command",
      title: "npm run lint",
      state: "failed",
      failure: "lint found 2 errors",
    }),
    step({ id: "a1", title: "Writer" }),
  ]);
  const view = await mount(worker(run, () => run).services);
  try {
    await view.openFirstRun();
    await view.tab("Progress");
    const group = view.element.querySelector("paui-tool-call-group");
    expect(group?.getAttribute("label")).toBe("Commands");
    const cards = Array.from(
      group?.querySelectorAll("paui-tool-call-card") ?? [],
      (card) => [
        card.textContent,
        card.getAttribute("tool"),
        card.getAttribute("status"),
        card.getAttribute("error"),
      ],
    );
    expect(cards).toEqual([
      ["npm test", "exec", "success", null],
      ["npm run lint", "exec", "error", "lint found 2 errors"],
    ]);
    expect(items(view).map((item) => item.label)).toEqual(["Writer"]);
  } finally {
    await view.close();
  }
});

for (const unknown of [false, true])
  test(`cleaning ${unknown ? "an unconfirmed" : "a finished"} run's workspace asks first${unknown ? ", warns and forces" : ""}, then shows what went with it`, async () => {
    const id = crypto.randomUUID();
    const kept = workflowRun({
      id,
      state: unknown ? "unknown" : "passed",
      workspace: { path: "/orca/workspaces/run-1", state: "kept" },
    });
    const removed: WorkflowRun = {
      ...kept,
      workspace: {
        path: "/orca/workspaces/run-1",
        state: "removed",
        discarded: ["?? notes.md"],
      },
    };
    const w = worker(kept, (request) =>
      request.kind === "clean" ? removed : kept,
    );
    const view = await mount(w.services);
    try {
      await view.openFirstRun();
      // The workspace belongs with what the run produced, not in the header above the tabs.
      expect(view.text()).not.toContain("Agent files · run-1");
      await view.tab("Result");
      expect(view.text()).toContain("Agent files · run-1");
      const tabs = view.element.querySelector("paui-compact-tabs");
      // Cancelling puts the focus back on the row's own button.
      await view.click("Clean up");
      await press(workspaceCard(view), "deny");
      expect(document.activeElement).toBe(view.button("Clean up"));
      await view.click("Clean up");
      expect(view.element.querySelector("paui-compact-tabs")).toBe(tabs);
      const card = workspaceCard(view);
      // A quiet confirmation under the row, opened on its safe choice.
      expect(card?.getAttribute("variant")).toBe("inline");
      expect(document.activeElement).toBe(view.button("Cancel"));
      // The confirmation names the workspace; the row above it steps aside while it is open.
      expect(view.text()).not.toContain("Agent files · run-1");
      expect(
        tabs?.previousElementSibling?.querySelector("paui-approval-card"),
      ).toBeNull();
      const request = Reflect.get(card ?? {}, "request");
      expect(request).toMatchObject({
        title: "Delete workspace run-1",
        description: unknown
          ? "Deletes the Orca workspace and its sessions, and the files agents wrote there. The remaining steps of this run cannot be run. This cannot be undone."
          : "Deletes the Orca workspace and its sessions, and the files agents wrote there. This cannot be undone.",
        risk: "high",
      });
      expect(w.sent("clean")).toHaveLength(0);
      await press(card, "approve");
      expect(w.sent("clean")).toEqual([
        {
          kind: "clean",
          workflowId: entry.id,
          runId: id,
          ...(unknown && { force: true }),
        },
      ]);
      expect(view.text()).toContain("Agent files · run-1 · Workspace removed");
      expect(document.activeElement?.textContent).toBe(
        "Agent files · run-1 · Workspace removed",
      );
      expect(
        Array.from(
          view.element.querySelectorAll('[aria-label="Deleted with it"] li'),
          (li) => li.textContent,
        ),
      ).toEqual(["notes.md"]);
      expect(view.find("Clean up")).toBeUndefined();
    } finally {
      await view.close();
    }
  });

for (const [mode, caseName, title] of [
  ["live", undefined, "Live run"],
  ["replay", "delivery", "Test run · delivery"],
] as const)
  test(`a passed ${mode} run says Passed under the title "${title}"`, async () => {
    const run = workflowRun({ mode, caseName, state: "passed" });
    const view = await mount(worker(run, () => run).services);
    try {
      await view.openFirstRun();
      expect(view.element.querySelector("h1")?.textContent).toBe(title);
      expect(
        view.element.querySelector('[role="status"] strong')?.textContent,
      ).toBe("Passed");
    } finally {
      await view.close();
    }
  });

test("a run refused only for its removed workspace says why and resumes with force once confirmed", async () => {
  const reason = "This run's workspace /w/run-1 was removed outside the panel.";
  const run = workflowRun({
    engine: "interrupted",
    resume: { possible: false, reason, forcible: true },
    workspace: { path: "/w/run-1", state: "gone" },
  });
  const w = worker(run, () => run);
  const view = await mount(w.services);
  try {
    await view.openFirstRun();
    expect(view.text()).toContain(reason);
    expect(view.find("Run remaining steps")).toBeUndefined();
    await view.click("Resume anyway");
    const card = view.element.querySelector("paui-approval-card");
    expect(Reflect.get(card ?? {}, "request")).toMatchObject({
      title: "Resume in a new workspace",
      risk: "medium",
    });
    expect(document.activeElement).toBe(view.button("Cancel"));
    await press(card, "deny");
    expect(w.sent("resume")).toHaveLength(0);
    await view.click("Resume anyway");
    await press(view.element.querySelector("paui-approval-card"), "approve");
    expect(w.sent("resume")).toEqual([
      { kind: "resume", workflowId: entry.id, runId: run.id, force: true },
    ]);
  } finally {
    await view.close();
  }
});

for (const [changes, said] of [
  [
    {
      state: "compared",
      files: [
        { path: "made.md", after: "??" },
        { path: "old.md -> new.md", before: "R ", after: "R " },
      ],
    },
    ["2 files changed in this workspace during the run", "made.md", "new.md"],
  ],
  [
    { state: "failed", reason: "fatal: not a git repository" },
    ["Could not compare this workspace: fatal: not a git repository"],
  ],
  [{ state: "compared", files: [] }, []],
  [{ state: "none" }, []],
] as const)
  test(`the Result tab says what the run changed in this workspace (${changes.state}, ${said.length} lines)`, async () => {
    const plain = workflowRun({ state: "passed" });
    const run = workflowRun({
      state: "passed",
      record: { ...plain.record, workspaceChanges: changes as never },
    });
    const view = await mount(worker(run, () => run).services);
    try {
      await view.openFirstRun();
      expect(view.text()).not.toContain("this workspace");
      await view.tab("Result");
      const line = view.element.querySelector(
        '[aria-label="Changes in this workspace"]',
      );
      if (said.length === 0) expect(line).toBeNull();
      for (const text of said) expect(line?.textContent).toContain(text);
    } finally {
      await view.close();
    }
  });

test("a workspace removed outside the panel says so and offers no clean up", async () => {
  const run = workflowRun({
    state: "passed",
    workspace: { path: "/orca/workspaces/run-1", state: "gone" },
  });
  const view = await mount(worker(run, () => run).services);
  try {
    await view.openFirstRun();
    await view.tab("Result");
    expect(view.text()).toContain(
      "Agent files · run-1 · Removed outside the panel. What it held is unknown.",
    );
    expect(view.find("Clean up")).toBeUndefined();
    expect(view.text()).not.toContain("No changed files");
  } finally {
    await view.close();
  }
});

test("a long list of deleted files shows paths only, eight of them, then how many more", async () => {
  const id = crypto.randomUUID();
  const lines = [
    "R  old.md -> new.md",
    ...Array.from({ length: 9 }, (_, index) => `?? file-${index}.json`),
  ];
  const kept = workflowRun({
    id,
    state: "passed",
    workspace: { path: "/w/run-1", state: "kept" },
  });
  const removed: WorkflowRun = {
    ...kept,
    workspace: { path: "/w/run-1", state: "removed", discarded: lines },
  };
  const w = worker(kept, (request) =>
    request.kind === "clean" ? removed : kept,
  );
  const view = await mount(w.services);
  try {
    await view.openFirstRun();
    await view.tab("Result");
    await view.click("Clean up");
    await press(workspaceCard(view), "approve");
    const shown = Array.from(
      view.element.querySelectorAll('[aria-label="Deleted with it"] li'),
      (li) => li.textContent,
    );
    expect(shown).toEqual([
      "new.md",
      ...Array.from({ length: 7 }, (_, index) => `file-${index}.json`),
      "and 2 more",
    ]);
    expect(
      view.element.querySelector('[aria-label="Deleted with it"] code'),
    ).toBeNull();
  } finally {
    await view.close();
  }
});

test("the step list keeps its rows and announces a change of state", async () => {
  const id = crypto.randomUUID();
  const running = workflowRun({ id, mode: "replay" }, [
    step({ id: "w", title: "Writer", state: "running", endedAt: undefined }),
  ]);
  const done = workflowRun({ id, mode: "replay", state: "passed" }, [
    step({ id: "w", title: "Writer" }),
  ]);
  const w = worker(running, (_, inspects) => (inspects < 3 ? running : done));
  const view = await mount(w.services);
  try {
    await view.openFirstRun();
    await view.tab("Progress");
    const list = view.element.querySelector("paui-step-list");
    const row = list?.shadowRoot?.querySelector('li[data-id="w"]');
    await settle(1300);
    expect(view.text()).toContain("Passed");
    expect(view.element.querySelector("paui-step-list")).toBe(list);
    expect(list?.shadowRoot?.querySelector('li[data-id="w"]')).toBe(row);
    expect(
      list?.shadowRoot?.querySelector('[role="status"]')?.textContent,
    ).toBe("Writer: Done");
  } finally {
    await view.close();
  }
});

test("history rows that would read the same also name their run id", async () => {
  const first = workflowRun({ mode: "replay", state: "passed", createdAt: 0 });
  const second = workflowRun({ mode: "replay", state: "passed", createdAt: 1 });
  const other = workflowRun({ mode: "live", state: "passed", createdAt: 0 });
  const view = await mount(
    fakeWorker(async (request) =>
      request.kind === "describe"
        ? definition({ recent: [first, second, other] })
        : { kind: "run", run: first },
    ),
  );
  try {
    await view.tab("History");
    expect(
      Array.from(
        view.element.querySelectorAll('[aria-label="Runs"] strong'),
        (strong) => strong.textContent,
      ),
    ).toEqual([
      `Test run · ${first.id.slice(0, 8)}`,
      `Test run · ${second.id.slice(0, 8)}`,
      "Live run",
    ]);
    await act(async () =>
      view.element
        .querySelector<HTMLButtonElement>('[aria-label="Runs"] button')
        ?.click(),
    );
    await view.tab("Result");
    expect(view.text()).toContain(`Run ID ${first.id}`);
  } finally {
    await view.close();
  }
});

test("agent steps are the Affika step list with open rows and a quiet success", async () => {
  const run = workflowRun({ state: "failed" }, [
    step({
      id: "writer",
      agent: "codex",
      model: "gpt-5",
      usage: { inputTokens: 2_000, outputTokens: 300, cacheReadTokens: 0 },
      web: { searches: ["mac mini"], opened: ["https://example.com"] },
    }),
    step({
      id: "a",
      group: "g",
      title: "Left",
      agent: "codex",
      model: "gpt-5",
      state: "failed",
    }),
    step({
      id: "b",
      group: "g",
      title: "Right",
      agent: "codex",
      model: "gpt-6",
    }),
  ]);
  const view = await mount(worker(run, () => run).services);
  try {
    await view.openFirstRun();
    await view.tab("Progress");
    const list = view.element.querySelector("paui-step-list");
    expect(list?.hasAttribute("quiet-success")).toBe(true);
    expect(items(view)).toEqual([
      {
        id: "writer",
        label: "Lead",
        state: "done",
        description: "gpt-5 · 2K in · 300 out · 1 search · 1 page",
        duration: "3s",
        action: "open",
      },
      {
        id: "a",
        label: "Left",
        state: "failed",
        description: "gpt-5",
        duration: "3s",
        action: "open",
        group: "2 steps",
      },
      {
        id: "b",
        label: "Right",
        state: "done",
        description: "gpt-6",
        duration: "3s",
        action: "open",
        group: "2 steps",
      },
    ]);
    // A successful row says nothing beside its title; a failed one keeps its badge.
    const badge = (id: string) =>
      list?.shadowRoot?.querySelector<HTMLElement>(
        `li[data-id="${id}"] paui-status-badge`,
      );
    expect(badge("writer")?.hidden).toBe(true);
    expect(badge("a")?.hidden).toBe(false);
    // The steps that ran together are marked once, by the list; the phase heading is its title.
    expect(
      view.element.querySelector('[aria-label="Progress"] h3')?.textContent,
    ).toBe("Brief");
    expect(
      Array.from(
        list?.shadowRoot?.querySelectorAll<HTMLElement>(
          '[part="parallel-group"]:not([hidden])',
        ) ?? [],
        (marker) => marker.textContent,
      ),
    ).toEqual(["Parallel · 2 steps"]);
  } finally {
    await view.close();
  }
});

test("a step row opens the step's screen, and coming back focuses that row", async () => {
  const run = workflowRun({ state: "passed" }, [
    step({
      id: "w",
      title: "Writer",
      agent: "codex",
      model: "gpt-5",
      effort: "low",
    }),
  ]);
  const view = await mount(worker(run, () => run).services);
  try {
    await view.openFirstRun();
    await view.tab("Progress");
    const control = (
      view.element.querySelector("paui-step-list") as HTMLElement & {
        stepControl(id: string): HTMLElement | null;
      }
    ).stepControl("w");
    expect(control?.getAttribute("aria-expanded")).toBeNull();
    await act(async () => control?.click());
    expect(view.element.querySelector("h1")?.textContent).toBe("Writer");
    // The run's meta line names the shared agent and model, so the step screen does not.
    expect(view.text()).not.toContain("gpt-5");
    expect(view.text()).toContain("Effortlow");
    await view.click("← Live run · delivery");
    const list = view.element.querySelector("paui-step-list") as HTMLElement & {
      stepControl(id: string): HTMLElement | null;
    };
    const back = list.stepControl("w");
    // The control lives in the row's own shadow root, so ask that root what has focus.
    expect((back?.getRootNode() as ShadowRoot | undefined)?.activeElement).toBe(
      back,
    );
  } finally {
    await view.close();
  }
});

test("our step states map onto the step list's own unconfirmed and unfollowed", async () => {
  const run = workflowRun(
    { engine: "interrupted", resume: { possible: true } },
    [
      step({ id: "r", state: "running", endedAt: undefined }),
      step({ id: "s", state: "stopped" }),
      step({ id: "u", state: "unknown", endedAt: undefined }),
    ],
  );
  const view = await mount(worker(run, () => run).services);
  try {
    await view.openFirstRun();
    await view.tab("Progress");
    expect(items(view).map(({ id, state }) => [id, state])).toEqual([
      ["r", "unfollowed"],
      ["s", "stopped"],
      ["u", "unconfirmed"],
    ]);
    // The component's own English words are the panel's, so nothing is overridden.
    const list = view.element.querySelector("paui-step-list");
    expect(
      ["r", "u"].map(
        (id) =>
          list?.shadowRoot?.querySelector(
            `li[data-id="${id}"] paui-status-badge`,
          )?.textContent,
      ),
    ).toEqual(["Not followed", "Unconfirmed"]);
    await act(async () =>
      (list as HTMLElement & { stepControl(id: string): HTMLElement | null })
        .stepControl("r")
        ?.click(),
    );
    expect(view.text()).toContain(
      "The engine that was following this step stopped. Its agent may still be running in Orca. Running the remaining steps follows it again.",
    );
  } finally {
    await view.close();
  }
});

test("a test run's step names no agent or model and claims no Orca agent", async () => {
  const run = workflowRun(
    { mode: "replay", engine: "interrupted", resume: { possible: true } },
    [
      step({
        id: "w",
        agent: "replay",
        model: "recorded",
        state: "running",
        endedAt: undefined,
      }),
    ],
  );
  const view = await mount(worker(run, () => run).services);
  try {
    await view.openFirstRun();
    await view.tab("Progress");
    expect(items(view)[0]?.description).toBeUndefined();
    await act(async () =>
      (
        view.element.querySelector("paui-step-list") as HTMLElement & {
          stepControl(id: string): HTMLElement | null;
        }
      )
        .stepControl("w")
        ?.click(),
    );
    expect(view.text()).toContain(
      "The engine that was following this step stopped. Running the remaining steps follows it again.",
    );
    expect(view.text()).not.toContain("Orca");
    expect(view.text()).not.toContain("replay");
  } finally {
    await view.close();
  }
});

test("command cards say stopped and unconfirmed in the card's own words", async () => {
  const run = workflowRun({ engine: "interrupted" }, [
    step({ id: "c1", kind: "command", title: "npm test", state: "stopped" }),
    step({
      id: "c2",
      kind: "command",
      title: "npm run lint",
      state: "unknown",
    }),
    step({
      id: "c3",
      kind: "command",
      title: "npm run build",
      state: "running",
      endedAt: undefined,
    }),
  ]);
  const view = await mount(worker(run, () => run).services);
  try {
    await view.openFirstRun();
    await view.tab("Progress");
    expect(
      Array.from(view.element.querySelectorAll("paui-tool-call-card"), (card) =>
        card.getAttribute("status"),
      ),
    ).toEqual(["stopped", "unconfirmed", "unconfirmed"]);
  } finally {
    await view.close();
  }
});

test("a step's web calls are cards, and an opened page's link goes to the opener", async () => {
  const run = workflowRun({ state: "passed" }, [
    step({
      id: "w",
      web: { searches: ["mac mini"], opened: ["https://example.com/a"] },
    }),
  ]);
  const opened: string[] = [];
  const element = document.createElement("div");
  document.body.append(element);
  const root = createRoot(element);
  try {
    await act(async () =>
      root.render(
        <WorkspaceWorkflowDetails
          entry={entry}
          services={worker(run, () => run).services}
          onBack={() => {}}
          openLink={async (url) => {
            opened.push(url);
            return true;
          }}
        />,
      ),
    );
    const click = (selector: string) =>
      act(async () => element.querySelector<HTMLElement>(selector)?.click());
    await act(async () =>
      Array.from(
        element.querySelectorAll<HTMLButtonElement>("paui-compact-tabs button"),
      )
        .find((item) => item.textContent?.startsWith("History"))
        ?.click(),
    );
    await click('[aria-label="Runs"] button');
    await act(async () =>
      Array.from(
        element.querySelectorAll<HTMLButtonElement>("paui-compact-tabs button"),
      )
        .find((item) => item.textContent?.startsWith("Progress"))
        ?.click(),
    );
    await act(async () =>
      (
        element.querySelector("paui-step-list") as HTMLElement & {
          stepControl(id: string): HTMLElement | null;
        }
      )
        .stepControl("w")
        ?.click(),
    );
    const cards = Array.from(
      element.querySelectorAll('[aria-label="Web calls"] paui-tool-call-card'),
    );
    expect(
      cards.map((card) => [
        card.getAttribute("tool"),
        card.textContent,
        card.getAttribute("href"),
      ]),
    ).toEqual([
      ["Web search", "mac mini", null],
      ["Open page", "https://example.com/a", "https://example.com/a"],
    ]);
    await act(async () =>
      cards[1]?.shadowRoot
        ?.querySelector<HTMLButtonElement>(".ui-tclc__link")
        ?.click(),
    );
    expect(opened).toEqual(["https://example.com/a"]);
  } finally {
    await act(async () => root.unmount());
    element.remove();
  }
});

test("a short run's waterfall gets no tick or range: the component chooses its axis", async () => {
  const run = workflowRun({ state: "passed" }, [
    step({ startedAt: 1_000, endedAt: 1_004 }),
  ]);
  const view = await mount(worker(run, () => run).services);
  try {
    await view.openFirstRun();
    await view.tab("Timeline");
    const trace = Reflect.get(
      view.element.querySelector("paui-trace-waterfall") ?? {},
      "trace",
    );
    expect(trace).not.toHaveProperty("tickInterval");
    expect(trace).not.toHaveProperty("range");
  } finally {
    await view.close();
  }
});

test("a timeline phase a person unfolds stays unfolded across tabs and a step's screen", async () => {
  const run = workflowRun({ state: "passed" }, [
    step({ id: "w", title: "Writer" }),
  ]);
  const view = await mount(worker(run, () => run).services);
  const phaseToggle = () =>
    Array.from(
      view.element
        .querySelector("paui-trace-waterfall")
        ?.shadowRoot?.querySelectorAll<HTMLButtonElement>(
          "button[data-fold]",
        ) ?? [],
    ).find((button) => button.getAttribute("aria-label")?.startsWith("Brief"));
  try {
    await view.openFirstRun();
    await view.tab("Timeline");
    expect(phaseToggle()?.getAttribute("aria-expanded")).toBe("false");
    await act(async () => phaseToggle()?.click());
    expect(phaseToggle()?.getAttribute("aria-expanded")).toBe("true");
    await view.tab("Progress");
    await act(async () =>
      (
        view.element.querySelector("paui-step-list") as HTMLElement & {
          stepControl(id: string): HTMLElement | null;
        }
      )
        .stepControl("w")
        ?.click(),
    );
    await view.click("← Live run · delivery");
    await view.tab("Timeline");
    expect(phaseToggle()?.getAttribute("aria-expanded")).toBe("true");
  } finally {
    await view.close();
  }
});

test("a result file is Affika's code block, wrapped to the panel and named for assistive tech", async () => {
  const content = '{\n  "durationMs": 4\n}\n';
  const run = workflowRun({
    state: "passed",
    files: [
      {
        filename: "review.json",
        content,
        format: "json",
        size: content.length,
      },
    ],
  });
  const view = await mount(worker(run, () => run).services);
  try {
    await view.openFirstRun();
    await view.tab("Result");
    await view.click("review.json");
    const block = view.element.querySelector("paui-code-block");
    expect(block?.hasAttribute("wrap")).toBe(true);
    expect(Reflect.get(block ?? {}, "value")).toBe(content);
    expect(
      block?.shadowRoot?.querySelector("pre")?.getAttribute("aria-label"),
    ).toBe("review.json");
    expect(view.element.querySelector("pre")).toBeNull();
  } finally {
    await view.close();
  }
});

test("a result file too large to preview shows its size and how to get it, with no preview or save", async () => {
  const run = workflowRun({
    state: "passed",
    files: [
      {
        filename: "huge.md",
        format: "markdown",
        size: 3 * 1024 * 1024,
        omitted: "too-large",
      },
    ],
  });
  const view = await mount(worker(run, () => run).services);
  try {
    await view.openFirstRun();
    await view.tab("Result");
    const files = view.element.querySelector('[aria-label="Result files"]');
    expect(files?.textContent).toBe(
      "huge.md 3.0 MB · Too large to preview. Put into workspace to get it.",
    );
    expect(files?.querySelector("button")).toBeNull();
  } finally {
    await view.close();
  }
});

test("the Flow tab draws the checked outline with its findings, errors first", async () => {
  const run = workflowRun({ state: "passed" });
  const view = await mount(
    worker(run, () => run, {
      outline: {
        phases: [
          {
            title: "Draft",
            line: 3,
            steps: [
              {
                kind: "agent",
                label: "분석가 · ${candidate.name}",
                line: 4,
                parallel: true,
                repeated: false,
                hasSchema: false,
              },
              {
                kind: "command",
                label: null,
                line: 9,
                parallel: false,
                repeated: true,
                hasSchema: false,
              },
            ],
          },
          { title: "묶기", line: 12, steps: [] },
        ],
      },
      findings: [
        {
          severity: "warning",
          rule: "w",
          line: 2,
          column: 1,
          message: "Loose label",
          fix: "Name it",
        },
        {
          severity: "error",
          rule: "e",
          line: 8,
          column: 1,
          message: "Unknown agent",
          fix: "Use codex",
        },
      ],
      resumable: false,
    }).services,
  );
  try {
    await view.tab("Flow");
    const flow = view.element.querySelector('[aria-label="Flow"]');
    const rows = Array.from(
      flow?.querySelectorAll('[aria-label="Findings"] li') ?? [],
      (li) => li.textContent,
    );
    // The row names its icon for assistive tech, so no hidden text is needed.
    expect(
      Array.from(
        flow?.querySelectorAll('[aria-label="Findings"] paui-row') ?? [],
        (row) => row.getAttribute("icon-label"),
      ),
    ).toEqual(["Error", "Warning"]);
    expect(flow?.querySelector(".sr-only")).toBeNull();
    expect(rows).toEqual([
      "Unknown agentUse codexline 8",
      "Loose labelName itline 2",
    ]);
    const phases = Array.from(
      flow?.querySelectorAll(".workflow-outline") ?? [],
    );
    expect(
      phases.map((phase) => phase.querySelector("h3")?.textContent),
    ).toEqual(["Draft", "묶기"]);
    // Call sites sit in the list under their phase heading, not beside it.
    expect(phases[0]?.querySelectorAll("ul > li")).toHaveLength(2);
    const placeholder = phases[0]?.querySelector(".workflow-placeholder");
    expect(placeholder?.textContent).toBe("candidate.name");
    const callSite = placeholder?.closest("paui-row");
    // A read-only Affika row: no button, no state badge, its marks in the meta slot.
    expect(callSite?.hasAttribute("interactive")).toBe(false);
    expect(callSite?.querySelector("paui-status-badge")).toBeNull();
    expect(callSite?.querySelector('[slot="meta"]')?.textContent).toBe(
      "parallel",
    );
    expect(callSite?.textContent).toBe("분석가 · candidate.nameparallel");
    expect(flow?.textContent).not.toContain("${");
    expect(flow?.textContent).toContain("candidate.nameparallel");
    expect(phases[1]?.textContent).toBe("묶기No agent or command calls");
    expect(flow?.textContent).toContain(
      "(label set at run time)command · repeated",
    );
    expect(flow?.textContent).toContain(
      "cannot be continued if it stops midway",
    );
    expect(flow?.querySelector("paui-trace-waterfall")).toBeNull();
  } finally {
    await view.close();
  }
});

test("live runs stay disabled with the reason, and history marks a run that stopped midway", async () => {
  const run = workflowRun({ mode: "replay", engine: "interrupted" });
  const view = await mount(
    worker(run, () => run, {
      live: { available: false, reason: "Orca is not reachable." },
    }).services,
  );
  try {
    expect(view.button("Run live").disabled).toBe(true);
    expect(view.text()).toContain("Orca is not reachable.");
    expect(view.text()).toContain("Run test: recorded replies, no model.");
    await view.tab("History");
    const row = view.element.querySelector('[aria-label="Runs"] button');
    // status · name · time, with a second line only for a state other than passed.
    expect(row?.textContent).toBe("Test runStopped midway01/01 00:00");
  } finally {
    await view.close();
  }
});

test("a history row is status · name · time, naming the case only when there are several", async () => {
  const passed = workflowRun({
    mode: "replay",
    caseName: "short",
    state: "passed",
  });
  const running = workflowRun({ mode: "live", caseName: "long" });
  const view = await mount(
    fakeWorker(async (request) =>
      request.kind === "describe"
        ? definition({
            recent: [passed, running],
            cases: [
              { name: "short", args: { drafts: ["a", "b"] } },
              { name: "long", args: { drafts: ["c", "d"] } },
            ],
          })
        : { kind: "run", run: passed },
    ),
  );
  try {
    await view.tab("History");
    const [first, second] = Array.from(
      view.element.querySelectorAll('[aria-label="Runs"] button'),
    );
    expect(first?.querySelector("strong")?.textContent).toBe(
      "Test run · short",
    );
    expect(first?.querySelector("small")).toBeNull();
    expect(first?.lastElementChild?.localName).toBe("time");
    expect(first?.querySelector(".lucide-chevron-right")).toBeNull();
    expect(second?.querySelector("strong")?.textContent).toBe(
      "Live run · long",
    );
    expect(second?.querySelector("small")?.textContent).toBe("Running");
  } finally {
    await view.close();
  }
});

for (const engine of ["running", "ended"] as const)
  test(`a ${engine} run never shows the service's resume reason`, async () => {
    const run = workflowRun({
      state: engine === "running" ? "running" : "passed",
      engine,
      resume: {
        possible: false,
        reason: "/runs/x/journal.lock is held by process 4242",
      },
    });
    const view = await mount(worker(run, () => run).services);
    try {
      await view.openFirstRun();
      expect(view.text()).not.toContain("journal.lock");
      expect(view.find("Run remaining steps")).toBeUndefined();
    } finally {
      await view.close();
    }
  });

test("the run screen's header is its own section above the tabs, like the workflow screen", async () => {
  const run = workflowRun({ state: "passed" });
  const view = await mount(worker(run, () => run).services);
  try {
    await view.openFirstRun();
    const header = view.element.querySelector(".workflow-run > .panel-section");
    expect(header?.textContent).toContain("Live");
    expect(header?.nextElementSibling?.localName).toBe("paui-compact-tabs");
  } finally {
    await view.close();
  }
});

test("a hidden panel does not read a running run", async () => {
  const run = workflowRun({ mode: "replay" });
  const w = worker(run, () => run);
  let shown = true;
  const view = await mount({
    ...w.services,
    visibility: { visible: () => shown, subscribe: () => () => {} },
  } as typeof w.services);
  try {
    shown = false;
    await view.click("Run test");
    expect(w.sent("start")).toHaveLength(1);
    expect(view.text()).toContain("Running");
    await settle(1200);
    expect(w.inspects()).toBe(0);
  } finally {
    await view.close();
  }
});

test("the panel waits longer for workflow.run than the worker waits for the CLI", async () => {
  const calls: { name: string; timeoutMs?: number }[] = [];
  Reflect.set(window, "orca", {
    plugin: {
      async request(name: string, _: unknown, options: { timeoutMs?: number }) {
        calls.push({ name, timeoutMs: options.timeoutMs });
        return { kind: "unavailable", message: "x" };
      },
    },
    storage: {},
    on: () => ({ dispose() {} }),
  });
  try {
    const { frameServices } = await import("../../plugin/src/frame-services");
    await frameServices().runWorkflow({ kind: "describe", workflowId: "w" });
    expect(calls).toEqual([{ name: "workflow.run", timeoutMs: 20_000 }]);
  } finally {
    Reflect.deleteProperty(window, "orca");
  }
});

test("a request never carries an undefined value, which Orca's bridge refuses", async () => {
  const sent: unknown[] = [];
  Reflect.set(window, "orca", {
    plugin: {
      async request(_: string, input: Record<string, unknown>) {
        // Orca's real bridge answers `invalid_params` here and the worker never sees the request.
        if (Object.values(input).includes(undefined))
          throw new Error("input: Invalid input");
        sent.push(input);
        return { kind: "unavailable", message: "x" };
      },
    },
    storage: {},
    on: () => ({ dispose() {} }),
  });
  try {
    const { frameServices } = await import("../../plugin/src/frame-services");
    await frameServices().runWorkflow({
      kind: "start",
      workflowId: "w",
      runId: "r",
      mode: "live",
      args: {},
      caseName: undefined,
    } as Parameters<ReturnType<typeof frameServices>["runWorkflow"]>[0]);
    expect(sent).toEqual([
      { kind: "start", workflowId: "w", runId: "r", mode: "live", args: {} },
    ]);
  } finally {
    Reflect.deleteProperty(window, "orca");
  }
});

test("durations keep their middle unit and round to the two largest units", () => {
  expect(
    [
      999,
      44_400,
      180_000,
      185_600,
      3_600_000 * 2 + 44_000,
      3_600_000 + 1_790_000,
    ].map(elapsedText),
  ).toEqual(["<1s", "44s", "3m 0s", "3m 6s", "2h 1m", "1h 30m"]);
});

test("a live run's timeline marks each agent step with its observed provider; a test run's with none", async () => {
  const trace = async (run: WorkflowRun) => {
    const view = await mount(worker(run, () => run).services);
    try {
      await view.openFirstRun();
      await view.tab("Timeline");
      const value = Reflect.get(
        view.element.querySelector("paui-trace-waterfall") ?? {},
        "trace",
      );
      return value.root.children.flatMap(
        (phase: { children: { id: string; icon?: string }[] }) =>
          phase.children.map(({ id, icon }) => [id, icon]),
      );
    } finally {
      await view.close();
    }
  };
  const steps = [
    step({ id: "codex", agent: "codex" }),
    step({ id: "claude", agent: "claude", model: "claude-opus-5" }),
    step({ id: "gemini", model: "gemini-3-pro" }),
    step({ id: "other", agent: "deepseek" }),
    step({ id: "cmd", kind: "command", title: "npm test", agent: "codex" }),
  ];
  expect(await trace(workflowRun({ state: "passed" }, steps))).toEqual([
    ["codex", openaiIcon],
    ["claude", claudeIcon],
    ["gemini", geminiIcon],
    ["other", undefined],
    ["cmd", undefined],
  ]);
  expect(
    await trace(workflowRun({ mode: "replay", state: "passed" }, steps)),
  ).toEqual(steps.map(({ id }) => [id, undefined]));
  expect(openaiIcon.startsWith("data:image/svg+xml,")).toBe(true);
});

test("provider marks come only from an observed agent or model", () => {
  expect(providerIcon("codex")).toBe(openaiIcon);
  expect(providerIcon(undefined, "gpt-6.2-astra")).toBe(openaiIcon);
  expect(providerIcon(undefined, "o4-mini")).toBe(openaiIcon);
  expect(providerIcon("claude")).toBe(claudeIcon);
  expect(providerIcon(undefined, "deepseek/deepseek-v4-pro")).toBeUndefined();
  expect(providerIcon()).toBeUndefined();
});

const execScript = {
  blockers: [
    { line: 4, column: 7, call: "exec" as const },
    { line: 9, column: 3, call: "fetch" as const },
  ],
};
const confirmation = (view: { element: HTMLElement }) =>
  view.element.querySelector('[aria-label="Inputs"] paui-approval-card');
const request = (view: { element: HTMLElement }) =>
  Reflect.get(confirmation(view) ?? {}, "request") as
    | {
        title: string;
        details: { label: string; value: string }[];
      }
    | undefined;
/** The card's own text, which the card shows in full in its preview slot. */
const note = (view: { element: HTMLElement }) =>
  confirmation(view)?.querySelector('[slot="preview"]')?.textContent ?? "";
const focused = () => document.activeElement?.textContent?.trim();

test("an unparsed workflow asks before replay even with no detected calls", async () => {
  const run = workflowRun({ mode: "replay", state: "passed" });
  const w = worker(run, () => run, {
    resumable: false,
    blockers: [],
    findings: [
      {
        rule: "parse",
        severity: "error",
        line: 1,
        column: 1,
        message: "Invalid syntax",
        fix: "Check syntax",
      },
    ],
  });
  const view = await mount(w.services);
  try {
    await view.click("Run test");
    expect(w.sent("start")).toHaveLength(0);
    expect(note(view)).toContain("could not parse");
    await press(confirmation(view), "deny");
    await view.click("Run live");
    expect(request(view)?.details[0]?.value).toContain("Unknown");
    expect(w.sent("start")).toHaveLength(0);
  } finally {
    await view.close();
  }
});

test("a test of a script with exec or fetch asks once, naming each call and its line", async () => {
  const run = workflowRun({ mode: "replay", state: "passed" });
  const w = worker(run, () => run, execScript);
  const view = await mount(w.services);
  try {
    await view.click("Run test");
    expect(w.sent("start")).toHaveLength(0);
    expect(note(view)).toBe(
      "Recorded replies replace agents. These calls run on your Mac. Approval also covers future tests of this script revision in this workspace.",
    );
    expect(request(view)).toMatchObject({
      title: "Run test",
      details: [
        { label: "exec", value: "line 4" },
        { label: "fetch", value: "line 9" },
      ],
    });
    await settle(30);
    expect(focused()).toBe("Cancel");
    await press(confirmation(view), "deny");
    expect(confirmation(view)).toBeNull();
    expect(focused()).toBe("Run test");
    expect(w.sent("start")).toHaveLength(0);

    await view.click("Run test");
    await press(confirmation(view), "approve");
    expect(w.sent("start")).toHaveLength(1);
    await view.click("← harness-shorts");
    // The same revision, approved on this screen, runs again without asking.
    await view.click("Run test");
    expect(confirmation(view)).toBeNull();
    expect(w.sent("start")).toHaveLength(2);
  } finally {
    await view.close();
  }
});

test("a test of a script with exec runs without asking once its revision is remembered", async () => {
  const run = workflowRun({ mode: "replay", state: "passed" });
  const w = worker(run, () => run, execScript);
  const view = await mount({
    ...w.services,
    approvals: {
      read: async () => revision,
      remember: async () => {},
    },
  });
  try {
    await view.click("Run test");
    expect(confirmation(view)).toBeNull();
    expect(w.sent("start")).toHaveLength(1);
  } finally {
    await view.close();
  }
});

for (const [remembered, changed] of [
  [undefined, false],
  [revision, false],
  ["b".repeat(64), true],
] as const)
  test(`Run live shows one card with the agent count${changed ? ", and says the script changed" : remembered ? " for the approved revision" : " when nothing is remembered"}`, async () => {
    const run = workflowRun({ state: "passed" });
    const remembers: string[] = [];
    const w = worker(run, () => run, {
      outline: {
        phases: [
          {
            title: "Brief",
            line: 2,
            steps: [
              {
                kind: "agent",
                label: "Lead",
                line: 3,
                parallel: false,
                repeated: false,
                hasSchema: false,
              },
              {
                kind: "command",
                label: "npm test",
                line: 4,
                parallel: false,
                repeated: false,
                hasSchema: false,
              },
              {
                kind: "agent",
                label: null,
                line: 5,
                parallel: true,
                repeated: true,
                hasSchema: false,
              },
            ],
          },
        ],
      },
    });
    const view = await mount({
      ...w.services,
      approvals: {
        read: async () => remembered,
        remember: async (_, approved) => {
          remembers.push(approved);
        },
      },
    });
    try {
      await view.click("Run live");
      expect(view.element.querySelectorAll("paui-approval-card")).toHaveLength(
        1,
      );
      const shown = request(view);
      expect(shown?.details[0]).toEqual({
        label: "Agents",
        value: "2 or more agent steps",
      });
      expect(note(view)).toContain(
        "Runs this workflow's script on this Mac. Each agent runs as an Orca worker with your access",
      );
      expect(
        note(view).includes("The script changed since you last approved it."),
      ).toBe(changed);
      await settle(30);
      expect(focused()).toBe("Cancel");
      await press(confirmation(view), "deny");
      expect(focused()).toBe("Run live");
      await view.click("Run live");
      await press(confirmation(view), "approve");
      expect(w.sent("start").at(-1)).toMatchObject({ mode: "live", revision });
      expect(remembers).toEqual([]);
    } finally {
      await view.close();
    }
  });

test("the step list marks providers only in a run whose agents ran on more than one", async () => {
  const icons = async (run: WorkflowRun) => {
    const view = await mount(worker(run, () => run).services);
    try {
      await view.openFirstRun();
      await view.tab("Progress");
      return items(view).map(({ id, icon }) => [id, icon]);
    } finally {
      await view.close();
    }
  };
  const mixed = [
    step({ id: "codex", agent: "codex" }),
    step({ id: "claude", agent: "claude" }),
    step({ id: "other", agent: "deepseek" }),
  ];
  expect(await icons(workflowRun({ state: "passed" }, mixed))).toEqual([
    ["codex", openaiIcon],
    ["claude", claudeIcon],
    ["other", undefined],
  ]);
  const single = [
    step({ id: "a", agent: "claude" }),
    step({ id: "b", agent: "claude", model: "claude-opus-5" }),
  ];
  expect(await icons(workflowRun({ state: "passed" }, single))).toEqual([
    ["a", undefined],
    ["b", undefined],
  ]);
  expect(
    await icons(workflowRun({ mode: "replay", state: "passed" }, mixed)),
  ).toEqual(mixed.map(({ id }) => [id, undefined]));
});

const home = "/Users/me/Library/Application Support/OrcaWorkflow/data";
const runFolder = (id: string) =>
  `${home}/research-pilot/workflow-runs/k1/${id}`;
const resultFile = {
  filename: "brief.md",
  format: "markdown",
  size: 7,
  content: "# Brief",
} as const;

/** A finished run kept at its real-looking run folder, with one result file. */
function keptRun(overrides: Partial<WorkflowRun> = {}) {
  const id = crypto.randomUUID();
  const plain = workflowRun({ id, state: "passed", ...overrides });
  return {
    ...plain,
    record: { ...plain.record, directory: runFolder(id) },
    files: overrides.files ?? [resultFile],
  };
}

const places = (view: { element: HTMLElement }) =>
  view.element
    .querySelector('[aria-label="Where this run is kept"]')
    ?.textContent?.replace(/\s+/g, " ") ?? "";

for (const [name, overrides, agents] of [
  [
    "a live run whose workspace is kept",
    { workspace: { path: "/w/wf-brief-1a2b3c4d", state: "kept" } },
    "Agent files · wf-brief-1a2b3c4dClean up",
  ],
  [
    "a live run whose workspace was removed",
    { workspace: { path: "/w/wf-brief-1a2b3c4d", state: "removed" } },
    "Agent files · wf-brief-1a2b3c4d · Workspace removed",
  ],
  [
    "a live run whose workspace is gone",
    { workspace: { path: "/w/wf-brief-1a2b3c4d", state: "gone" } },
    "Agent files · wf-brief-1a2b3c4d · Removed outside the panel. What it held is unknown.",
  ],
  ["a test run", { mode: "replay", caseName: "delivery" }, undefined],
] as const)
  test(`the Result tab says where ${name} is kept`, async () => {
    const run = keptRun(overrides as Partial<WorkflowRun>);
    const view = await mount({
      ...worker(run, () => run).services,
      copyText: () => true,
    });
    try {
      await view.openFirstRun();
      await view.tab("Result");
      const text = places(view);
      expect(text).toStartWith(
        `Record · ~/Library/…/${run.id.slice(0, 8)}Copy path`,
      );
      expect(text).toContain(
        "Results · Kept with the recordPut into workspacebrief.md",
      );
      if (agents) expect(text).toEndWith(agents);
      else expect(text).not.toContain("Agent files");
      expect(
        view.element
          .querySelector('[aria-label="Where this run is kept"] [title]')
          ?.getAttribute("title"),
      ).toBe(run.record.directory);
    } finally {
      await view.close();
    }
  });

test("Copy path copies the whole run folder and says so; a refused copy shows the path to select", async () => {
  const run = keptRun();
  const copied: string[] = [];
  let allowed = true;
  const view = await mount({
    ...worker(run, () => run).services,
    copyText: (text) => {
      copied.push(text);
      return allowed;
    },
  });
  try {
    await view.openFirstRun();
    await view.tab("Result");
    view.button("Copy path").focus();
    await view.click("Copy path");
    expect(copied).toEqual([run.record.directory]);
    expect(
      view.element.querySelector(
        '[aria-label="Where this run is kept"] [role="status"]',
      )?.textContent,
    ).toBe("Copied");
    expect(document.activeElement).toBe(view.button("Copy path"));
    allowed = false;
    await view.click("Copy path");
    expect(view.element.querySelector('[role="alert"]')?.textContent).toBe(
      `Could not copy. ${run.record.directory}`,
    );
  } finally {
    await view.close();
  }
});

test("Put into workspace says where the results went and what happened to each file, and keeps saying it", async () => {
  const run = keptRun({
    files: [
      resultFile,
      { filename: "data.json", format: "json", size: 2, content: "{}" },
      {
        filename: "huge.md",
        format: "markdown",
        size: 3 * 1024 * 1024,
        omitted: "too-large",
      },
    ],
  });
  const services = fakeWorker(async (request): Promise<WorkflowRunReply> => {
    if (request.kind === "describe") return definition({ recent: [run] });
    if (request.kind === "export")
      return {
        kind: "exported",
        folder: ".odw/results/harness-shorts-1a2b3c4d",
        files: [
          { filename: "brief.md", outcome: "written", size: 7 },
          { filename: "data.json", outcome: "present" },
          {
            filename: "huge.md",
            outcome: "refused",
            reason: "The file changed since the run recorded it.",
          },
        ],
      };
    return { kind: "run", run };
  });
  const view = await mount(services);
  const outcome = () =>
    Array.from(
      view.element.querySelectorAll('[aria-label="Put into workspace"] li'),
      (li) => li.textContent,
    );
  try {
    await view.openFirstRun();
    await view.tab("Result");
    view.button("Put into workspace").focus();
    await view.click("Put into workspace");
    expect(services.requests.filter((r) => r.kind === "export")).toEqual([
      { kind: "export", workflowId: entry.id, runId: run.id },
    ]);
    expect(view.text()).toContain(
      "In this workspace · .odw/results/harness-shorts-1a2b3c4d",
    );
    const said = [
      "brief.md · Written",
      "data.json · Already there, left as it was",
      "huge.md · Not written: The file changed since the run recorded it.",
    ];
    expect(outcome()).toEqual(said);
    expect(document.activeElement).toBe(view.button("Put into workspace"));
    // Leaving for a file and coming back draws the run screen anew; the outcome stays.
    await act(async () =>
      view.element
        .querySelector<HTMLButtonElement>('[aria-label="Result files"] button')
        ?.click(),
    );
    expect(outcome()).toEqual([]);
    await view.click(`← ${runTitle(run)}`);
    await view.tab("Result");
    expect(outcome()).toEqual(said);
  } finally {
    await view.close();
  }
});

test("a refused Put into workspace shows the refusal's message", async () => {
  const run = keptRun();
  const services = fakeWorker(async (request): Promise<WorkflowRunReply> => {
    if (request.kind === "describe") return definition({ recent: [run] });
    if (request.kind === "export")
      return { kind: "unavailable", message: "This run has not ended." };
    return { kind: "run", run };
  });
  const view = await mount(services);
  try {
    await view.openFirstRun();
    await view.tab("Result");
    await view.click("Put into workspace");
    expect(view.element.querySelector('[role="alert"]')?.textContent).toBe(
      "This run has not ended.",
    );
    expect(
      view.element.querySelector('[aria-label="Put into workspace"]'),
    ).toBeNull();
  } finally {
    await view.close();
  }
});

test("a workflow whose file is gone shows only its runs, and its run says why it cannot resume", async () => {
  const reason = "This workflow's file is no longer in the workspace.";
  const run = keptRun({
    state: "running",
    engine: "interrupted",
    resume: { possible: false, reason },
  });
  const w = worker(run, () => run);
  const summary = {
    id: run.id,
    mode: run.mode,
    createdAt: run.createdAt,
    state: run.state,
    engine: run.engine,
  };
  const view = await mount(w.services, [summary]);
  try {
    expect(w.sent("describe")).toHaveLength(0);
    expect(view.element.querySelector("paui-compact-tabs")).toBeNull();
    expect(view.text()).toContain(
      "This workflow's file is no longer in this workspace, so it cannot be run. Its past runs are kept.",
    );
    expect(document.activeElement).toBe(view.element.querySelector("h1"));
    await act(async () =>
      view.element
        .querySelector<HTMLButtonElement>('[aria-label="Runs"] button')
        ?.click(),
    );
    expect(w.sent("inspect")).toEqual([
      { kind: "inspect", workflowId: entry.id, runId: run.id },
    ]);
    expect(view.text()).toContain(reason);
    expect(view.find("Run remaining steps")).toBeUndefined();
    // It stopped before it ended, so there is nothing to put into the workspace.
    await view.tab("Result");
    expect(view.find("Put into workspace")).toBeUndefined();
  } finally {
    await view.close();
  }
});

test("a replay that produced the wrong file reports a failed test in history and detail", async () => {
  const run = workflowRun({
    mode: "replay",
    state: "passed",
    test: { passed: false, message: "expected report.md to contain Ada" },
  });
  const view = await mount(worker(run, () => run).services);
  try {
    await view.tab("History");
    expect(
      view.element.querySelector('[aria-label="Runs"]')?.textContent,
    ).toContain("Failed");
    await view.openFirstRun();
    expect(
      view.element.querySelector('[role="status"] strong')?.textContent,
    ).toBe("Failed");
    expect(view.text()).toContain("expected report.md to contain Ada");
  } finally {
    await view.close();
  }
});
