import {
  closeSync,
  constants,
  fstatSync,
  fsyncSync,
  openSync,
  readSync,
  renameSync,
  writeFileSync,
} from "node:fs";

export const maxDefinitionBytes = 256 * 1024;

/**
 * Opens `path` without following a symlink there. Undefined when it is not a regular file; else
 * its size, and its bytes when it is at most `max` bytes.
 */
export function readRegularFile(
  path: string,
  max: number,
): { size: number; bytes?: Buffer } | undefined {
  const file = openSync(
    path,
    constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK,
  );
  try {
    const stat = fstatSync(file);
    if (!stat.isFile()) return undefined;
    if (stat.size > max) return { size: stat.size };
    const bytes = Buffer.alloc(stat.size + 1);
    let count = 0;
    while (count < bytes.length) {
      const read = readSync(file, bytes, count, bytes.length - count, null);
      if (!read) break;
      count += read;
    }
    if (count !== stat.size) throw new Error(`${path} changed while read`);
    return { size: stat.size, bytes: bytes.subarray(0, count) };
  } finally {
    closeSync(file);
  }
}

/** Written whole or not at all: a reader never sees half a file under its real name. */
export function writeDurably(path: string, content: string | Buffer) {
  const temp = `${path}.partial`;
  const fd = openSync(temp, "w");
  try {
    writeFileSync(fd, content);
    fsyncSync(fd);
  } finally {
    closeSync(fd);
  }
  renameSync(temp, path);
}

/** Reads a regular file of at most `maxDefinitionBytes` without following a symlink at `path`. */
export function readWorkflowFile(path: string): string {
  const read = readRegularFile(path, maxDefinitionBytes);
  if (!read?.bytes) throw new Error("Invalid workflow definition file");
  return read.bytes.toString("utf8");
}
