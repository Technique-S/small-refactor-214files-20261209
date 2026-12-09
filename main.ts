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

function main(): void {
  const line = LINE.trim();

  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry line must be 1..140 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry line must be a single line");
  }

  mkdirSync("/output", { recursive: true });
  const payload = line + "\n";
  writeFileSync(OUT, payload, "utf8");
  chmodSync(OUT, 0o644);

  const readBack = readFileSync(OUT, "utf8");
  if (readBack !== payload) {
    throw new Error("read-back of the entry does not match what was written");
  }

  const digest = createHash("sha256").update(payload, "utf8").digest("hex");
  process.stderr.write(`entry.txt: ${line.length} characters, sha256 ${digest}\n`);
}

main();