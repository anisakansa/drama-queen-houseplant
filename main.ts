import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Drama Queen Houseplant — one line in the voice of a houseplant
// that has not been watered: betrayal, deadpan, one voice.
const entry =
  "You water the plastic plant by the door. The plastic one. I have watched this betrayal for a month and filed it under 'treason'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate: the entry must be 1-140 characters of non-whitespace text.
// Fail loudly instead of writing an entry the scorer would reject.
if (entry.length < 1 || entry.length > 140 || entry.trim().length === 0) {
  throw new Error(`entry length ${entry.length} is outside the 1-140 gate`);
}
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
