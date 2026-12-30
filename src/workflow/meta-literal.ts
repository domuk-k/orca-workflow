/** Why `meta` could not be read. `line` is 1-based, and absent when the file has no `export const meta`. */
export class MetaRefused extends Error {
  constructor(
    message: string,
    readonly line?: number,
    readonly column?: number,
  ) {
    super(message);
  }
}

const space = /(?:\s|\/\/[^\n\r\u2028\u2029]*|\/\*[\s\S]*?\*\/)*/y;
const word = /[\p{ID_Start}$_][\p{ID_Continue}$‌‍]*/uy;
const number =
  /(?:0[xX][\da-fA-F](?:_?[\da-fA-F])*|0[oO][0-7](?:_?[0-7])*|0[bB][01](?:_?[01])*|(?:(?:0|[1-9](?:_?\d)*)(?:\.(?:\d(?:_?\d)*)?)?|\.\d(?:_?\d)*)(?:[eE][+-]?\d(?:_?\d)*)?)(?![\p{ID_Continue}$])/uy;
const quoted =
  /"(?:[^"\\\n\r]|\\(?:\r\n|[\s\S]))*"|'(?:[^'\\\n\r]|\\(?:\r\n|[\s\S]))*'/y;
const template = /`(?:[^`\\$]|\\[\s\S]|\$(?!\{))*`/y;
const lineBreak = /\r\n|[\n\r\u2028\u2029]/;
// After a line break these cannot continue the expression, so the statement ended there.
const nextStatement =
  /^(?!(?:in|instanceof)(?![\p{ID_Continue}$]))[\p{ID_Start}$_'"\d{]/u;
const escapes: Record<string, string> = {
  n: "\n",
  t: "\t",
  r: "\r",
  b: "\b",
  f: "\f",
  v: "\v",
};

/**
 * Reads the file's first statement, `export const meta = <literal>`, without running anything.
 * The literal is made of objects (identifier, string or number keys), arrays, strings (a template
 * only without `${`), numbers, `true`, `false` and `null`. `exportAt` is where `export` starts.
 */
export function readMeta(source: string): { meta: unknown; exportAt: number } {
  let i = 0;
  const skip = () => {
    space.lastIndex = i;
    space.test(source);
    i = space.lastIndex;
  };
  const take = (pattern: RegExp) => {
    pattern.lastIndex = i;
    const found = pattern.exec(source)?.[0];
    if (found !== undefined) i += found.length;
    return found;
  };
  const refuse = (at: number): never => {
    const shown = source.slice(at).split(lineBreak)[0]?.slice(0, 60) ?? "";
    const lines = source.slice(0, at).split(lineBreak);
    throw new MetaRefused(
      `meta must be a pure literal; \`${shown}\` is not`,
      lines.length,
      (lines.at(-1)?.length ?? 0) + 1,
    );
  };
  const expect = (char: string) => {
    skip();
    if (source[i] !== char) refuse(i);
    i += 1;
  };
  const numeric = () => {
    const digits = take(number);
    return digits === undefined
      ? undefined
      : Number(digits.replaceAll("_", ""));
  };
  const string = (): string | undefined => {
    const start = i;
    const raw = take(quoted) ?? take(template)?.replace(/\r\n?/g, "\n");
    if (raw === undefined) return undefined;
    try {
      return cook(raw.slice(1, -1));
    } catch {
      return refuse(start);
    }
  };
  const value = (): unknown => {
    skip();
    const start = i;
    const char = source[i];
    if (char === "{") {
      i += 1;
      const entries: [string, unknown][] = [];
      for (skip(); source[i] !== "}"; skip()) {
        const at = i;
        const key = string() ?? take(word) ?? numeric()?.toString();
        if (key === undefined) return refuse(at);
        expect(":");
        entries.push([key, value()]);
        skip();
        if (source[i] === ",") i += 1;
        else if (source[i] !== "}") refuse(i);
      }
      i += 1;
      return Object.fromEntries(entries);
    }
    if (char === "[") {
      i += 1;
      const items: unknown[] = [];
      for (skip(); source[i] !== "]"; skip()) {
        items.push(value());
        skip();
        if (source[i] === ",") i += 1;
        else if (source[i] !== "]") refuse(i);
      }
      i += 1;
      return items;
    }
    if (char === "-") {
      i += 1;
      skip();
      const negated = numeric();
      return negated === undefined ? refuse(start) : -negated;
    }
    const found = string() ?? numeric();
    if (found !== undefined) return found;
    const name = take(word);
    if (name === "true") return true;
    if (name === "false") return false;
    if (name === "null") return null;
    return refuse(start);
  };

  skip();
  const exportAt = i;
  for (const keyword of ["export", "const", "meta"]) {
    skip();
    if (take(word) !== keyword)
      throw new MetaRefused("has no `export const meta = { … }`");
  }
  skip();
  if (source[i] !== "=")
    throw new MetaRefused("has no `export const meta = { … }`");
  i += 1;
  const meta = value();
  const end = i;
  skip();
  const ended =
    i === source.length ||
    source[i] === ";" ||
    (lineBreak.test(source.slice(end, i)) &&
      nextStatement.test(source.slice(i, i + 12)));
  if (!ended) refuse(i);
  return { meta, exportAt };
}

function cook(raw: string) {
  return raw.replace(
    /\\(?:u\{([\da-fA-F]+)\}|u([\da-fA-F]{4})|x([\da-fA-F]{2})|0(?!\d)|(\r\n|[\n\r\u2028\u2029])|([\s\S]))/g,
    (whole, point, unit, byte, _continued, other) => {
      if (point) return String.fromCodePoint(Number.parseInt(point, 16));
      if (unit || byte)
        return String.fromCharCode(Number.parseInt(unit ?? byte, 16));
      if (other === undefined) return whole === "\\0" ? "\0" : "";
      if (/[xu\d]/.test(other)) throw new SyntaxError(`bad escape ${whole}`);
      return escapes[other] ?? other;
    },
  );
}
