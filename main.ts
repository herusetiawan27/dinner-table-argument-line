// The Dinner Table Argument Line — entry #67
// make.fun bounty: u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
// One plain-text sentence: an unpopular food opinion sharp enough to
// start an argument at any dinner table. Cap: 180 characters, one line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 180;
const MAX_WORDS = 35;

// The line itself: a guest could blurt this out mid-meal and the whole
// table would split — the cook's secret snack is better than the dinner
// everyone sat down for. Specific, visual, and recognisably true.

const LINE =
  "The best roast potato is the one stuck to the tray, and the cook eating it over the sink is having the real dinner.";

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim() !== line) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} characters, over the ${MAX_CHARS} cap`,
    );
  }
  const words = line.split(/\s+/).filter(Boolean).length;
  if (words > MAX_WORDS) {
    throw new Error(`entry is ${words} words, over the ~25-word brief`);
  }
  if (!line.endsWith(".")) {
    throw new Error("entry must be one complete sentence");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE + "\n", "utf8");
  // Read it back: the file on disk must hold exactly the line we validated.
  const roundTrip = readFileSync(outPath, "utf8").trimEnd();
  if (roundTrip !== LINE) {
    throw new Error("round-trip check failed: entry.txt does not match LINE");
  }
  console.log(`entry (${LINE.length} chars): ${LINE}`);
}

main();
