// What You'd Do With Your Last $100 — entry program.
// Writes one line (219 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Stdlib only. Reads the output dir from the environment, never hardcodes it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'd spend my last $100 on a $42 train ticket home, $38 of groceries for my mother's kitchen, and $20 of phone credit to call the friend I still owe an apology — because the last money should buy people back, not things.";

// Validate the gate before writing: 1-280 chars, not only whitespace.
if (LINE.length < 1 || LINE.length > 280 || !LINE.trim()) {
  throw new Error(`entry length ${LINE.length} fails the 1-280 char gate`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.MAKEFUN_BOT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
