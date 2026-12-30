import { lstatSync, readdirSync, realpathSync } from "node:fs";
import { basename, join, relative } from "node:path";
import { z } from "zod";
import {
  MAX_WORKFLOW_ENTRIES,
  type WorkflowCatalog,
  WorkflowCatalogSchema,
  type WorkflowEntry,
} from "../contracts/workflow-catalog";
import { examples } from "./bundled-examples";
import { readMeta } from "./meta-literal";
import { projectLevels } from "./run-service";
import { readWorkflowFile } from "./workflow-file";

const MetadataSchema = z.object({
  name: z.string().min(1),
  description: z.string().default(""),
  input: z.unknown().optional(),
});
const InputSchema = z.object({
  properties: z.record(z.string(), z.unknown()).optional(),
  required: z.array(z.string()).optional(),
});
const scalars = ["string", "integer", "number", "boolean"] as const;
const PropertySchema = z.object({
  type: z.union([z.string(), z.array(z.string()).max(8)]).optional(),
});
const FieldSchema = PropertySchema.extend({
  description: z.string().optional(),
  items: PropertySchema.optional(),
  properties: z.record(z.string(), z.unknown()).optional(),
  required: z.array(z.string()).optional(),
  minItems: z.number().int().positive().optional(),
});
type Scalar = (typeof scalars)[number];

function scalar(type: unknown): Scalar | undefined {
  return scalars.find((name) => name === type);
}

/** Turns one declared input into what the panel shows and how it edits it. */
function inputField(name: string, raw: unknown, required: boolean) {
  const field = FieldSchema.safeParse(raw).data;
  const type = field?.type;
  const base = {
    name: name.slice(0, 160),
    required,
    description: field?.description?.slice(0, 300),
  };
  const simple = scalar(type);
  if (simple) return { ...base, type: simple, control: simple };
  if (type === "array" && scalar(field?.items?.type) === "string")
    return {
      ...base,
      type: `string[]${field?.minItems ? ` · min ${field.minItems}` : ""}`,
      control: "string_list" as const,
      minItems: field?.minItems,
    };
  const properties = Object.entries(field?.properties ?? {}).map(
    ([key, value]) => ({
      name: key.slice(0, 160),
      control: scalar(PropertySchema.safeParse(value).data?.type),
      required: field?.required?.includes(key) ?? false,
    }),
  );
  const fields = properties.filter(
    (item): item is typeof item & { control: Scalar } =>
      item.control !== undefined,
  );
  if (
    type === "object" &&
    fields.length > 0 &&
    fields.length === properties.length &&
    fields.length <= 16
  )
    return {
      ...base,
      type: `{ ${fields.map((item) => item.name).join(", ")} }`.slice(0, 80),
      control: "object" as const,
      fields,
    };
  return {
    ...base,
    type: (Array.isArray(type) ? type.join(" | ") : (type ?? "unknown")).slice(
      0,
      80,
    ),
    control: "json" as const,
  };
}

function readEntry(
  path: string,
  entry: Pick<WorkflowEntry, "id" | "location" | "name" | "description">,
): WorkflowEntry {
  const meta = MetadataSchema.parse(readMeta(readWorkflowFile(path)).meta);
  const input = InputSchema.safeParse(meta.input);
  const required = new Set(input.data?.required);
  const fields = Object.entries(input.data?.properties ?? {})
    .slice(0, 32)
    .map(([name, raw]) => inputField(name, raw, required.has(name)));
  return {
    ...entry,
    name: meta.name.slice(0, 160),
    description: meta.description.slice(0, 500),
    input: meta.input === undefined ? "undeclared" : "preview_only",
    fields,
  };
}

export function bundledExamples(): WorkflowEntry[] {
  return examples.map(({ path, id, name }) =>
    readEntry(path, { id, location: name + ".js", name, description: "" }),
  );
}

/** The workflows in `.odw/workflows` of the workspace and each of its project levels, read without running them. */
export function listWorkflowDefinitions(
  workspacePath: string | null,
): WorkflowCatalog {
  const entries: WorkflowEntry[] = [];
  if (!workspacePath) return { entries, workspace: "unavailable" };

  let workspace: WorkflowCatalog["workspace"] = "available";
  let workspaceName: string | undefined;
  try {
    const root = realpathSync(workspacePath);
    workspaceName = basename(root).slice(0, 255);
    for (const level of projectLevels(root)) {
      const folder = join(level, ".odw/workflows");
      let files: string[];
      try {
        if (realpathSync(folder) !== folder)
          throw new Error("Workflow folder resolves outside its project path");
        files = readdirSync(folder);
      } catch (error) {
        if (
          error instanceof Error &&
          "code" in error &&
          error.code === "ENOENT"
        )
          continue;
        workspace = "incomplete";
        continue;
      }
      for (const file of files.sort()) {
        if (!file.endsWith(".js")) continue;
        if (entries.length >= MAX_WORKFLOW_ENTRIES) {
          workspace = "incomplete";
          break;
        }
        const path = join(folder, file);
        const location = relative(root, path);
        if (location.length > 2000) {
          workspace = "incomplete";
          continue;
        }
        const entry = {
          id: `workspace:${location}`,
          name: basename(file, ".js").slice(0, 160) || file,
          description: "",
          location,
        };
        try {
          if (!lstatSync(path).isFile()) continue;
          entries.push(readEntry(path, entry));
        } catch {
          entries.push({ ...entry, input: "unreadable", fields: [] });
        }
      }
    }
  } catch {
    workspace = "incomplete";
  }
  return WorkflowCatalogSchema.parse({ entries, workspace, workspaceName });
}
