import { expect, test } from "bun:test";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const root = resolve(import.meta.dir, "../..");
const sources = (folder: string): string[] =>
  readdirSync(join(root, folder)).flatMap((name) => {
    const path = join(folder, name);
    if (statSync(join(root, path)).isDirectory()) return sources(path);
    return /\.tsx?$/.test(name) ? [path] : [];
  });

// The names of the store's folders and of what sits in a run folder. Six modules used to hold
// parts of them, one twice; a second owner is how they drift apart again.
const layout = [
  '"workflow-runs"',
  '"workflow.js"',
  '"launch.json"',
  '"fixture.json"',
  '"engine.log"',
  '"cleaned.json"',
  '"live.lock"',
];

test("only the run store names the store's folders and a run folder's files", () => {
  const elsewhere = ["src", "plugin/src", "scripts"]
    .flatMap(sources)
    .filter(
      (file) =>
        file !== relative(root, join(root, "src/workflow/run-store.ts")),
    )
    .flatMap((file) => {
      const text = readFileSync(join(root, file), "utf8");
      return layout
        .filter((name) => text.includes(name))
        .map((name) => `${file}: ${name}`);
    });
  expect(elsewhere).toEqual([]);
});
