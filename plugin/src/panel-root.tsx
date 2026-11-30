import { useEffect, useRef, useState } from "react";
import type { WorkflowEntry } from "../../src/contracts/workflow-catalog";
import {
  type UnlistedWorkflow,
  unlistedEntry,
  type WorkflowCatalogServices,
  WorkflowList,
  WorkspaceWorkflowDetails,
} from "./workflow-list";
import { forgetWorkspace } from "./workflow-run";
import type { OpenLink } from "./workflow-run-view";

/** The panel: the focused workspace's workflows, and the one a person opened. */
export function PanelRoot({
  catalog,
  openLink,
}: {
  catalog: WorkflowCatalogServices;
  openLink?: OpenLink;
}) {
  const [open, setOpen] = useState<{
    entry: WorkflowEntry;
    unlisted?: UnlistedWorkflow["runs"];
  } | null>(null);
  const [unlistedOpen, setUnlistedOpen] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  useEffect(
    () =>
      // The one place a change of focused workspace resets the workflow screens.
      catalog.onWorkspaceChange(() => {
        forgetWorkspace(catalog);
        setOpen(null);
        setUnlistedOpen(false);
      }),
    [catalog],
  );
  useEffect(() => {
    // Coming back to the list puts the focus on it; the first render leaves the focus alone.
    if (!first.current && !open) heading.current?.focus();
    first.current = false;
  }, [open]);
  return (
    <main className="panel-shell">
      {open ? (
        <WorkspaceWorkflowDetails
          key={open.entry.id}
          entry={open.entry}
          unlisted={open.unlisted}
          services={catalog}
          onBack={() => setOpen(null)}
          openLink={openLink}
        />
      ) : (
        <>
          <h1 className="sr-only" tabIndex={-1} ref={heading}>
            Workflows
          </h1>
          <WorkflowList
            services={catalog}
            onSelect={(entry) => setOpen({ entry })}
            onSelectUnlisted={(workflow) =>
              setOpen({
                entry: unlistedEntry(workflow),
                unlisted: workflow.runs,
              })
            }
            unlistedOpen={{ expanded: unlistedOpen, set: setUnlistedOpen }}
          />
        </>
      )}
    </main>
  );
}
