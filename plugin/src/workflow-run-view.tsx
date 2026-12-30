import {
  ChevronRight,
  CircleCheck,
  CircleDashed,
  CircleHelp,
  CircleMinus,
  CirclePause,
  CircleX,
  LoaderCircle,
  TriangleAlert,
} from "lucide-react";
import { createElement, type ReactNode, useRef, useState } from "react";
import "../vendor/plain-agent-ui/paui-approval-card.js";
import "../vendor/plain-agent-ui/paui-row.js";
import "../vendor/plain-agent-ui/paui-step-list.js";
import "../vendor/plain-agent-ui/paui-tool-call-card.js";
import "../vendor/plain-agent-ui/paui-tool-call-group.js";
import "../vendor/plain-agent-ui/paui-trace-waterfall.js";
import type {
  PreviewedRunFile,
  WorkflowDefinition,
  WorkflowRun,
  WorkflowRunSummary,
} from "../../src/contracts/workflow-run";
import type { StepRecord, WorkspaceChanges } from "../../src/workflow/record";
import { Button } from "../vendor/shadcn/button";
import {
  Empty,
  elapsedText,
  formatRunTime,
  PlainAgentElement,
  Tabs,
  Tip,
  totalUsage,
  usageText,
} from "./panel-parts";
import { providerIcon } from "./provider-icons";
import { resumeAnywayApproval } from "./run-approval";
import { exportedLines, recordPlace } from "./run-places";
import type { Exported } from "./workflow-run";

// What a person is shown: the record's states, plus a run whose engine died (`interrupted`) and
// a step that engine was following (`unfollowed`), whose agent may well still be working.
type Status =
  | WorkflowRun["state"]
  | StepRecord["state"]
  | "interrupted"
  | "unfollowed";

// Success says nothing beside its icon; every other state names itself.
const marks = {
  running: { Icon: LoaderCircle, tone: "info", label: "Running" },
  passed: { Icon: CircleCheck, tone: "success", label: "Passed" },
  done: { Icon: CircleCheck, tone: "success", label: "Done" },
  failed: { Icon: CircleX, tone: "danger", label: "Failed" },
  stopped: { Icon: CircleMinus, tone: "neutral", label: "Stopped" },
  unknown: { Icon: CircleHelp, tone: "warning", label: "Unconfirmed" },
  interrupted: { Icon: CirclePause, tone: "warning", label: "Stopped midway" },
  unfollowed: { Icon: CircleDashed, tone: "neutral", label: "Not followed" },
} satisfies Record<
  Status,
  { Icon: typeof CircleCheck; tone: string; label: string }
>;

const unconfirmedText = "Could not confirm how it ended.";

export function Mark({ state }: { state: Status }) {
  const { Icon, tone, label } = marks[state];
  return (
    <Tip label={label}>
      <Icon
        role="img"
        aria-label={label}
        data-tone={tone}
        className={state === "running" ? "panel-spin" : undefined}
      />
    </Tip>
  );
}

export const runStatus = (run: WorkflowRunSummary): Status =>
  run.engine === "interrupted"
    ? "interrupted"
    : run.test
      ? run.test.passed
        ? "passed"
        : "failed"
      : run.state;

// A step left `running` by an engine that is gone: nothing records how it ends any more.
const stepStatus = (run: WorkflowRunSummary, step: StepRecord): Status =>
  step.state === "running" && run.engine !== "running"
    ? "unfollowed"
    : step.state;

export const runWord = (run: WorkflowRunSummary) => marks[runStatus(run)].label;

export const modeWord = { live: "Live", replay: "Test" };
/** The first block of a run's id: enough to tell two runs of the same time apart. */
export const shortId = (id: string) => id.slice(0, 8);
/** "Live run", "Test run · <case>": the mode always, the case when the run names one. */
export const runTitle = (run: WorkflowRunSummary) =>
  [`${modeWord[run.mode]} run`, run.caseName].filter(Boolean).join(" · ");

// The names Affika's timeline gives the same outcomes.
const spanStates = {
  running: "running",
  passed: "done",
  done: "done",
  failed: "failed",
  stopped: "cancelled",
  unknown: "unknown",
  interrupted: "paused",
  unfollowed: "unknown",
} satisfies Record<Status, string>;

export const steps = (run: WorkflowRun) =>
  run.record.phases.flatMap((phase) => phase.steps);

/** When the engine last wrote anything a person can see. */
const lastProgress = (run: WorkflowRun) =>
  Math.max(
    run.record.createdAt,
    ...steps(run).map((step) => step.endedAt ?? step.startedAt),
  );

const plural = (count: number, one: string, many = `${one}s`) =>
  `${count} ${count === 1 ? one : many}`;

function webText(web: StepRecord["web"]) {
  if (!web) return undefined;
  return (
    [
      web.searches.length && plural(web.searches.length, "search", "searches"),
      web.opened.length && plural(web.opened.length, "page"),
    ]
      .filter(Boolean)
      .join(" · ") || undefined
  );
}

const tookText = (step: StepRecord) =>
  step.endedAt === undefined
    ? undefined
    : elapsedText(step.endedAt - step.startedAt);

/** The agent and model every agent step that names one shares, said once in the run's meta line. */
function sharedLaunch(run: WorkflowRun) {
  const agents = steps(run).filter((step) => step.kind === "agent");
  const only = (values: (string | undefined)[]) => {
    const named = new Set(values.filter(Boolean));
    return named.size === 1 ? [...named][0] : undefined;
  };
  return {
    agent: only(agents.map((step) => step.agent)),
    model: only(agents.map((step) => step.model)),
  };
}

/**
 * Each agent step's provider mark, only in a live run whose agent steps ran on more than one
 * provider: the same mark on every row says nothing. A step with no observed provider has none.
 */
function providerMarks(run: WorkflowRun) {
  const marks = new Map<string, string>();
  if (run.mode !== "live") return marks;
  for (const step of steps(run)) {
    const icon =
      step.kind === "agent" ? providerIcon(step.agent, step.model) : undefined;
    if (icon) marks.set(step.id, icon);
  }
  return new Set(marks.values()).size > 1 ? marks : new Map<string, string>();
}

/**
 * What a step row says beside its title: only what the engine observed, and only what differs
 * from the run. A test run's agent is the recorded replies, so its rows name no agent or model.
 */
function stepFacts(
  run: WorkflowRun,
  step: StepRecord,
  shared: ReturnType<typeof sharedLaunch>,
) {
  const live = run.mode === "live";
  return (
    [
      live && step.agent !== shared.agent && step.agent,
      live && step.model !== shared.model && step.model,
      step.usage && usageText(step.usage),
      webText(step.web),
    ]
      .filter(Boolean)
      .join(" · ") || undefined
  );
}

const unfollowedText = (run: WorkflowRun) =>
  [
    "The engine that was following this step stopped.",
    // A test run answers from recorded replies; it has no Orca agent.
    run.mode === "live" && "Its agent may still be running in Orca.",
    run.resume.possible && "Running the remaining steps follows it again.",
  ]
    .filter(Boolean)
    .join(" ");

/** A phase's steps in record order, cut where the kind changes: agents and commands draw apart. */
function byKind(phaseSteps: StepRecord[]) {
  const runs: { kind: StepRecord["kind"]; steps: StepRecord[] }[] = [];
  for (const step of phaseSteps) {
    const last = runs.at(-1);
    if (last?.kind === step.kind) last.steps.push(step);
    else runs.push({ kind: step.kind, steps: [step] });
  }
  return runs;
}

/** The timeline's phases a person unfolded; the run screen keeps them while it shows the run. */
export type OpenedPhases = {
  ids: readonly string[];
  toggle: (id: string, expanded: boolean) => void;
};

/** Phases and their steps on one time axis, so parallel work and slow steps show at a glance. */
function RunTimeline({
  run,
  opened,
}: {
  run: WorkflowRun;
  opened: OpenedPhases;
}) {
  const phases = run.record.phases.filter((phase) => phase.steps.length > 0);
  const origin = Math.min(...steps(run).map((step) => step.startedAt));
  const span = (step: StepRecord) => ({
    id: step.id,
    name: step.title,
    kind: step.kind === "command" ? "tool" : "llm",
    status: spanStates[stepStatus(run, step)],
    start: step.startedAt - origin,
    end: step.endedAt === undefined ? undefined : step.endedAt - origin,
    // A test run answers from recorded replies: no provider was called, so no mark.
    icon:
      run.mode === "live" && step.kind === "agent"
        ? providerIcon(step.agent, step.model)
        : undefined,
  });
  const children = phases.map((phase, index) => {
    const spans = phase.steps.map(span);
    const worst = (
      ["running", "unfollowed", "failed", "unknown", "stopped"] as const
    ).find((status) =>
      phase.steps.some((step) => stepStatus(run, step) === status),
    );
    return {
      id: `phase-${index}`,
      name: phase.title,
      kind: "agent",
      status: spanStates[worst ?? "done"],
      start: Math.min(...spans.map(({ start }) => start)),
      end: spans.every(({ end }) => end !== undefined)
        ? Math.max(...spans.map(({ end }) => end ?? 0))
        : undefined,
      children: spans,
    };
  });
  const running = run.engine === "running";
  const last = Math.max(...children.map(({ start, end }) => end ?? start));
  // Folding is ours to keep: a phase arrives folded, and what the reader opens stays open while
  // later phases arrive and while they look at another tab or a step.
  const collapsedIds = children
    .map(({ id }) => id)
    .filter((id) => !opened.ids.includes(id));
  return (
    <PlainAgentElement
      name="paui-trace-waterfall"
      // Not `bar="inline"`: at 290px it wraps names to five lines and leaves the axis one tick.
      attributes={{ view: "chart", metrics: "provided" }}
      onEvent={{
        type: "span-toggle",
        handle(event) {
          if (!(event instanceof CustomEvent)) return;
          const { id, expanded } = event.detail ?? {};
          if (typeof id === "string") opened.toggle(id, Boolean(expanded));
        },
      }}
      value={{
        title: "Timeline",
        locale: "en",
        startedAt: origin,
        // No range or tick: the component scales its axis to the record, milliseconds included.
        now: running ? undefined : last,
        costBreakdown: false,
        collapsedIds,
        root: {
          id: run.id,
          name: runTitle(run),
          kind: "agent",
          status: spanStates[runStatus(run)],
          start: 0,
          end: running ? undefined : last,
          children,
        },
      }}
    />
  );
}

// The Affika step list's states for ours; its default English words are the panel's.
const stepListStates = {
  running: "running",
  passed: "done",
  done: "done",
  failed: "failed",
  stopped: "stopped",
  unknown: "unconfirmed",
  interrupted: "paused",
  unfollowed: "unfollowed",
} satisfies Record<Status, string>;

/** A phase's agent steps as the Affika step list; each row opens the step's own screen. */
function StepList({
  run,
  steps: shown,
  shared,
  onOpenStep,
}: {
  run: WorkflowRun;
  steps: StepRecord[];
  shared: ReturnType<typeof sharedLaunch>;
  onOpenStep: (id: string) => void;
}) {
  // Steps one `parallel` call started together share a group; the list marks each such run once.
  const sizes = new Map<string, number>();
  for (const { group } of shown)
    if (group !== undefined) sizes.set(group, (sizes.get(group) ?? 0) + 1);
  // The group string is also the marker's text, so it says how many ran together.
  // Known limit: two adjacent groups of the same size read as one. A marker label separate from the
  // group string, set where the groups are made, would lift it.
  const groupText = (group: string | undefined) => {
    const size = group === undefined ? 0 : (sizes.get(group) ?? 0);
    return size > 1 ? plural(size, "step") : undefined;
  };
  const marks = providerMarks(run);
  return (
    <PlainAgentElement
      name="paui-step-list"
      // Success says nothing beside its title; the list still tells assistive tech.
      attributes={{ lang: "en", "quiet-success": "" }}
      onEvent={{
        type: "paui-step-open",
        handle(event) {
          if (!(event instanceof CustomEvent)) return;
          if (typeof event.detail?.id === "string") onOpenStep(event.detail.id);
        },
      }}
      value={shown.map((step) => ({
        id: step.id,
        label: step.title,
        state: stepListStates[stepStatus(run, step)],
        // The row's description already names a differing agent or model, so the mark needs no
        // label of its own.
        icon: marks.get(step.id),
        description: stepFacts(run, step, shared),
        duration: tookText(step),
        action: "open",
        group: groupText(step.group),
      }))}
    />
  );
}

// The Affika tool-call card's states for ours. A command no engine follows any more has no end
// anyone saw, so it reads as unconfirmed.
const commandStates = {
  running: "running",
  passed: "success",
  done: "success",
  failed: "error",
  stopped: "stopped",
  unknown: "unconfirmed",
  interrupted: "unconfirmed",
  unfollowed: "unconfirmed",
} satisfies Record<Status, string>;

/** A phase's commands as one Affika tool-call group; a failed card opens on its failure text. */
function CommandGroup({
  run,
  steps: shown,
}: {
  run: WorkflowRun;
  steps: StepRecord[];
}) {
  return createElement(
    "paui-tool-call-group",
    { theme: "host", locale: "en", label: "Commands" },
    shown.map((step) =>
      createElement(
        "paui-tool-call-card",
        {
          key: step.id,
          theme: "host",
          locale: "en",
          tool: "exec",
          status: commandStates[stepStatus(run, step)],
          duration:
            step.endedAt === undefined
              ? undefined
              : step.endedAt - step.startedAt,
          error: step.failure,
        },
        step.title,
      ),
    ),
  );
}

/** Settings the runner could not apply, each sentence once with how many steps it hit. */
function NotApplied({ run }: { run: WorkflowRun }) {
  const counts = new Map<string, number>();
  for (const step of steps(run))
    for (const sentence of new Set(step.notApplied))
      counts.set(sentence, (counts.get(sentence) ?? 0) + 1);
  if (counts.size === 0) return null;
  return (
    <p className="muted">
      Not applied ·{" "}
      {[...counts]
        .map(([sentence, count]) =>
          count > 1 ? `${sentence} (${plural(count, "step")})` : sentence,
        )
        .join(" · ")}
    </p>
  );
}

export type RunTab = "progress" | "timeline" | "result";

const byteSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.ceil(bytes / 1024)} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

/** Where a run opens: what is happening while it runs, what came out once it has finished. */
export function runTab(run: WorkflowRun): RunTab {
  return run.engine !== "running" && run.files.length > 0
    ? "result"
    : "progress";
}

export function RunView({
  run,
  tab,
  onTab,
  onOpenFile,
  onOpenStep,
  openedPhases,
  action,
  notice,
  workspace,
  copyText,
  exportResults,
}: {
  run: WorkflowRun;
  tab: RunTab;
  onTab: (tab: RunTab) => void;
  openedPhases: OpenedPhases;
  onOpenFile: (file: PreviewedRunFile) => void;
  onOpenStep: (id: string) => void;
  /** The one thing a person can do to the run now: stop it, or resume it. */
  action?: ReactNode;
  /** What the last action reported, under the tabs so it never moves them. */
  notice?: ReactNode;
  /** The workspace the run left, kept with what the run produced. */
  workspace?: ReactNode;
  /** Absent where nothing can copy; then the record's path is shown whole. */
  copyText?: CopyText;
  /**
   * Putting the result files into the workspace, which never replaces a file already there, and
   * what the last press did. Absent where it cannot be done.
   */
  exportResults?: {
    exported: Exported | undefined;
    onExport: () => void;
  };
}) {
  const phases = run.record.phases.filter((phase) => phase.steps.length > 0);
  const all = steps(run);
  const running = run.engine === "running";
  const count = (status: Status) =>
    all.filter((step) => stepStatus(run, step) === status).length;
  const counts = [
    all.length === 0
      ? running && "Waiting for the first step"
      : running
        ? `${count("done")} done · ${count("running")} running`
        : plural(all.length, "step"),
    count("failed") && `${count("failed")} failed`,
    count("unknown") && `${count("unknown")} unconfirmed`,
  ]
    .filter(Boolean)
    .join(" · ");
  const usage = totalUsage(all.map((step) => step.usage));
  const status = runStatus(run);
  const shared = sharedLaunch(run);
  return (
    <>
      <div className="panel-section">
        <p className="panel-summary" role="status">
          <Mark state={status} />
          <strong>{runWord(run)}</strong>
          <span>{counts}</span>
        </p>
        <p className="muted panel-summary-meta">
          {[
            formatRunTime(run.createdAt),
            shortId(run.id),
            run.mode === "live" ? "Live" : "Test: recorded replies, no model",
            run.mode === "live" && shared.agent,
            run.mode === "live" && shared.model,
            usage && usageText(usage),
          ]
            .filter(Boolean)
            .join(" · ")}
        </p>
        {status === "unknown" && <p>{unconfirmedText}</p>}
        {run.test?.message && <p role="alert">{run.test.message}</p>}
        {run.record.failure &&
          (run.test?.passed ? (
            <p>Failed as expected. {run.record.failure}</p>
          ) : (
            <p role="alert">{run.record.failure}</p>
          ))}
        {action}
      </div>
      <Tabs
        label="Run views"
        selected={tab}
        onSelect={onTab}
        tabs={[
          { id: "progress", label: "Progress" },
          { id: "timeline", label: "Timeline" },
          { id: "result", label: "Result" },
        ]}
      />
      {notice}
      {tab === "result" && run.files.length === 0 && (
        <Empty
          state={running ? "collecting" : undefined}
          title={running ? "No result yet" : "No result files"}
        />
      )}
      {tab === "result" && (
        <section className="panel-section" aria-label="Where this run is kept">
          <RecordRow directory={run.record.directory} copyText={copyText} />
          {run.files.length > 0 && (
            <>
              <div className="panel-summary">
                <span className="muted">Results · Kept with the record</span>
                {/* The service puts only an ended run's results there. */}
                {run.engine === "ended" && exportResults && (
                  <button
                    type="button"
                    className="panel-link"
                    // Not disabled while busy: that would drop the focus. A second press sends nothing.
                    onClick={exportResults.onExport}
                  >
                    Put into workspace
                  </button>
                )}
              </div>
              <section className="panel-list" aria-label="Result files">
                {run.files.map((file) =>
                  "omitted" in file ? (
                    <div key={file.filename} className="panel-row">
                      <span>
                        <strong>{file.filename}</strong>
                        <span className="muted">
                          {" "}
                          {byteSize(file.size)} ·{" "}
                          {run.engine !== "ended" || !exportResults
                            ? "Too large to preview or save here"
                            : "Too large to preview. Put into workspace to get it."}
                        </span>
                      </span>
                    </div>
                  ) : (
                    <button
                      key={file.filename}
                      type="button"
                      className="panel-row"
                      onClick={() => onOpenFile(file)}
                    >
                      <span>
                        <strong>{file.filename}</strong>
                      </span>
                      <ChevronRight aria-hidden="true" />
                    </button>
                  ),
                )}
              </section>
              {exportResults?.exported && (
                <ExportedList exported={exportResults.exported} />
              )}
            </>
          )}
          {workspace}
        </section>
      )}
      {tab === "result" && (
        <WorkspaceChangesLine changes={run.record.workspaceChanges} />
      )}
      {/* The whole id, as text a person can select and copy. */}
      {tab === "result" && <p className="muted">Run ID {run.id}</p>}
      {tab !== "result" && phases.length === 0 && (
        <Empty
          state={running ? "collecting" : undefined}
          title={
            running ? "Waiting for the first step" : "No steps were recorded"
          }
        />
      )}
      {tab === "timeline" && phases.length > 0 && (
        <section aria-label="Timeline">
          <p className="muted">Select a phase to open its steps.</p>
          <RunTimeline run={run} opened={openedPhases} />
        </section>
      )}
      {tab === "progress" && phases.length > 0 && (
        <section aria-label="Progress">
          <NotApplied run={run} />
          {phases.map((phase, index) => (
            <div key={`${index}-${phase.title}`}>
              <h3 className="panel-phase">{phase.title}</h3>
              {byKind(phase.steps).map((part) =>
                part.kind === "command" ? (
                  <CommandGroup
                    key={part.steps[0]?.id}
                    run={run}
                    steps={part.steps}
                  />
                ) : (
                  <StepList
                    key={part.steps[0]?.id}
                    run={run}
                    steps={part.steps}
                    shared={shared}
                    onOpenStep={onOpenStep}
                  />
                ),
              )}
            </div>
          ))}
        </section>
      )}
    </>
  );
}

/** Opens a page in the person's browser through Orca's shell; false when it could not. */
export type OpenLink = (url: string) => Promise<boolean>;

/**
 * A step's searches and opened pages as Affika tool-call cards. An opened page carries its link
 * when the screen can open one; the card asks, and the host opens it.
 */
function WebCalls({
  web,
  openLink,
}: {
  web: NonNullable<StepRecord["web"]>;
  openLink?: OpenLink;
}) {
  const [failed, setFailed] = useState(false);
  const calls = [
    ...web.searches.map((text) => ({
      tool: "Web search",
      text,
      href: undefined,
    })),
    ...web.opened.map((text) => ({
      tool: "Open page",
      text,
      href: openLink ? text : undefined,
    })),
  ];
  if (calls.length === 0) return null;
  return (
    <section
      className="panel-section"
      aria-label="Web calls"
      ref={(section) => {
        if (!section || !openLink) return;
        const open = (event: Event) => {
          const href =
            event instanceof CustomEvent ? event.detail?.href : undefined;
          if (typeof href === "string")
            void openLink(href).then((opened) => setFailed(!opened));
        };
        section.addEventListener("paui-open-link", open);
        return () => section.removeEventListener("paui-open-link", open);
      }}
    >
      <div className="panel-label">
        <h2>Web calls</h2>
      </div>
      {failed && <p role="alert">Could not open the page.</p>}
      <div className="panel-stack">
        {calls.map(({ tool, text, href }, index) =>
          createElement(
            "paui-tool-call-card",
            {
              key: `${index}-${text}`,
              theme: "host",
              locale: "en",
              tool,
              status: "success",
              href,
            },
            text,
          ),
        )}
      </div>
    </section>
  );
}

/** One step on its own screen: what the engine recorded about it that the run does not say. */
export function StepView({
  run,
  step,
  openLink,
}: {
  run: WorkflowRun;
  step: StepRecord;
  openLink?: OpenLink;
}) {
  const status = stepStatus(run, step);
  const live = run.mode === "live";
  const shared = sharedLaunch(run);
  const facts = [
    ["Kind", step.kind === "agent" ? "Agent" : "Command"],
    // The run's meta line already names the agent and model its steps share.
    ["Agent", live && step.agent !== shared.agent && step.agent],
    ["Model", live && step.model !== shared.model && step.model],
    ["Effort", step.effort],
    ["Started", formatRunTime(step.startedAt)],
    ["Took", tookText(step)],
    ["Tokens", step.usage && usageText(step.usage)],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]));
  return (
    <>
      <p className="panel-summary" role="status">
        <Mark state={status} />
        <strong>{marks[status].label}</strong>
      </p>
      {status === "unknown" && <p>{unconfirmedText}</p>}
      {status === "unfollowed" && <p>{unfollowedText(run)}</p>}
      {step.failure && <p role="alert">{step.failure}</p>}
      <ul className="panel-fields" aria-label="Step facts">
        {facts.map(([name, value]) => (
          <li key={name}>
            <span>{name}</span>
            <small>{value}</small>
          </li>
        ))}
      </ul>
      {step.notApplied && step.notApplied.length > 0 && (
        <section className="panel-section" aria-label="Not applied">
          <div className="panel-label">
            <h2>Not applied</h2>
          </div>
          <p className="muted">
            Parts of the script's request the runner could not apply.
          </p>
          <ul className="panel-steps">
            {step.notApplied.map((sentence, index) => (
              <li key={`${index}-${sentence}`}>
                <span>{sentence}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
      {step.web && <WebCalls web={step.web} openLink={openLink} />}
    </>
  );
}

/**
 * A label as the script writes it, its `${…}` parts drawn as placeholders that name the
 * expression filled in at run time.
 */
function OutlineLabel({ label }: { label: string }) {
  // Known limit: a `}` inside an expression ends the placeholder early; the text stays readable.
  // Parsing the template as code would lift it.
  const parts = label.split(/\$\{([^}]*)\}/);
  return parts.map((part, index) =>
    index % 2 === 0 ? (
      part
    ) : (
      <span
        key={index}
        className="workflow-placeholder"
        title="Filled in at run time"
      >
        {part}
      </span>
    ),
  );
}

/** The workflow as the checker read it, before any run: phases, call sites, and what it found. */
export function FlowView({ definition }: { definition: WorkflowDefinition }) {
  const findings = [...definition.findings].sort((a, b) =>
    a.severity === b.severity
      ? a.line - b.line
      : a.severity === "error"
        ? -1
        : 1,
  );
  const { phases } = definition.outline;
  return (
    <section aria-label="Flow">
      {findings.length > 0 && (
        <section className="panel-section" aria-label="Findings">
          <ul className="workflow-steps">
            {findings.map((finding) => {
              const error = finding.severity === "error";
              const Icon = error ? CircleX : TriangleAlert;
              return (
                <li key={`${finding.line}:${finding.column}:${finding.rule}`}>
                  {createElement(
                    "paui-row",
                    { "icon-label": error ? "Error" : "Warning" },
                    finding.message,
                    <Icon
                      key="icon"
                      slot="icon"
                      data-tone={error ? "danger" : "warning"}
                    />,
                    <span key="fix" slot="description">
                      {finding.fix}
                    </span>,
                    <span key="line" slot="meta">
                      line {finding.line}
                    </span>,
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}
      {!definition.resumable && (
        <p className="muted">
          A run of this workflow cannot be continued if it stops midway, because
          it runs commands or fetches pages.
        </p>
      )}
      {phases.length === 0 && (
        <Empty title="No steps found">
          The checker found no phases in this workflow.
        </Empty>
      )}
      {phases.map((phase) => (
        <div key={phase.line} className="workflow-outline">
          <h3 className="panel-phase">{phase.title}</h3>
          {phase.steps.length === 0 && (
            <p className="muted">No agent or command calls</p>
          )}
          <ul className="workflow-steps">
            {phase.steps.map((step, index) => {
              const marks = [
                step.kind === "command" && "command",
                step.parallel && "parallel",
                step.repeated && "repeated",
              ]
                .filter(Boolean)
                .join(" · ");
              // Read-only rows: an outline has no state, so no step list that would claim one.
              return (
                <li key={`${index}-${step.line}`}>
                  {createElement(
                    "paui-row",
                    null,
                    step.label === null ? (
                      "(label set at run time)"
                    ) : (
                      <OutlineLabel key="label" label={step.label} />
                    ),
                    marks && (
                      <span key="meta" slot="meta">
                        {marks}
                      </span>
                    ),
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </section>
  );
}

const workspaceName = (path: string) =>
  path.split("/").filter(Boolean).at(-1) ?? path;

const shownPaths = 8;

/** A git status path as a person reads it: a rename `a -> b` is its new path. */
const statusPath = (path: string) => path.split(" -> ").at(-1) ?? path;

/** Paths under a quiet heading: the first eight, then how many more. */
function PathList({ label, paths }: { label: string; paths: string[] }) {
  const hidden = paths.length - shownPaths;
  return (
    <>
      <p className="muted">{label}</p>
      <ul className="panel-steps muted" aria-label={label}>
        {paths.slice(0, shownPaths).map((path) => (
          <li key={path}>
            <span>{statusPath(path)}</span>
          </li>
        ))}
        {hidden > 0 && (
          <li>
            <span>and {hidden} more</span>
          </li>
        )}
      </ul>
    </>
  );
}

/**
 * What the Result tab says about the workspace the run was started from, or nothing: a run that
 * changed nothing there, or recorded no comparison, has nothing to say.
 */
export function workspaceChangesNote(changes: WorkspaceChanges) {
  if (changes.state === "failed")
    return { text: `Could not compare this workspace: ${changes.reason}` };
  if (changes.state === "none" || changes.files.length === 0) return undefined;
  return {
    text: `${plural(changes.files.length, "file")} changed in this workspace during the run`,
    paths: changes.files.map((file) => file.path),
  };
}

function WorkspaceChangesLine({ changes }: { changes: WorkspaceChanges }) {
  const note = workspaceChangesNote(changes);
  if (!note) return null;
  return (
    <section aria-label="Changes in this workspace">
      {note.paths ? (
        <PathList label={note.text} paths={note.paths} />
      ) : (
        <p className="muted">{note.text}</p>
      )}
    </section>
  );
}

// One stable callback, so React calls it when the element mounts and not on every render. A
// slotted button shows only once its card has assigned it, so the focus waits for the next frame.
export const focusOnMount = (element: HTMLElement | null) => {
  if (element) requestAnimationFrame(() => element.focus());
};

/** The Orca workspace a live run left behind, and the one action it offers: removing it. */
export function WorkspaceRow({
  run,
  cleanedHere,
  onClean,
}: {
  run: WorkflowRun;
  cleanedHere: boolean;
  /** Resolves true once the workspace is gone. */
  onClean: (force: boolean) => Promise<boolean>;
}) {
  const [confirming, setConfirming] = useState(false);
  const [cleaning, setCleaning] = useState(false);
  // Where the focus goes once the confirmation that held it closes.
  const landing = useRef<"row" | "removed" | undefined>(undefined);
  const land = (to: "row" | "removed") => (element: HTMLElement | null) => {
    if (!element || landing.current !== to) return;
    landing.current = undefined;
    element.focus();
  };
  const { workspace } = run;
  if (!workspace) return null;
  const name = workspaceName(workspace.path);
  // Agents still work there while the run goes on, so it offers nothing to do yet.
  if (run.engine === "running")
    return (
      <section aria-label="Workspace">
        <p className="panel-summary">
          <span className="muted" title={workspace.path}>
            Agent files · {name}
          </span>
        </p>
      </section>
    );
  if (workspace.state === "removed")
    return (
      <section aria-label="Workspace">
        <p className="muted" tabIndex={-1} ref={land("removed")}>
          Agent files · {name} · Workspace removed
        </p>
        {cleanedHere && workspace.discarded && (
          <PathList
            label="Deleted with it"
            // `git status --short` lines: `?? a.json` names `a.json`.
            paths={workspace.discarded.map((line) => line.slice(3))}
          />
        )}
        {cleanedHere && workspace.detail && (
          <p className="muted">{workspace.detail}</p>
        )}
      </section>
    );
  if (workspace.state === "gone")
    return (
      <section aria-label="Workspace">
        <p className="muted" title={workspace.path}>
          Agent files · {name} · Removed outside the panel. What it held is
          unknown.
        </p>
      </section>
    );
  // Cleaning rules out resuming, so a run that could still be continued needs `force`.
  const force = run.state === "unknown" || run.engine === "interrupted";
  return (
    <section aria-label="Workspace">
      {/* The confirmation names the workspace itself, so the row steps aside for it. */}
      {!confirming && (
        <p className="panel-summary">
          <span className="muted" title={workspace.path}>
            Agent files · {name}
          </span>
          <button
            type="button"
            className="panel-link"
            ref={land("row")}
            onClick={() => setConfirming(true)}
          >
            Clean up
          </button>
        </p>
      )}
      {confirming && (
        <PlainAgentElement
          name="paui-approval-card"
          attributes={{ variant: "inline" }}
          value={{
            id: `clean-${run.id}`,
            title: `Delete workspace ${name}`,
            description: [
              "Deletes the Orca workspace and its sessions, and the files agents wrote there.",
              force && "The remaining steps of this run cannot be run.",
              "This cannot be undone.",
            ]
              .filter(Boolean)
              .join(" "),
            risk: "high",
            locale: "en",
            busy: cleaning,
          }}
          onEvent={{
            type: "paui-approval-decision",
            handle(event) {
              if (!(event instanceof CustomEvent)) return;
              if (event.detail?.decision !== "approve") {
                landing.current = "row";
                setConfirming(false);
                return;
              }
              // The confirmation stays, busy, until the workspace is gone or the attempt failed.
              setCleaning(true);
              void onClean(force).then((removed) => {
                landing.current = removed ? "removed" : "row";
                setCleaning(false);
                setConfirming(false);
              });
            },
          }}
        >
          {/* Our buttons in Affika's slots: the card wires them, and the safe one takes the focus. */}
          <Button
            type="button"
            size="xs"
            variant="outline"
            slot="deny"
            ref={focusOnMount}
          >
            Cancel
          </Button>
          <Button type="button" size="xs" variant="destructive" slot="approve">
            Delete workspace
          </Button>
        </PlainAgentElement>
      )}
    </section>
  );
}

/** Puts text on the clipboard from within a press; false when the frame refused. */
export type CopyText = (text: string) => boolean;

/** Where the run's record is kept, outside the workspace, and the one action it offers. */
function RecordRow({
  directory,
  copyText,
}: {
  directory: string;
  copyText?: CopyText;
}) {
  const [copied, setCopied] = useState<boolean>();
  return (
    <>
      <p className="panel-summary">
        <span className="muted" title={directory}>
          Record · {recordPlace(directory)}
        </span>
        {copyText && (
          <button
            type="button"
            className="panel-link"
            onClick={() => setCopied(copyText(directory))}
          >
            Copy path
          </button>
        )}
        {copied && <span role="status">Copied</span>}
      </p>
      {(copied === false || !copyText) && (
        <p className="muted" role={copyText ? "alert" : undefined}>
          {copyText && "Could not copy. "}
          {directory}
        </p>
      )}
    </>
  );
}

/** What putting the results into the workspace did last, one line per file. */
function ExportedList({ exported }: { exported: Exported }) {
  return (
    <div role="status">
      <p className="muted">In this workspace · {exported.folder}</p>
      <ul className="panel-steps muted" aria-label="Put into workspace">
        {exportedLines(exported).map((line) => (
          <li key={line.filename}>
            <span>
              {line.filename} · {line.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** What can be done to a run right now, said only when there is something to do or to know. */
export function RunControls({
  run,
  busy,
  onStop,
  onResume,
}: {
  run: WorkflowRun;
  busy: boolean;
  onStop: () => void;
  /** `force` once the person confirmed going on without the run's removed workspace. */
  onResume: (force: boolean) => void;
}) {
  const [confirming, setConfirming] = useState(false);
  if (run.engine === "running")
    return run.stopRequested ? (
      <p className="muted">Stop requested</p>
    ) : (
      <Button
        type="button"
        size="xs"
        variant="outline"
        disabled={busy}
        onClick={onStop}
      >
        Stop run
      </Button>
    );
  if (run.engine !== "interrupted") return null;
  return (
    <>
      <div className="panel-summary">
        <span className="muted">
          Last progress {formatRunTime(lastProgress(run))}
          {!run.resume.possible &&
            ` · ${run.resume.reason ?? "Its remaining steps cannot be run."}`}
        </span>
        {run.resume.possible && (
          <Button
            type="button"
            size="xs"
            variant="outline"
            disabled={busy}
            onClick={() => onResume(false)}
          >
            Run remaining steps
          </Button>
        )}
        {run.resume.forcible && !confirming && (
          <Button
            type="button"
            size="xs"
            variant="outline"
            disabled={busy}
            onClick={() => setConfirming(true)}
          >
            Resume anyway
          </Button>
        )}
      </div>
      {run.resume.forcible && confirming && (
        <PlainAgentElement
          name="paui-approval-card"
          attributes={{ variant: "inline" }}
          value={resumeAnywayApproval(run)}
          onEvent={{
            type: "paui-approval-decision",
            handle(event) {
              if (!(event instanceof CustomEvent)) return;
              setConfirming(false);
              if (event.detail?.decision === "approve") onResume(true);
            },
          }}
        >
          <Button
            type="button"
            size="xs"
            variant="outline"
            slot="deny"
            ref={focusOnMount}
          >
            Cancel
          </Button>
          <Button type="button" size="xs" slot="approve">
            Resume anyway
          </Button>
        </PlainAgentElement>
      )}
      {/* Named by what happens, not "resume": whether models get called depends on the mode. */}
      {run.resume.possible && (
        <p className="muted">
          {run.mode === "live"
            ? "Finished steps are not run again. Steps that have not started start new agents and call models."
            : "Finished steps are not run again. Steps that have not started are answered from recorded replies; no model is called."}
        </p>
      )}
    </>
  );
}
