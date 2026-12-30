import { z } from "zod";

export const WorkflowCatalogRequestSchema = z.strictObject({});

const scalarControl = z.enum(["string", "integer", "number", "boolean"]);
const inputField = z.object({
  name: z.string().max(160),
  type: z.string().max(80),
  required: z.boolean(),
  description: z.string().max(300).optional(),
  // How the panel edits the value. `json` covers every shape it has no control for.
  control: z.enum([...scalarControl.options, "string_list", "object", "json"]),
  minItems: z.number().int().positive().optional(),
  fields: z
    .array(
      z.object({
        name: z.string().max(160),
        control: scalarControl,
        required: z.boolean(),
      }),
    )
    .max(16)
    .optional(),
});
export type WorkflowInputField = z.infer<typeof inputField>;

const WorkflowEntrySchema = z.object({
  id: z.string().min(1).max(2048),
  name: z.string().min(1).max(160),
  description: z.string().max(500),
  location: z.string().max(2000),
  input: z.enum(["preview_only", "undeclared", "unreadable"]),
  fields: z.array(inputField).max(32),
});

export const MAX_WORKFLOW_ENTRIES = 40;

export const WorkflowCatalogSchema = z.object({
  entries: z.array(WorkflowEntrySchema).max(MAX_WORKFLOW_ENTRIES),
  examples: z.array(WorkflowEntrySchema).optional(),
  workspace: z.enum(["available", "unavailable", "incomplete"]),
  workspaceName: z.string().max(255).optional(),
});

export type WorkflowEntry = z.infer<typeof WorkflowEntrySchema>;
export type WorkflowCatalog = z.infer<typeof WorkflowCatalogSchema>;
