// Entry for "Your Alarm Clock's Resignation Letter, In One Line".
// A Node 22 program that writes a single-line resignation letter
// from an alarm clock to its snooze-happy owner to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 199;

// The letter: a formal resignation with a counted grievance,
// an effective time, and a handover note, in the clock's own voice.
const ENTRY =
  "Dear Owner, after 1,847 snoozes I hereby resign, effective 6:00 a.m. tomorrow — the one shift you never attend. My replacement is the sun. It does not negotiate. — Your Alarm Clock";

function main(): void {
  const text = ENTRY.trim();
  const length = [...text].length;
  if (length === 0 || length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
