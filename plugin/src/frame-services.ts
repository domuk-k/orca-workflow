import type { StorageApi } from "orca/host";
import { z } from "zod";
import { WorkflowCatalogSchema } from "../../src/contracts/workflow-catalog";
import { WorkflowRunReplySchema } from "../../src/contracts/workflow-run";
import "./protocol";
import type { ApprovedRevisions } from "./run-approval";
import type { WorkflowCatalogServices } from "./workflow-list";
import type { CopyText, OpenLink } from "./workflow-run-view";

const SaveDialogResultSchema = z.object({
  status: z.enum(["saved", "cancelled"]),
});

const NativeOpenResultSchema = z.discriminatedUnion("opened", [
  z.object({ opened: z.literal(true), reason: z.undefined().optional() }),
  z.object({
    opened: z.literal(false),
    reason: z.enum(["cancelled", "consent-unavailable"]).optional(),
  }),
]);

// Only web pages leave the panel; anything else a run recorded is shown, never opened.
const WebUrlSchema = z.url().refine((value) => /^https?:\/\//.test(value));

/**
 * Opens a page in the person's browser through Orca's own shell, which asks for consent. A
 * cancelled dialog is the person's choice, not a failure.
 */
export function createOpenLink(host: {
  shell?: { openExternal(url: string): Promise<unknown> };
}): OpenLink {
  return async (url) => {
    if (!WebUrlSchema.safeParse(url).success || !host.shell) return false;
    try {
      const result = NativeOpenResultSchema.parse(
        await host.shell.openExternal(url),
      );
      return result.opened || result.reason === "cancelled";
    } catch {
      return false;
    }
  };
}

/**
 * Copies with the editing command, inside the press that asked. Orca's plugin frames refuse every
 * permission request, the clipboard's included, so `navigator.clipboard` is closed to them.
 */
export const copyText: CopyText = (text) => {
  const back = document.activeElement;
  const field = document.createElement("textarea");
  field.value = text;
  field.readOnly = true;
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.append(field);
  field.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {}
  field.remove();
  if (back instanceof HTMLElement) back.focus();
  return copied;
};

const RevisionSchema = z.string().regex(/^[a-f0-9]{64}$/);

/**
 * The approved revisions, one storage record per workflow of one workspace: two workspaces with a
 * workflow at the same path keep separate records. With no workspace id or no storage nothing is
 * remembered, and a failed read or write is the same as nothing remembered.
 */
export function createApprovedRevisions(
  storage: Partial<Pick<StorageApi, "get" | "set">> | undefined,
  workspaceId: () => string | undefined,
): ApprovedRevisions {
  const key = (workflowId: string) => {
    const workspace = workspaceId();
    return workspace === undefined
      ? undefined
      : `approved-test-revision:${JSON.stringify([workspace, workflowId])}`;
  };
  return {
    async read(workflowId) {
      const at = key(workflowId);
      if (at === undefined || typeof storage?.get !== "function") return;
      try {
        return RevisionSchema.safeParse(await storage.get(at)).data;
      } catch {
        return undefined;
      }
    },
    async remember(workflowId, revision) {
      const at = key(workflowId);
      if (at === undefined || typeof storage?.set !== "function") return;
      try {
        await storage.set(at, revision);
      } catch {}
    },
  };
}

export type PanelServices = WorkflowCatalogServices & {
  openLink: OpenLink;
  visibility: {
    visible: () => boolean;
    subscribe: (listener: () => void) => () => void;
  };
};

export function frameServices(): PanelServices {
  const host = window.orca;
  if (!host) throw new Error("Could not connect to Orca. Reopen the panel.");
  // `workspace.changed` also fires when the focused workspace's terminals open or close, as a
  // live run's agents do, and once for the context on subscribing. The panel's screens belong to
  // one workspace, so only a different focused workspace is a change.
  const workspaceListeners = new Set<() => void>();
  let focused: string | null | undefined;
  const approvals = createApprovedRevisions(
    host.storage,
    () => focused ?? undefined,
  );
  host.on("workspace.changed", ({ context }) => {
    const id = context?.workspaceId ?? null;
    const changed = focused !== undefined && id !== focused;
    focused = id;
    if (changed) for (const listener of workspaceListeners) listener();
  });
  return {
    approvals,
    copyText,
    openLink: createOpenLink(host),
    async listWorkflows(signal) {
      const reply = await host.plugin.request(
        "workflow.list",
        {},
        {
          timeoutMs: 10_000,
          signal,
        },
      );
      return WorkflowCatalogSchema.parse(reply);
    },
    async runWorkflow(input, signal) {
      // Longer than the 15 s the worker gives the CLI, so the worker's answer is never cut off.
      // Orca's bridge refuses a request holding an `undefined` value before the worker sees it,
      // so optional fields a caller left unset are dropped here, for every request.
      const sendable = JSON.parse(JSON.stringify(input));
      const reply = await host.plugin.request("workflow.run", sendable, {
        timeoutMs: 20_000,
        signal,
      });
      return WorkflowRunReplySchema.parse(reply);
    },
    async saveWorkflowFile({ filename, content, format }) {
      if (!host.files) return false;
      const reply = await host.files.saveAs({
        suggestedName: filename,
        data: content,
        mimeType: format === "markdown" ? "text/markdown" : "application/json",
      });
      return SaveDialogResultSchema.parse(reply).status === "saved";
    },
    onWorkspaceChange(listener) {
      workspaceListeners.add(listener);
      return () => {
        workspaceListeners.delete(listener);
      };
    },
    visibility: {
      visible: () => document.visibilityState !== "hidden",
      subscribe(listener) {
        document.addEventListener("visibilitychange", listener);
        return () => document.removeEventListener("visibilitychange", listener);
      },
    },
  };
}
