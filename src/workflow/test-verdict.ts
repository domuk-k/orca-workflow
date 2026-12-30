import type { RunRecord } from "./record";
import type { Fixture } from "./replay-runner";

export type Expectation = Fixture["cases"][number]["expect"];

export function unmetExpectations(
  record: Pick<RunRecord, "state" | "files" | "failure">,
  expected: Expectation,
  contentOf: (name: string) => string,
): string[] {
  const ended = `${record.state}${record.failure ? `: ${record.failure}` : ""}`;
  if (expected?.fails !== undefined) {
    if (record.state === "failed" && record.failure?.includes(expected.fails))
      return [];
    return [
      `  expected the run to fail with "${expected.fails}", but it ${record.state === "passed" ? "passed" : `ended ${ended}`}`,
    ];
  }
  if (record.state !== "passed") return [`  run ended ${ended}`];
  return Object.entries(expected?.files ?? {}).flatMap(([name, wanted]) => {
    if (!record.files.includes(name))
      return [
        `  expected a result file ${name}, but the run wrote ${record.files.join(", ") || "none"}`,
      ];
    const content = contentOf(name);
    return wanted
      .filter((text) => !content.includes(text))
      .map(
        (text) => `  expected ${name} to contain "${text}", but it does not`,
      );
  });
}
