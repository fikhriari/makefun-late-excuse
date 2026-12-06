// Late-for-work excuse entry: writes this entrant's one-line excuse to /output/entry.txt.
// The excuse escalates on one detail (the cat), so the punchline lands before the sentence ends.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CAUSE = "my cat walked across the keyboard, filed my resignation";
const ESCALATION =
  "and HR accepted it before my coffee finished brewing.";
const LINE = `Late because ${CAUSE}, ${ESCALATION}`;

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), LINE);

console.log(`entry.txt written: ${LINE.length} characters`);