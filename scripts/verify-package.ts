import { lstatSync, readdirSync, readFileSync } from "node:fs";
import { extname, join, relative, resolve, sep } from "node:path";
import { z } from "zod";

const MiB = 1024 * 1024;
const ignoredDirectories = new Set([".orca", ".git", "node_modules"]);
const transpiledExtensions = new Set([".ts", ".tsx", ".mts", ".jsx"]);
const contribution = z.object({ entry: z.string() });
const packageManifest = z.object({
  main: z.string().optional(),
  contributes: z
    .object({
      panels: z.array(contribution).optional(),
      customEditors: z.array(contribution).optional(),
    })
    .optional(),
});

// Orca authoring limits; this supplements, rather than replaces, plugin validate.
export function verifyPluginPackage(directory: string) {
  const root = resolve(directory);
  const files: { path: string; bytes: number }[] = [];
  let bytes = 0;
  function visit(folder: string) {
    for (const name of readdirSync(folder).sort()) {
      const path = join(folder, name);
      const stat = lstatSync(path);
      if (stat.isDirectory() && ignoredDirectories.has(name)) continue;
      if (stat.isDirectory()) {
        visit(path);
        continue;
      }
      if (!stat.isFile())
        throw new Error(`Package requires regular files: ${path}`);
      const localPath = relative(root, path).split(sep).join("/");
      files.push({ path: localPath, bytes: stat.size });
      bytes += stat.size;
      if (files.length > 2000) throw new Error("Plugin exceeds 2000 files");
      if (bytes > 50 * MiB) throw new Error("Plugin exceeds 50 MiB");
      if (transpiledExtensions.has(extname(name)) && stat.size > MiB)
        throw new Error(`Transpiled source exceeds 1 MiB: ${localPath}`);
    }
  }
  visit(root);
  const manifest = packageManifest.parse(
    JSON.parse(readFileSync(join(root, "orca-plugin.json"), "utf8")),
  );
  const frames = [
    ...(manifest.contributes?.panels ?? []),
    ...(manifest.contributes?.customEditors ?? []),
  ];
  const entries = frames.map(({ entry }) => {
    const file = files.find(
      (file) => resolve(root, file.path) === resolve(root, entry),
    );
    if (!file)
      throw new Error(`Missing or out-of-package frame entry: ${entry}`);
    if (file.bytes > 10 * MiB)
      throw new Error(`Frame entry exceeds 10 MiB: ${entry}`);
    return file;
  });
  if (
    manifest.main &&
    !files.some(
      (file) => resolve(root, file.path) === resolve(root, manifest.main ?? ""),
    )
  )
    throw new Error(`Missing or out-of-package worker entry: ${manifest.main}`);
  return { files, bytes, entries };
}

if (import.meta.main) {
  const report = verifyPluginPackage(process.argv[2] ?? "plugin");
  console.log(
    JSON.stringify({
      files: report.files.length,
      bytes: report.bytes,
      entries: report.entries,
    }),
  );
}
