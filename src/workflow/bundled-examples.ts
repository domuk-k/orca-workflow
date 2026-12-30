import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const modulePath = fileURLToPath(import.meta.url);
const root = join(
  dirname(modulePath),
  modulePath.endsWith(".ts") ? "../../examples" : "examples",
);

export const examples = [
  "code-review",
  "release-notes",
  "research-compare",
].map((name) => ({
  id: "example:/" + name + ".js",
  name,
  path: join(root, "workflows", name + ".js"),
}));
