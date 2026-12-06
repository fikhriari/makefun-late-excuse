// Late-for-work excuse entry: writes this entrant's one-line excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Late because my cat walked across the keyboard, filed my resignation, and HR accepted it before my coffee finished brewing.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), LINE);

console.log(`entry.txt written: ${LINE.length} characters`);