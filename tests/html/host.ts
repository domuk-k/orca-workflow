import type { WorkflowCatalogServices } from "../../plugin/src/workflow-list";

/** A focused workspace with one workflow. */
export const workflowCatalog: WorkflowCatalogServices = {
  async runWorkflow() {
    return { kind: "unavailable", message: "No local test fixture was found." };
  },
  async saveWorkflowFile() {
    return false;
  },
  async listWorkflows() {
    return {
      workspace: "available",
      entries: [
        {
          id: "workspace:.odw/workflows/harness-shorts.js",
          name: "harness-shorts",
          description: "Production brief and five scripts",
          location: ".odw/workflows/harness-shorts.js",
          input: "preview_only",
          fields: [
            {
              name: "drafts",
              type: "string[] · min 2",
              required: true,
              description: "Existing drafts in order",
              control: "string_list",
              minItems: 2,
            },
          ],
        },
      ],
    };
  },
  onWorkspaceChange() {
    return () => {};
  },
};
