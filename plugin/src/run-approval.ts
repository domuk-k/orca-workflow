import type {
  WorkflowDefinition,
  WorkflowRun,
} from "../../src/contracts/workflow-run";

/**
 * The revision a person last approved for one workflow, kept where the panel can find it again.
 * Either call may fail; then the panel goes on as if nothing were remembered.
 */
export interface ApprovedRevisions {
  read(workflowId: string): Promise<string | undefined>;
  remember(workflowId: string, revision: string): Promise<void>;
}

type CallSite = WorkflowDefinition["blockers"][number];

/** What pressing Run test or Run live does now. */
export type RunDoor =
  | { kind: "start" }
  | { kind: "confirm-test"; calls: CallSite[]; changed: boolean }
  | {
      kind: "confirm-live";
      calls: CallSite[];
      agents: { count: number; more: boolean } | null;
      changed: boolean;
    };

/**
 * A test asks for approval when the checker finds commands or network access, or cannot
 * parse the script to check them. A live run asks every time.
 */
export function runDoor(
  definition: WorkflowDefinition,
  mode: "replay" | "live",
  approved: string | undefined,
): RunDoor {
  const changed = approved !== undefined && approved !== definition.revision;
  const parsed = !definition.findings.some((f) => f.rule === "parse");
  if (mode === "live") {
    const agents = definition.outline.phases
      .flatMap((phase) => phase.steps)
      .filter((step) => step.kind === "agent");
    return {
      kind: "confirm-live",
      calls: definition.blockers,
      agents: !parsed
        ? null
        : {
            count: agents.length,
            more: agents.some((step) => step.repeated),
          },
      changed,
    };
  }
  if (
    (parsed && definition.blockers.length === 0) ||
    approved === definition.revision
  )
    return { kind: "start" };
  return { kind: "confirm-test", calls: definition.blockers, changed };
}

const changedText = "The script changed since you last approved it.";

/**
 * What a confirming door's Affika Approval Card shows. The card cuts its description to one line,
 * so what must be read in full goes in `note`, which the panel puts in the card's preview slot.
 */
export function approval(door: Exclude<RunDoor, { kind: "start" }>) {
  const note = (text: string) =>
    [door.changed && changedText, text].filter(Boolean).join(" ");
  if (door.kind === "confirm-test")
    return {
      note: note(
        door.calls.length
          ? "Recorded replies replace agents. These calls run on your Mac. Approval also covers future tests of this script revision in this workspace."
          : "Flow could not parse the script. Commands and network requests can still run on your Mac. Check the source before approving tests of this revision.",
      ),
      request: {
        id: "test-run",
        title: "Run test",
        risk: "medium",
        locale: "en",
        details: door.calls.map(({ call, line }) => ({
          label: call,
          value: `line ${line}`,
        })),
      },
    };
  const { count, more } = door.agents ?? {};
  return {
    note: note(
      "Runs this workflow's script on this Mac. Each agent runs as an Orca worker with your access and uses model quota. Agents work in a new Orca workspace. The run's record and results are kept outside this workspace." +
        (door.calls.length
          ? " Calls to " +
            [...new Set(door.calls.map((c) => c.call))].join(" and ") +
            " run on your Mac."
          : ""),
    ),
    request: {
      id: "live-run",
      title: "Run live",
      risk: "medium",
      locale: "en",
      details: [
        {
          label: "Agents",
          value:
            count === undefined
              ? "Unknown (script could not be parsed)"
              : `${count}${more ? " or more" : ""} agent ${count === 1 && !more ? "step" : "steps"}`,
        },
        { label: "Where", value: "A new Orca workspace for this run" },
        ...door.calls.map(({ call, line }) => ({
          label: call,
          value: "line " + line,
        })),
      ],
    },
  };
}

/**
 * The Approval Card for resuming a run whose shared workspace was removed: its later agents start
 * in a new one, without the files the earlier agents wrote.
 */
export function resumeAnywayApproval(run: WorkflowRun) {
  return {
    id: `resume-anyway-${run.id}`,
    title: "Resume in a new workspace",
    description:
      "The remaining steps run in a new Orca workspace. Files the earlier agents wrote are not there.",
    risk: "medium",
    locale: "en",
  };
}
