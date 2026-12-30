import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import { dirname, resolve } from "node:path";
import { z } from "zod";
import { examples } from "../src/workflow/bundled-examples";
import { verifyPluginPackage } from "./verify-package";

execFileSync(
  process.env.ORCA_CLI_COMMAND || "orca",
  ["plugin", "types", "plugin", "--json"],
  { stdio: "pipe" },
);
rmSync("plugin/dist", { recursive: true, force: true });
mkdirSync("plugin/dist", { recursive: true });
const shadcn = z
  .object({
    files: z.array(
      z.object({
        snapshot: z.string(),
        jsonSha256: z.string(),
        sourceSha256: z.string(),
        adaptedPath: z.string(),
        adaptedSha256: z.string(),
      }),
    ),
  })
  .parse(JSON.parse(readFileSync("plugin/vendor/shadcn/SOURCE.json", "utf8")));
function verifyHash(path: string, expected: string) {
  if (
    new Bun.CryptoHasher("sha256").update(readFileSync(path)).digest("hex") !==
    expected
  )
    throw new Error(`Vendored asset changed: ${path}`);
}
const plainAgentUi = z
  .object({
    files: z.array(z.object({ path: z.string(), sha256: z.string() })),
  })
  .parse(
    JSON.parse(
      readFileSync("plugin/vendor/plain-agent-ui/SOURCE.json", "utf8"),
    ),
  );
for (const file of plainAgentUi.files)
  verifyHash(`plugin/vendor/plain-agent-ui/${file.path}`, file.sha256);
for (const file of shadcn.files) {
  const path = `plugin/vendor/shadcn/${file.snapshot}`;
  verifyHash(path, file.jsonSha256);
  const registry = z
    .object({ files: z.array(z.object({ content: z.string() })) })
    .parse(JSON.parse(readFileSync(path, "utf8")));
  const original = registry.files[0]?.content;
  if (
    !original ||
    new Bun.CryptoHasher("sha256").update(original).digest("hex") !==
      file.sourceSha256
  )
    throw new Error(`Registry source changed: ${path}`);
  verifyHash(`plugin/vendor/shadcn/${file.adaptedPath}`, file.adaptedSha256);
}
const font = z
  .object({
    fontSha256: z.string(),
    license: z.string(),
    licenseSha256: z.string(),
  })
  .parse(
    JSON.parse(
      readFileSync("plugin/assets/fonts/font-provenance.json", "utf8"),
    ),
  );
verifyHash("plugin/assets/fonts/Geist-Variable.woff2", font.fontSha256);
verifyHash(`plugin/assets/fonts/${font.license}`, font.licenseSha256);
execFileSync(
  process.execPath,
  [
    "x",
    "--no-install",
    "@tailwindcss/cli",
    "-i",
    "plugin/src/panel.css",
    "-o",
    "plugin/dist/panel.css",
    "--minify",
  ],
  { stdio: "inherit" },
);
for (const config of [
  // The worker and the CLI share their code. Splitting keeps the checker, which carries the
  // Babel parser, in a chunk of its own that only a definition or a check loads.
  {
    entrypoints: ["plugin/src/worker.ts", "src/cli/main.ts"],
    outdir: "plugin/dist",
    naming: { entry: "[name].js", chunk: "chunk-[hash].mjs" },
    splitting: true,
    target: "node",
  },
  {
    entrypoints: ["plugin/src/entry.tsx"],
    outdir: "plugin/dist",
    naming: "panel.js",
    target: "browser",
  },
] satisfies Parameters<typeof Bun.build>[0][]) {
  const output = await Bun.build({
    ...config,
    external: ["orca", "orca/*"],
    minify: true,
    define: { "process.env.NODE_ENV": JSON.stringify("production") },
    tsconfig: resolve("tsconfig.json"),
  });
  if (!output.success)
    throw new AggregateError(output.logs, "The bundle could not be built.");
}
// `.mjs`, so Node runs it as a module wherever the plugin is installed.
renameSync("plugin/dist/main.js", "plugin/dist/cli.mjs");
// The bundler writes a CommonJS dependency's `__dirname` in as the builder's absolute path. The
// bundle never reads files beside those modules, so the path only tells where it was built: it is
// replaced, and a build that still names the builder's home folder fails.
for (const name of readdirSync("plugin/dist")) {
  if (!/\.m?js$/.test(name)) continue;
  const file = `plugin/dist/${name}`;
  const text = readFileSync(file, "utf8");
  const scrubbed = text.replaceAll(resolve("."), "/orca-workflow");
  if (scrubbed.includes(homedir()))
    throw new Error(`${file} names the builder's home folder.`);
  if (scrubbed !== text) writeFileSync(file, scrubbed);
}
const listing = ["cover", "progress", "timeline", "result", "authoring"].map(
  (name) => "listing/" + name + ".webp",
);
mkdirSync("plugin/dist/listing", { recursive: true });
for (const file of listing)
  copyFileSync("plugin/assets/" + file, "plugin/dist/" + file);

for (const { name } of examples) {
  for (const file of [`workflows/${name}.js`, `tests/${name}.json`]) {
    const dest = "plugin/dist/examples/" + file;
    mkdirSync(dirname(dest), { recursive: true });
    copyFileSync("examples/" + file, dest);
  }
}
mkdirSync("plugin/dist/fonts", { recursive: true });
for (const file of [
  "Geist-Variable.woff2",
  "GEIST-LICENSE.txt",
  "font-provenance.json",
])
  copyFileSync(`plugin/assets/fonts/${file}`, `plugin/dist/fonts/${file}`);
copyFileSync("plugin/vendor/shadcn/LICENSE", "plugin/dist/SHADCN-LICENSE.txt");
copyFileSync(
  "plugin/vendor/shadcn/SOURCE.json",
  "plugin/dist/SHADCN-SOURCE.json",
);
copyFileSync("plugin/src/panel.html", "plugin/dist/panel.html");
copyFileSync(
  "plugin/vendor/plain-agent-ui/LICENSE",
  "plugin/dist/PLAIN-AGENT-UI-LICENSE.txt",
);
const notices = [
  "react",
  "react-dom",
  "scheduler",
  "cn",
  "tailwindcss",
  "@base-ui/react",
  "@base-ui/utils",
  "@babel/parser",
  "@babel/runtime",
  "zod",
  "@floating-ui/react-dom",
  "@floating-ui/dom",
  "@floating-ui/core",
  "@floating-ui/utils",
  "use-sync-external-store",
  "reselect",
  "class-variance-authority",
  "clsx",
  "lucide-react",
].map((name) => {
  const info = JSON.parse(
    readFileSync(`node_modules/${name}/package.json`, "utf8"),
  );
  return `${name}@${info.version}\n\n${readFileSync(`node_modules/${name}/${name === "clsx" ? "license" : "LICENSE"}`, "utf8")}`;
});
writeFileSync("plugin/dist/THIRD-PARTY-LICENSES.txt", notices.join("\n\n"));
const report = verifyPluginPackage("plugin");
const expectedDistFiles = [
  "PLAIN-AGENT-UI-LICENSE.txt",
  "SHADCN-LICENSE.txt",
  "SHADCN-SOURCE.json",
  "THIRD-PARTY-LICENSES.txt",
  "cli.mjs",
  ...examples.flatMap(({ name }) => [
    `examples/workflows/${name}.js`,
    `examples/tests/${name}.json`,
  ]),
  ...listing,
  "fonts/GEIST-LICENSE.txt",
  "fonts/Geist-Variable.woff2",
  "fonts/font-provenance.json",
  "panel.css",
  "panel.html",
  "panel.js",
  "worker.js",
]
  .map((path) => `dist/${path}`)
  .sort();
const actualDistFiles = report.files
  .filter(
    (file) =>
      file.path.startsWith("dist/") &&
      !/^dist\/chunk-[a-z0-9]+\.mjs$/.test(file.path),
  )
  .map((file) => file.path)
  .sort();
if (JSON.stringify(actualDistFiles) !== JSON.stringify(expectedDistFiles))
  throw new Error(
    `Unexpected plugin/dist inventory: ${actualDistFiles.join(", ")}`,
  );
console.log(
  JSON.stringify({
    pluginPackage: {
      files: report.files.length,
      bytes: report.bytes,
      entries: report.entries,
      overOneMiB: report.files.filter((file) => file.bytes > 1024 * 1024),
    },
  }),
);
