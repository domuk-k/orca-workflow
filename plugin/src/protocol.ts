import type { WorkflowCatalog } from "../../src/contracts/workflow-catalog";
import type {
  WorkflowRunReply,
  WorkflowRunRequest,
} from "../../src/contracts/workflow-run";

declare module "orca" {
  interface PluginRequests {
    "workflow.list": { input: Record<string, never>; output: WorkflowCatalog };
    "workflow.run": { input: WorkflowRunRequest; output: WorkflowRunReply };
  }
}
