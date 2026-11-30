import { afterEach, expect, test } from "bun:test";
import {
  mkdirSync,
  mkdtempSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { MAX_WORKFLOW_ENTRIES } from "../../src/contracts/workflow-catalog";
import { listWorkflowDefinitions } from "../../src/workflow/catalog";
import { maxDefinitionBytes } from "../../src/workflow/workflow-file";

const roots: string[] = [];
afterEach(() => {
  for (const root of roots.splice(0))
    rmSync(root, { recursive: true, force: true });
});

function workspace(files: Record<string, string>) {
  const root = realpathSync(mkdtempSync(join(tmpdir(), "orca-catalog-")));
  roots.push(root);
  const ws = join(root, "worktree");
  mkdirSync(join(ws, ".git"), { recursive: true });
  mkdirSync(join(ws, ".odw", "workflows"), { recursive: true });
  for (const [name, text] of Object.entries(files))
    writeFileSync(join(ws, ".odw", "workflows", name), text);
  return { root, ws };
}

test("lists each workflow's name, description and input fields without running it", () => {
  const { ws } = workspace({
    "harness-shorts.js": `export const meta = {name:"harness-shorts",description:"Five shorts",input:{type:"object",required:["drafts"],properties:{drafts:{type:"array",items:{type:"string"},minItems:2,description:"Drafts in order"},targetSeconds:{type:"integer"}}}};
throw new Error("the body ran");`,
    "plain.js": 'export const meta = { name: "plain" };',
  });
  const catalog = listWorkflowDefinitions(ws);
  expect(catalog).toEqual({
    workspace: "available",
    workspaceName: "worktree",
    entries: [
      {
        id: "workspace:.odw/workflows/harness-shorts.js",
        name: "harness-shorts",
        description: "Five shorts",
        location: ".odw/workflows/harness-shorts.js",
        input: "preview_only",
        fields: [
          {
            name: "drafts",
            required: true,
            description: "Drafts in order",
            type: "string[] · min 2",
            control: "string_list",
            minItems: 2,
          },
          {
            name: "targetSeconds",
            required: false,
            description: undefined,
            type: "integer",
            control: "integer",
          },
        ],
      },
      {
        id: "workspace:.odw/workflows/plain.js",
        name: "plain",
        description: "",
        location: ".odw/workflows/plain.js",
        input: "undeclared",
        fields: [],
      },
    ],
  });
});

test("a workflow whose meta is not the first statement is unreadable", () => {
  const { ws } = workspace({
    "late.js":
      'const x = 1;\nexport const meta = { name: "late", description: "d" };',
  });
  expect(listWorkflowDefinitions(ws).entries).toMatchObject([
    { name: "late", description: "", input: "unreadable", fields: [] },
  ]);
});

test("a symlinked workflow is not listed and an oversized one is unreadable", () => {
  const { root, ws } = workspace({
    "big.js": `export const meta = { name: "big" };\n//${"x".repeat(maxDefinitionBytes)}`,
  });
  const outside = join(root, "outside.js");
  writeFileSync(outside, 'export const meta = { name: "outside" };');
  symlinkSync(outside, join(ws, ".odw", "workflows", "linked.js"));
  const catalog = listWorkflowDefinitions(ws);
  expect(catalog.workspace).toBe("available");
  expect(catalog.entries).toMatchObject([{ name: "big", input: "unreadable" }]);
});

test("lists no built-in workflow, with or without a workspace", () => {
  expect(listWorkflowDefinitions(null)).toEqual({
    entries: [],
    workspace: "unavailable",
  });
  const { ws } = workspace({});
  expect(listWorkflowDefinitions(ws)).toEqual({
    entries: [],
    workspace: "available",
    workspaceName: "worktree",
  });
});

test("stops at the contract's entry limit and says the list is incomplete", () => {
  const files: Record<string, string> = {};
  for (let i = 0; i <= MAX_WORKFLOW_ENTRIES; i++)
    files[`w${String(i).padStart(2, "0")}.js`] =
      `export const meta = { name: "w${i}" };`;
  const catalog = listWorkflowDefinitions(workspace(files).ws);
  expect(catalog.workspace).toBe("incomplete");
  expect(catalog.entries).toHaveLength(MAX_WORKFLOW_ENTRIES);
});

/** A workspace one folder below its repository root; both hold workflows. */
function nested(inner: number) {
  const root = realpathSync(mkdtempSync(join(tmpdir(), "orca-catalog-")));
  roots.push(root);
  const ws = join(root, "packages", "app");
  mkdirSync(join(root, ".git"));
  for (const base of [root, ws])
    mkdirSync(join(base, ".odw", "workflows"), { recursive: true });
  writeFileSync(
    join(root, ".odw", "workflows", "shared.js"),
    'export const meta = { name: "shared" };',
  );
  for (let i = 0; i < inner; i++)
    writeFileSync(
      join(ws, ".odw", "workflows", `w${String(i).padStart(2, "0")}.js`),
      `export const meta = { name: "w${i}" };`,
    );
  return { root, ws };
}

test("a workspace below the repository root also lists the root's workflows", () => {
  const catalog = listWorkflowDefinitions(nested(1).ws);
  expect(catalog.workspace).toBe("available");
  expect(catalog.entries.map((entry) => entry.location)).toEqual([
    ".odw/workflows/w00.js",
    "../../.odw/workflows/shared.js",
  ]);
});

test("a full list says it is incomplete when a parent folder's workflows were left out", () => {
  const catalog = listWorkflowDefinitions(nested(MAX_WORKFLOW_ENTRIES).ws);
  expect(catalog.entries).toHaveLength(MAX_WORKFLOW_ENTRIES);
  expect(catalog.entries.map((entry) => entry.name)).not.toContain("shared");
  expect(catalog.workspace).toBe("incomplete");
});

test("a workflows folder that is a symlink is not read, and the list says so", () => {
  const { root, ws } = workspace({});
  rmSync(join(ws, ".odw", "workflows"), { recursive: true });
  mkdirSync(join(root, "elsewhere"));
  writeFileSync(
    join(root, "elsewhere", "x.js"),
    'export const meta = { name: "x" };',
  );
  symlinkSync(join(root, "elsewhere"), join(ws, ".odw", "workflows"));
  expect(listWorkflowDefinitions(ws)).toMatchObject({
    workspace: "incomplete",
    entries: [],
  });
});
