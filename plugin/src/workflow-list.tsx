import { ChevronRight, Play, RefreshCw } from "lucide-react";
import {
  createElement,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import "../vendor/plain-agent-ui/paui-approval-card.js";
import "../vendor/plain-agent-ui/paui-disclosure.js";
import type {
  WorkflowCatalog,
  WorkflowEntry,
  WorkflowInputField,
} from "../../src/contracts/workflow-catalog";
import type {
  PreviewedRunFile,
  WorkflowDefinition,
  WorkflowRun,
  WorkflowRunReply,
  WorkflowRunRequest,
  WorkflowRunSummary,
} from "../../src/contracts/workflow-run";
import { Button } from "../vendor/shadcn/button";
import { Textarea } from "../vendor/shadcn/textarea";
import {
  Empty,
  formatRunTime,
  Loading,
  PlainAgentElement,
  Tabs,
} from "./panel-parts";
import { queryCache, useQuery } from "./query";
import {
  type ApprovedRevisions,
  approval,
  type RunDoor,
  runDoor,
} from "./run-approval";
import {
  definitionKey,
  loadDefinition,
  loadRun,
  loadUnlisted,
  pollEvery,
  runKey,
  runSession,
  runSettled,
  unlistedKey,
} from "./workflow-run";
import type { CopyText, OpenLink } from "./workflow-run-view";
import {
  FlowView,
  focusOnMount,
  Mark,
  modeWord,
  RunControls,
  type RunTab,
  RunView,
  runStatus,
  runTab,
  runTitle,
  runWord,
  StepView,
  shortId,
  steps,
  WorkspaceRow,
} from "./workflow-run-view";

export interface WorkflowCatalogServices {
  listWorkflows(signal: AbortSignal): Promise<WorkflowCatalog>;
  onWorkspaceChange(listener: () => void): () => void;
  runWorkflow(
    input: WorkflowRunRequest,
    signal?: AbortSignal,
  ): Promise<WorkflowRunReply>;
  saveWorkflowFile(file: PreviewedRunFile): Promise<boolean>;
  /** Absent where nothing can be remembered; then every revision is new. */
  approvals?: ApprovedRevisions;
  /** Absent where nothing can copy. */
  copyText?: CopyText;
  openLink?: OpenLink;
}

/** A workflow this workspace ran whose file is gone: only its runs are left to look at. */
export type UnlistedWorkflow = Extract<
  WorkflowRunReply,
  { kind: "unlisted" }
>["workflows"][number];

const fileName = (id: string) => id.split("/").at(-1) ?? id;

/** The screen's entry for an unlisted workflow: its name and id, with nothing to run. */
export const unlistedEntry = (workflow: UnlistedWorkflow): WorkflowEntry => ({
  id: workflow.workflowId,
  name: workflow.name ?? fileName(workflow.workflowId),
  description: "",
  location: workflow.workflowId,
  input: "undeclared",
  fields: [],
});

function workspaceLocation(location: string) {
  return location.replace(/(^|\/)\.odw\/workflows\//, "$1");
}

const guideUrl =
  "https://github.com/domuk-k/orca-workflow/blob/main/docs/WRITING-WORKFLOWS.md";
const authorPrompt = [
  "Help me create a reusable Flow workflow for this project. Ask what I want to automate, what inputs I have and what a good result looks like.",
  'Read the guide by running "$HOME/Library/Application Support/OrcaWorkflow/bin/orca-workflow" workflow-guide.',
  "Write a new .odw/workflows/<name>.js and .odw/tests/<name>.json without replacing existing work. Use recorded agent replies and expectations. Avoid exec and fetch.",
  "Run workflow-check and workflow-test --show on the script, fix any failures, and show me the output. Leave live runs to me.",
].join("\n");

function GettingStarted({
  services,
  examples,
  empty,
  onSelect,
}: {
  services: WorkflowCatalogServices;
  examples: WorkflowEntry[];
  empty: boolean;
  onSelect: (entry: WorkflowEntry) => void;
}) {
  const [copied, setCopied] = useState<boolean>();
  const [linkFailed, setLinkFailed] = useState(false);
  return (
    <div className="panel-start">
      <details open={empty}>
        <summary>Try an example</summary>
        <p className="muted">
          Choose a workflow, then select Run test. These examples use recorded
          replies and no model quota.
        </p>
        <div className="panel-list">
          {examples.map((entry) => (
            <button
              key={entry.id}
              className="panel-row"
              type="button"
              onClick={() => onSelect(entry)}
            >
              <span>
                <strong>{entry.name}</strong>
                <small>{entry.description}</small>
              </span>
              <ChevronRight aria-hidden="true" />
            </button>
          ))}
        </div>
      </details>
      <details>
        <summary>Create a workflow</summary>
        <p>
          Paste this prompt into your coding agent. After it saves the workflow,
          refresh this list.
        </p>
        <Textarea
          readOnly
          aria-label="Workflow prompt"
          rows={4}
          value={authorPrompt}
          onFocus={(event) => event.currentTarget.select()}
        />
        <div className="panel-summary">
          {services.copyText && (
            <Button
              size="sm"
              type="button"
              onClick={() => setCopied(services.copyText?.(authorPrompt))}
            >
              Copy prompt
            </Button>
          )}
          {services.openLink && (
            <button
              type="button"
              className="panel-link"
              onClick={async () =>
                setLinkFailed(!(await services.openLink?.(guideUrl)))
              }
            >
              Writing guide
            </button>
          )}
        </div>
        {copied !== undefined && (
          <p role="status" className="muted">
            {copied ? "Prompt copied." : "Select the prompt and press ⌘C."}
          </p>
        )}
        {linkFailed && <p className="muted">{guideUrl}</p>}
      </details>
    </div>
  );
}

/** The focused workspace's workflows: one row each, opening its Run, History and Flow screen. */
export function WorkflowList({
  services,
  onSelect,
  onSelectUnlisted,
  unlistedOpen,
}: {
  services: WorkflowCatalogServices;
  onSelect: (entry: WorkflowEntry) => void;
  onSelectUnlisted: (workflow: UnlistedWorkflow) => void;
  /** Whether the unlisted workflows are unfolded, kept by the panel across visits. */
  unlistedOpen: { expanded: boolean; set: (expanded: boolean) => void };
}) {
  const cache = queryCache(services);
  const {
    data: catalog,
    loading,
    refetch,
  } = useQuery(cache, "catalog", () =>
    services.listWorkflows(new AbortController().signal),
  );
  // Read when the list loads and when it reloads, never on a timer.
  const unlisted = useQuery(cache, unlistedKey, () => loadUnlisted(services));
  const reload = () => {
    void refetch();
    void unlisted.refetch();
  };
  const latestReload = useRef(reload);
  latestReload.current = reload;
  useEffect(
    () => services.onWorkspaceChange(() => latestReload.current()),
    [services],
  );
  const gone =
    unlisted.data?.kind === "unlisted" ? unlisted.data.workflows : [];
  const state = catalog
    ? ({ kind: "loaded", catalog } as const)
    : loading
      ? ({ kind: "loading" } as const)
      : ({ kind: "failed" } as const);

  return (
    <section className="panel-section" aria-label="Workflow list">
      <div className="panel-label">
        <h2>Workflows</h2>
        {state.kind === "loaded" && state.catalog.workspaceName && (
          <span className="panel-project">{state.catalog.workspaceName}</span>
        )}
        {state.kind === "loaded" && (
          <button
            type="button"
            className="panel-refresh"
            title="Refresh workflows"
            aria-label="Refresh workflows"
            onClick={reload}
          >
            <RefreshCw aria-hidden="true" />
          </button>
        )}
      </div>
      {state.kind === "loading" && (
        <Loading label="Loading workflows…" rows={2} />
      )}
      {state.kind === "failed" && (
        <Empty
          state="error"
          title="Could not load workflow definitions."
          action={
            <button className="panel-link" type="button" onClick={reload}>
              Reload workflows
            </button>
          }
        />
      )}
      {state.kind === "loaded" && (
        <>
          <div className="panel-list">
            {state.catalog.entries.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className="panel-row"
                onClick={() => onSelect(entry)}
              >
                <span>
                  <strong>{entry.name}</strong>
                  <small title={entry.location}>
                    Workspace · {workspaceLocation(entry.location)}
                  </small>
                </span>
                <ChevronRight aria-hidden="true" />
              </button>
            ))}
          </div>
          {state.catalog.workspace === "unavailable" && (
            <Empty title="No workspace selected">
              Select a local workspace to find its workflows.
            </Empty>
          )}
          {state.catalog.workspace !== "unavailable" &&
            state.catalog.entries.length === 0 && (
              <Empty title="No workflows yet">
                Workflows are read from this workspace's .odw/workflows folder.
              </Empty>
            )}
          {state.catalog.workspace !== "unavailable" &&
          state.catalog.examples?.length ? (
            <GettingStarted
              examples={state.catalog.examples}
              empty={!state.catalog.entries.length}
              services={services}
              onSelect={onSelect}
            />
          ) : null}
          {state.catalog.workspace === "incomplete" && (
            <p className="muted">
              Some workspace workflow definitions could not be listed.
            </p>
          )}
        </>
      )}
      {gone.length > 0 &&
        createElement(
          "paui-disclosure",
          {
            expanded: unlistedOpen.expanded,
            ref: (element: HTMLElement | null) => {
              if (!element) return;
              const toggle = (event: Event) => {
                if (event instanceof CustomEvent)
                  unlistedOpen.set(Boolean(event.detail?.expanded));
              };
              element.addEventListener("paui-toggle", toggle);
              return () => element.removeEventListener("paui-toggle", toggle);
            },
          },
          <span key="summary" slot="summary" className="muted">
            No longer in this workspace · {gone.length}
          </span>,
          <div
            key="list"
            className="panel-list"
            aria-label="Unlisted workflows"
          >
            {gone.map((workflow) => (
              <button
                key={workflow.workflowId}
                type="button"
                className="panel-row"
                onClick={() => onSelectUnlisted(workflow)}
              >
                <span>
                  <strong>{unlistedEntry(workflow).name}</strong>
                  <small>
                    {workflow.runs.length}{" "}
                    {workflow.runs.length === 1 ? "run" : "runs"}
                  </small>
                </span>
                <ChevronRight aria-hidden="true" />
              </button>
            ))}
          </div>,
        )}
    </section>
  );
}

type Values = Record<string, unknown>;
type ScalarControl = NonNullable<
  WorkflowInputField["fields"]
>[number]["control"];

function record(value: unknown): Values {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? { ...value }
    : {};
}

function ScalarInput({
  id,
  control,
  value,
  onChange,
}: {
  id: string;
  control: ScalarControl;
  value: unknown;
  onChange: (value: unknown) => void;
}) {
  if (control === "boolean")
    return (
      <input
        id={id}
        type="checkbox"
        checked={value === true}
        onChange={(event) => onChange(event.target.checked)}
      />
    );
  if (control === "string")
    return (
      <Textarea
        id={id}
        rows={1}
        value={typeof value === "string" ? value : ""}
        onChange={(event) => onChange(event.target.value)}
      />
    );
  return (
    <input
      id={id}
      type="number"
      step={control === "integer" ? 1 : "any"}
      value={typeof value === "number" ? value : ""}
      onChange={(event) =>
        onChange(
          event.target.value === "" ? undefined : Number(event.target.value),
        )
      }
    />
  );
}

function InputField({
  field,
  value,
  onChange,
}: {
  field: WorkflowInputField;
  value: unknown;
  onChange: (value: unknown) => void;
}) {
  const id = `workflow-input-${field.name}`;
  const heading = (
    <>
      <label htmlFor={id}>
        {field.name}
        {field.required && <small> · required</small>}
      </label>
      {field.description && <small>{field.description}</small>}
    </>
  );
  if (field.control === "string_list") {
    const items = Array.isArray(value) ? value : [];
    const shown = Math.max(items.length, field.minItems ?? 1);
    const set = (index: number, text: string) =>
      onChange(
        Array.from({ length: Math.max(shown, index + 1) }, (_, at) =>
          at === index ? text : typeof items[at] === "string" ? items[at] : "",
        ),
      );
    return (
      <div className="question-field">
        {heading}
        {Array.from({ length: shown }, (_, index) => (
          <Textarea
            key={index}
            id={index === 0 ? id : undefined}
            aria-label={`${field.name} ${index + 1}`}
            rows={1}
            value={typeof items[index] === "string" ? items[index] : ""}
            onChange={(event) => set(index, event.target.value)}
          />
        ))}
        <div className="panel-summary">
          <button
            type="button"
            className="panel-link"
            onClick={() => set(shown, "")}
          >
            Add item
          </button>
          {shown > (field.minItems ?? 1) && (
            <button
              type="button"
              className="panel-link"
              onClick={() => onChange(items.slice(0, shown - 1))}
            >
              Remove last
            </button>
          )}
        </div>
      </div>
    );
  }
  if (field.control === "object") {
    const current = record(value);
    return (
      <fieldset className="question-field">
        <legend>
          {field.name}
          {field.required && <small> · required</small>}
        </legend>
        {field.description && <small>{field.description}</small>}
        <div className="panel-inline-fields">
          {field.fields?.map((child) => (
            <label key={child.name}>
              <small>{child.name}</small>
              <ScalarInput
                id={`${id}-${child.name}`}
                control={child.control}
                value={current[child.name]}
                onChange={(next) =>
                  onChange({ ...current, [child.name]: next })
                }
              />
            </label>
          ))}
        </div>
      </fieldset>
    );
  }
  return (
    <div className="question-field">
      {heading}
      {field.control === "json" ? (
        <Textarea
          id={id}
          rows={2}
          placeholder="JSON"
          value={typeof value === "string" ? value : ""}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <ScalarInput
          id={id}
          control={field.control}
          value={value}
          onChange={onChange}
        />
      )}
    </div>
  );
}

/** A test case's input as form values: `json` controls hold their text. */
function formValues(fields: WorkflowInputField[], args: unknown): Values {
  const values = record(args);
  for (const field of fields)
    if (field.control === "json" && values[field.name] !== undefined)
      values[field.name] = JSON.stringify(values[field.name], null, 2);
  return values;
}

const blank = (value: unknown) =>
  value === undefined || value === "" || value === null;

/** The input to run with, or the first reason it cannot be sent. */
export function workflowArgs(
  fields: WorkflowInputField[],
  values: Values,
): { args: Values } | { error: string } {
  const args: Values = {};
  for (const field of fields) {
    let value = values[field.name];
    if (field.control === "json" && typeof value === "string" && value.trim()) {
      try {
        value = JSON.parse(value);
      } catch {
        return { error: `${field.name} is not valid JSON.` };
      }
    } else if (field.control === "string_list") {
      const items = (Array.isArray(value) ? value : []).filter(
        (item) => typeof item === "string" && item.trim(),
      );
      if (items.length > 0 && items.length < (field.minItems ?? 0))
        return {
          error: `${field.name} needs at least ${field.minItems} items.`,
        };
      value = items.length > 0 ? items : undefined;
    } else if (field.control === "object") {
      const entries = Object.entries(record(value)).filter(
        ([, item]) => !blank(item),
      );
      const missing = field.fields?.find(
        (child) =>
          child.required &&
          entries.length > 0 &&
          !entries.some(([name]) => name === child.name),
      );
      if (missing)
        return { error: `${field.name}.${missing.name} is required.` };
      value = entries.length > 0 ? Object.fromEntries(entries) : undefined;
    } else if (typeof value === "string" && !value.trim()) value = undefined;
    if (blank(value)) {
      if (field.required) return { error: `${field.name} is required.` };
      continue;
    }
    args[field.name] = value;
  }
  return { args };
}

type TestState =
  | { kind: "loading" }
  | { kind: "unavailable"; message?: string }
  | { kind: "ready"; definition: WorkflowDefinition };

export function WorkspaceWorkflowDetails({
  entry,
  services,
  onBack,
  openLink,
  unlisted,
}: {
  entry: WorkflowEntry;
  services: Pick<
    WorkflowCatalogServices,
    "runWorkflow" | "saveWorkflowFile" | "approvals" | "copyText"
  >;
  onBack: () => void;
  /** Absent where nothing can open a page; then pages are shown without a link. */
  openLink?: OpenLink;
  /**
   * The runs of a workflow whose file is gone. The screen then shows only them: nothing can be
   * read from the file, so there is nothing to run and no flow.
   */
  unlisted?: WorkflowRunSummary[];
}) {
  const cache = queryCache(services);
  const described = useQuery(
    cache,
    unlisted ? null : definitionKey(entry.id),
    () => loadDefinition(services, entry.id),
  );
  const session = runSession(services, entry.id);
  const {
    busy,
    notice: runNotice,
    exported,
  } = useSyncExternalStore(session.subscribe, session.getSnapshot);
  const test: TestState =
    described.data?.kind === "definition"
      ? { kind: "ready", definition: described.data }
      : described.data?.kind === "unavailable"
        ? { kind: "unavailable", message: described.data.message }
        : described.loading
          ? { kind: "loading" }
          : { kind: "unavailable" };
  const [openRun, setOpenRun] = useState<string>();
  // A run whose engine is gone cannot change, so reopening it reads nothing; a running one is read
  // again every second or two until its engine ends or dies.
  const opened = useQuery<WorkflowRun>(
    cache,
    openRun ? runKey(openRun) : null,
    () => loadRun(services, entry.id, openRun ?? ""),
    { settled: runSettled, every: pollEvery },
  );
  const run = openRun ? (opened.data ?? null) : null;
  const [file, setFile] = useState<PreviewedRunFile | null>(null);
  const [cleaned, setCleaned] = useState<string>();
  // The revision this person last approved for this workflow: read once, then kept here too, so a
  // failed write still spares a second question on this screen.
  const [approved, setApproved] = useState<string>();
  useEffect(() => {
    let current = true;
    void services.approvals
      ?.read(entry.id)
      .catch(() => undefined)
      .then((revision) => {
        if (current && revision) setApproved((held) => held ?? revision);
      });
    return () => {
      current = false;
    };
  }, [services, entry.id]);
  // The confirmation on screen, and which run button opened it, so a cancel lands there again.
  const [confirming, setConfirming] =
    useState<Exclude<RunDoor, { kind: "start" }>>();
  const returnTo = useRef<"replay" | "live">(undefined);
  const land = (mode: "replay" | "live") => (element: HTMLElement | null) => {
    if (!element || returnTo.current !== mode) return;
    returnTo.current = undefined;
    element.focus();
  };
  const [formError, setFormError] = useState<string>();
  const [saved, setSaved] = useState<string>();
  const [preset, setPreset] = useState<string>();
  const [view, setView] = useState<"run" | "history" | "flow">("run");
  const [runView, setRunView] = useState<RunTab>("progress");
  const [values, setValues] = useState<Values>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const [openStep, setOpenStep] = useState<string>();
  // The timeline's unfolded phases, kept here so a tab change or a step's screen does not fold them.
  const [openedPhases, setOpenedPhases] = useState<readonly string[]>([]);
  // The step a person came back from, so its row, not the heading, takes the focus again.
  const leftStep = useRef<string>(undefined);
  const step = run ? steps(run).find(({ id }) => id === openStep) : undefined;
  const page = file ? "file" : step ? "step" : run ? "run" : "cases";
  useEffect(() => {
    const id = leftStep.current;
    leftStep.current = undefined;
    const row =
      page === "run" && id !== undefined
        ? Array.from(document.querySelectorAll("paui-step-list"))
            .map((list) =>
              (
                list as HTMLElement & {
                  stepControl(id: string): HTMLElement | null;
                }
              ).stepControl(id),
            )
            .find(Boolean)
        : undefined;
    (row ?? heading.current)?.focus();
  }, [page]);

  const cases = test.kind === "ready" ? test.definition.cases : undefined;
  useEffect(() => {
    if (!cases) return;
    setPreset((current) => {
      if (cases.some(({ name }) => name === current)) return current;
      setValues(formValues(entry.fields, cases[0]?.args));
      return cases[0]?.name;
    });
  }, [cases, entry.fields]);

  const notice = formError ?? runNotice;

  function open(next: WorkflowRun) {
    // Step ids are positions, so another run's step of the same id must not open.
    setOpenStep(undefined);
    setOpenedPhases([]);
    setRunView(runTab(next));
    setOpenRun(next.id);
  }

  function opening(pending: Promise<WorkflowRun | undefined>) {
    void pending.then((next) => next && open(next));
  }

  function press(definition: WorkflowDefinition, mode: "replay" | "live") {
    const input = workflowArgs(entry.fields, values);
    if ("error" in input) {
      setFormError(input.error);
      return;
    }
    setFormError(undefined);
    const door = runDoor(definition, mode, approved);
    if (door.kind === "start") start(definition, mode);
    else setConfirming(door);
  }

  function decide(
    definition: WorkflowDefinition,
    door: Exclude<RunDoor, { kind: "start" }>,
    approve: boolean,
  ) {
    const mode = door.kind === "confirm-test" ? "replay" : "live";
    setConfirming(undefined);
    if (!approve) {
      returnTo.current = mode;
      return;
    }
    if (door.kind === "confirm-test") {
      setApproved(definition.revision);
      void services.approvals
        ?.remember(entry.id, definition.revision)
        .catch(() => {});
    }
    start(definition, mode);
  }

  function start(definition: WorkflowDefinition, mode: "replay" | "live") {
    setFormError(undefined);
    const input = workflowArgs(entry.fields, values);
    if ("error" in input) {
      setFormError(input.error);
      return;
    }
    opening(
      session.start({
        revision: definition.revision,
        mode,
        caseName: mode === "replay" ? preset : undefined,
        args: input.args,
      }),
    );
  }

  async function save(target: PreviewedRunFile) {
    setSaved(undefined);
    const done = await services.saveWorkflowFile(target).catch(() => null);
    setSaved(
      done === null
        ? "Could not save the file."
        : done
          ? "File saved"
          : "Save cancelled",
    );
  }

  const back = (label: string, action: () => void) => (
    <button className="panel-link" type="button" onClick={action}>
      ← {label}
    </button>
  );

  if (run && file)
    return (
      <>
        {back(runTitle(run), () => {
          setFile(null);
          setSaved(undefined);
        })}
        <h1 tabIndex={-1} ref={heading}>
          {file.filename}
        </h1>
        <div className="panel-summary">
          <Button
            type="button"
            size="xs"
            variant="outline"
            onClick={() => void save(file)}
          >
            Save file
          </Button>
          {saved && <span role="status">{saved}</span>}
        </div>
        {/* Wrapped to the panel's width; the block's own button unwraps it. */}
        <PlainAgentElement
          name="paui-code-block"
          attributes={{ wrap: true, lang: "en", label: file.filename }}
          value={file.content}
        />
      </>
    );

  if (run && step)
    return (
      <>
        {back(runTitle(run), () => {
          leftStep.current = step.id;
          setOpenStep(undefined);
        })}
        <h1 tabIndex={-1} ref={heading}>
          {step.title}
        </h1>
        <section aria-label="Step">
          <StepView run={run} step={step} openLink={openLink} />
        </section>
      </>
    );

  if (run)
    return (
      <>
        {back(entry.name, () => {
          setOpenRun(undefined);
          void described.refetch();
        })}
        <h1 tabIndex={-1} ref={heading}>
          {runTitle(run)}
        </h1>
        <section className="workflow-run" aria-label="Run">
          <RunView
            run={run}
            tab={runView}
            onTab={setRunView}
            onOpenFile={setFile}
            onOpenStep={setOpenStep}
            openedPhases={{
              ids: openedPhases,
              toggle: (id, expanded) =>
                setOpenedPhases((current) => [
                  ...current.filter((item) => item !== id),
                  ...(expanded ? [id] : []),
                ]),
            }}
            action={
              <RunControls
                run={run}
                busy={busy}
                onStop={() => void session.stop(run.id)}
                onResume={(force) => void session.resume(run.id, force)}
              />
            }
            notice={runNotice && <p role="alert">{runNotice}</p>}
            copyText={services.copyText}
            exportResults={{
              exported: exported[run.id],
              onExport: () => void session.exportResults(run.id),
            }}
            workspace={
              <WorkspaceRow
                run={run}
                cleanedHere={cleaned === run.id}
                onClean={(force) =>
                  session.clean(run.id, force).then((next) => {
                    if (next) setCleaned(next.id);
                    return next?.workspace?.state === "removed";
                  })
                }
              />
            }
          />
        </section>
      </>
    );

  const historyName = (recent: WorkflowRunSummary) =>
    [
      `${modeWord[recent.mode]} run`,
      (cases?.length ?? 0) > 1 && recent.caseName,
    ]
      .filter(Boolean)
      .join(" · ");
  const rowText = (recent: WorkflowRunSummary) =>
    `${historyName(recent)} ${formatRunTime(recent.createdAt)}`;
  const shown = (
    unlisted ?? (test.kind === "ready" ? test.definition.recent : [])
  ).map(rowText);
  const alike = new Set(shown.filter((text, at) => shown.indexOf(text) !== at));
  const runRows = (runs: WorkflowRunSummary[]) => (
    <section aria-label="Runs">
      {/* Rows that would read the same also name their run id. */}
      <div className="panel-list">
        {runs.map((recent) => (
          <button
            key={recent.id}
            type="button"
            className="panel-row"
            disabled={busy}
            onClick={() => {
              const kept = cache.snapshot<WorkflowRun>(runKey(recent.id)).data;
              if (kept && runSettled(kept)) open(kept);
              else opening(session.inspect(recent.id));
            }}
          >
            <Mark state={runStatus(recent)} />
            <span className="panel-row-text">
              <strong>
                {[
                  historyName(recent),
                  alike.has(rowText(recent)) && shortId(recent.id),
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </strong>
              {runStatus(recent) !== "passed" && (
                <small>{runWord(recent)}</small>
              )}
            </span>
            <time dateTime={new Date(recent.createdAt).toISOString()}>
              {formatRunTime(recent.createdAt)}
            </time>
          </button>
        ))}
      </div>
    </section>
  );
  if (unlisted)
    return (
      <>
        {back("Workflows", onBack)}
        <h1 tabIndex={-1} ref={heading}>
          {entry.name}
        </h1>
        <p className="muted">
          This workflow's file is no longer in this workspace, so it cannot be
          run. Its past runs are kept.
        </p>
        {runRows(unlisted)}
      </>
    );
  return (
    <>
      {back("Workflows", onBack)}
      <h1 tabIndex={-1} ref={heading}>
        {entry.name}
      </h1>
      <section className="panel-section" aria-label="Workflow definition">
        <p className="muted" title={entry.location}>
          {entry.id.startsWith("example:") ? "Built-in example" : "Workspace"} ·{" "}
          {workspaceLocation(entry.location)}
        </p>
        {entry.description && <p>{entry.description}</p>}
        {test.kind === "loading" && (
          <Loading label="Checking for test cases…" />
        )}
        {test.kind === "unavailable" && (
          <p className="muted" role="status">
            {
              {
                preview_only:
                  "Live execution is unavailable for this workflow.",
                undeclared: "This workflow does not declare inputs.",
                unreadable: "Could not read this workflow's metadata.",
              }[entry.input]
            }
            {test.message && ` ${test.message}`}
          </p>
        )}
      </section>
      {test.kind === "ready" && (
        <Tabs
          label="Workflow views"
          selected={view}
          onSelect={setView}
          tabs={[
            { id: "run", label: "Run" },
            {
              id: "history",
              label: "History",
              count: test.definition.recent.length || undefined,
            },
            {
              id: "flow",
              label: "Flow",
              count: test.definition.findings.length || undefined,
            },
          ]}
        />
      )}
      {test.kind !== "ready" && entry.fields.length > 0 && (
        <section className="panel-section" aria-label="Declared inputs">
          <div className="panel-label">
            <h2>Inputs</h2>
          </div>
          <ul className="panel-fields">
            {entry.fields.map((field) => (
              <li key={field.name}>
                <span>
                  <code>{field.name}</code>
                  {field.description && <small>{field.description}</small>}
                </span>
                <small>
                  {field.type}
                  {field.required ? " · required" : ""}
                </small>
              </li>
            ))}
          </ul>
        </section>
      )}
      {test.kind === "ready" && view === "run" && (
        <form
          className="panel-section"
          aria-label="Inputs"
          onSubmit={(event) => {
            event.preventDefault();
            if (preset && !busy && !confirming)
              press(test.definition, "replay");
          }}
        >
          <div className="panel-label">
            <h2>Inputs</h2>
            {test.definition.cases.length > 0 && (
              <select
                aria-label="Test case"
                value={preset}
                onChange={(event) => {
                  const next = test.definition.cases.find(
                    ({ name }) => name === event.target.value,
                  );
                  setPreset(next?.name);
                  setValues(formValues(entry.fields, next?.args));
                  setFormError(undefined);
                }}
              >
                {test.definition.cases.map(({ name }) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
            )}
          </div>
          {entry.fields.map((field) => (
            <InputField
              key={field.name}
              field={field}
              value={values[field.name]}
              onChange={(value) =>
                setValues((current) => ({ ...current, [field.name]: value }))
              }
            />
          ))}
          {entry.fields.length === 0 && (
            <p className="muted">This workflow does not declare inputs.</p>
          )}
          {notice && <p role="alert">{notice}</p>}
          {confirming ? (
            <PlainAgentElement
              name="paui-approval-card"
              value={approval(confirming).request}
              onEvent={{
                type: "paui-approval-decision",
                handle(event) {
                  if (!(event instanceof CustomEvent)) return;
                  decide(
                    test.definition,
                    confirming,
                    event.detail?.decision === "approve",
                  );
                },
              }}
            >
              <p slot="preview">{approval(confirming).note}</p>
              {/* Our buttons in Affika's slots: the card wires them, and Cancel takes the focus. */}
              <Button
                type="button"
                size="sm"
                variant="outline"
                slot="deny"
                ref={focusOnMount}
              >
                Cancel
              </Button>
              <Button type="button" size="sm" slot="approve">
                {confirming.kind === "confirm-test" ? "Run test" : "Run live"}
              </Button>
            </PlainAgentElement>
          ) : (
            <>
              <p className="muted panel-run-note">
                {`${preset ? "Run test: recorded replies, no model. " + (test.definition.blockers.length ? "Commands and network requests still run. " : "") : ""}${
                  test.definition.live.available
                    ? "Run live: every agent runs as an Orca worker."
                    : (test.definition.live.reason ??
                      "Live runs are unavailable.")
                }`}
              </p>
              <div className="panel-summary">
                {preset && (
                  <Button
                    type="submit"
                    size="sm"
                    disabled={busy}
                    ref={land("replay")}
                  >
                    <Play aria-hidden="true" />
                    Run test
                  </Button>
                )}
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={busy || !test.definition.live.available}
                  ref={land("live")}
                  onClick={() => press(test.definition, "live")}
                >
                  Run live
                </Button>
              </div>
            </>
          )}
        </form>
      )}
      {test.kind === "ready" &&
        view === "history" &&
        test.definition.recent.length === 0 && (
          <Empty title="No runs yet">
            Test runs and live runs of this workflow appear here.
          </Empty>
        )}
      {test.kind === "ready" &&
        view === "history" &&
        test.definition.recent.length > 0 &&
        runRows(test.definition.recent)}
      {test.kind === "ready" && view === "flow" && (
        <FlowView definition={test.definition} />
      )}
    </>
  );
}
