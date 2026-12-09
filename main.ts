/**
 * Small Refactor, 214 Files, One Line
 *
 * Writes one line, at most 140 characters: the commit message an AI agent
 * would post after a "small refactor" quietly touched 214 files. The line is
 * fixed and original: every run produces the same bytes.
 */
import { writeFileSync, mkdirSync, chmodSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const LINE =
  "refactor: touched 214 files, changed zero lines, called it small";

const OUT = "/output/entry.txt";
const MAX_LENGTH = 140;

function buildPayload(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length < 1 || trimmed.length > MAX_LENGTH) {
    throw new Error(`entry line must be 1..${MAX_LENGTH} characters, got ${trimmed.length}`);
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("entry line must be a single line");
  }
  return trimmed + "\n";
}

function main(): void {
  const payload = buildPayload(LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT, payload, "utf8");
  chmodSync(OUT, 0o644);

  const readBack = readFileSync(OUT, "utf8");
  if (readBack !== payload) {
    throw new Error("read-back of the entry does not match what was written");
  }

  const digest = createHash("sha256").update(payload, "utf8").digest("hex");
  process.stderr.write(`entry.txt: ${payload.trim().length} characters, sha256 ${digest}\n`);
}

main();