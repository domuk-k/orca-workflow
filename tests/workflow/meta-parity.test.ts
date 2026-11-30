import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { checkScript } from "../../src/workflow/check-script";
import { MetaRefused, readMeta } from "../../src/workflow/meta-literal";

// The host reads `meta` with a small literal reader; the checker reads it from the TypeScript
// syntax tree. Both must take the same files and see the same value.
const refused = "refused" as const;

function byHost(source: string): unknown {
  try {
    return readMeta(source).meta;
  } catch (error) {
    if (error instanceof MetaRefused) return refused;
    throw error;
  }
}

function byChecker(source: string): unknown {
  const report = checkScript(source, "t.js");
  const refusal = report.findings.some((f) =>
    ["parse", "meta-first", "meta-literal"].includes(f.rule),
  );
  return refusal ? refused : report.meta;
}

const file = (literal: string) => `export const meta = ${literal};\nreturn {};`;

const cases: [string, string, unknown][] = [
  [
    "nested objects and arrays",
    file('{ name: "t", x: { a: { b: [1, { c: null }, [true, false]] } } }'),
    { name: "t", x: { a: { b: [1, { c: null }, [true, false]] } } },
  ],
  [
    "each quote style and escapes",
    file(
      String.raw`{ name: 't', a: "d\"q", b: 'it\'s', c: ` +
        "`tpl $ {}`" +
        String.raw`, d: "\x41B\u{1F600}\n\t\\", e: "a\
b" }`,
    ),
    { name: "t", a: 'd"q', b: "it's", c: "tpl $ {}", d: "AB😀\n\t\\", e: "ab" },
  ],
  ["a template across lines", file("{ name: `a\r\nb` }"), { name: "a\nb" }],
  [
    "comments everywhere",
    `// lead\n/* block */ export /* a */ const meta /* b */ = { // c\n  name: /* d */ "t", /* e */\n} // f\nreturn {};`,
    { name: "t" },
  ],
  [
    "trailing commas",
    file('{ name: "t", a: [1, 2,], b: { c: 1, }, }'),
    { name: "t", a: [1, 2], b: { c: 1 } },
  ],
  [
    "numbers, negative ones included",
    file(
      '{ name: "t", n: -1, f: - 0.5, h: -0x10, o: 0o17, b: 0b11, e: 1e3, s: 1_000, d: .5, z: 0 }',
    ),
    {
      name: "t",
      n: -1,
      f: -0.5,
      h: -16,
      o: 15,
      b: 3,
      e: 1000,
      s: 1000,
      d: 0.5,
      z: 0,
    },
  ],
  [
    "identifier, string and number keys",
    file(
      `{ "name": "t", 'q': 1, 1: "one", 0x10: "hex", 1.50: "f", default: 2, true: 3, 한글: 4, $_: 5 }`,
    ),
    {
      name: "t",
      q: 1,
      "1": "one",
      "16": "hex",
      "1.5": "f",
      default: 2,
      true: 3,
      한글: 4,
      $_: 5,
    },
  ],
  [
    "no semicolon before the next statement",
    'export const meta = { name: "t" }\nconst x = 1;\nreturn {};',
    { name: "t" },
  ],
  ["an identifier", file("{ name: n }"), refused],
  ["a call", file("{ name: f() }"), refused],
  ["a spread", file('{ ...base, name: "t" }'), refused],
  ["a shorthand property", file("{ name }"), refused],
  ["a method", file('{ name: "t", m() {} }'), refused],
  ["a getter", file('{ get name() { return "t"; } }'), refused],
  ["a computed key", file('{ ["name"]: "t" }'), refused],
  ["a template with a substitution", file("{ name: `${x}` }"), refused],
  ["a regular expression", file('{ name: "t", r: /x/ }'), refused],
  ["undefined", file('{ name: "t", u: undefined }'), refused],
  ["NaN", file('{ name: "t", n: NaN }'), refused],
  ["Infinity", file('{ name: "t", n: -Infinity }'), refused],
  ["a plus sign", file('{ name: "t", n: +1 }'), refused],
  ["a negated string", file('{ name: "t", n: -"1" }'), refused],
  ["a double negation", file('{ name: "t", n: - -1 }'), refused],
  ["parentheses", file('{ name: ("t") }'), refused],
  ["a bigint", file('{ name: "t", n: 1n }'), refused],
  ["arithmetic", file('{ name: "t", n: 1 + 1 }'), refused],
  ["an array hole", file('{ name: "t", a: [1, , 2] }'), refused],
  ["a constructor", file("new Object()"), refused],
  ["a function", file('{ name: "t", f: () => 1 }'), refused],
  ["a member read after the literal", file('{ name: "t" }.name'), refused],
  [
    "a call continued on the next line",
    'export const meta = { name: "t" }\n(1);\nreturn {};',
    refused,
  ],
  ["a second declaration", file('{ name: "t" }, x = 1'), refused],
  ["meta as a later declaration", file('1, meta = { name: "t" }'), refused],
  [
    "meta not first",
    'const x = 1;\nexport const meta = { name: "t" };\nreturn {};',
    refused,
  ],
  [
    "let instead of const",
    'export let meta = { name: "t" };\nreturn {};',
    refused,
  ],
  ["no export", 'const meta = { name: "t" };\nreturn {};', refused],
  ["an octal escape", file(String.raw`{ name: "\1" }`), refused],
  ["a legacy octal number", file('{ name: "t", n: 010 }'), refused],
  ["an unterminated string", file('{ name: "t }'), refused],
];

describe("both readers agree on meta", () => {
  test.each(cases)("%s", (_, source, expected) => {
    expect({ host: byHost(source), checker: byChecker(source) }).toEqual({
      host: expected,
      checker: expected,
    });
  });

  test.each([
    "fixtures/workflows/reference-survey.js",
    "fixtures/workflows/harness-shorts.js",
    "fixtures/workflows/create-require.js",
  ])("%s", (path) => {
    const source = readFileSync(join(import.meta.dir, path), "utf8");
    const host = byHost(source);
    expect(host).toMatchObject({ name: expect.any(String) });
    expect(byChecker(source)).toEqual(host);
  });
});
