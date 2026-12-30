import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";

const workflow = join(import.meta.dir, "../../src/workflow");

/** Every package a file reaches through static imports, following its own files and installed packages. */
function packagesReached(entry: string) {
  const seen = new Set<string>();
  const packages = new Set<string>();
  const visit = (file: string) => {
    if (seen.has(file)) return;
    seen.add(file);
    const loader = file.endsWith(".ts") ? "ts" : "js";
    const imports = new Bun.Transpiler({ loader }).scanImports(
      readFileSync(file, "utf8"),
    );
    for (const { path } of imports) {
      if (path.startsWith("node:") || path.startsWith("bun:")) continue;
      if (!path.startsWith(".")) {
        const parts = path.split("/");
        packages.add(
          path.startsWith("@") ? parts.slice(0, 2).join("/") : (parts[0] ?? ""),
        );
      }
      let resolved: string;
      try {
        resolved = Bun.resolveSync(path, dirname(file));
      } catch {
        continue; // an optional require of something not installed loads nothing
      }
      if (resolved.startsWith("/")) visit(resolved);
    }
  };
  visit(entry);
  return packages;
}

test.each([
  "script-host.ts",
  "replay-runner.ts",
  "orca-runner.ts",
  "run-engine.ts",
])("the run path from %s does not load the script parser", (entry) => {
  const reached = packagesReached(join(workflow, entry));
  expect(reached.has("zod")).toBe(true);
  expect(reached.has("typescript")).toBe(false);
  expect(reached.has("@babel/parser")).toBe(false);
});

test("the checker does load it, so the walk can see it", () => {
  expect(
    packagesReached(join(workflow, "check-script.ts")).has("@babel/parser"),
  ).toBe(true);
});
