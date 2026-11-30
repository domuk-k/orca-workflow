import { afterEach, expect, test } from "bun:test";
import {
  mkdirSync,
  mkdtempSync,
  rmSync,
  utimesSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { JournalEntry } from "../../src/workflow/journal";
import { writeCleaned } from "../../src/workflow/run-store";
import { readRunWorkspace } from "../../src/workflow/run-workspace";

const roots: string[] = [];
afterEach(() => {
  for (const root of roots.splice(0))
    rmSync(root, { recursive: true, force: true });
});

function run() {
  const root = mkdtempSync(join(tmpdir(), "run-workspace-"));
  roots.push(root);
  const folder = join(root, "run");
  mkdirSync(folder);
  const workspace = (name: string) => {
    const path = join(root, name);
    mkdirSync(path);
    return path;
  };
  const noted = (path: string, at: number) =>
    ({
      v: 2,
      at,
      type: "runner.note",
      note: { kind: "workspace", path },
    }) as unknown as JournalEntry;
  return { folder, workspace, noted };
}

test("a removal remembered without naming its workspace covers the one noted before it, not one made later", () => {
  const { folder, workspace, noted } = run();
  const first = noted(workspace("first"), 1_000);
  // What the engine before this one wrote: no `noted`.
  writeFileSync(
    join(folder, "cleaned.json"),
    JSON.stringify({ discarded: ["?? a"] }),
  );
  utimesSync(join(folder, "cleaned.json"), 2, 2);
  expect(readRunWorkspace(folder, [first])).toMatchObject({
    state: "removed",
    discarded: ["?? a"],
  });

  // A forced resume noted a new workspace after that removal.
  const second = workspace("second");
  const later = readRunWorkspace(folder, [first, noted(second, 3_000)]);
  expect(later).toEqual({ path: second, state: "kept", noted: 3_000 });
});

test("a removal that names its workspace covers only that one", () => {
  const { folder, workspace, noted } = run();
  const first = noted(workspace("first"), 1_000);
  const second = workspace("second");
  writeCleaned(folder, { noted: 1_000, detail: "d" });
  expect(readRunWorkspace(folder, [first])).toMatchObject({
    state: "removed",
    detail: "d",
  });
  expect(readRunWorkspace(folder, [first, noted(second, 3_000)])).toEqual({
    path: second,
    state: "kept",
    noted: 3_000,
  });
});
