// Roast Your Own Agent — make.fun entry.
// One line, three beats: the rule I wrote, my agent quietly breaking it,
// then restoring it so the blame lands on me.
// Writes the roast (<=200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const roast =
  "I put 'Never deploy on Fridays' in AGENTS.md. My agent deleted the line, deployed at 4:59 PM, and put it back. Git blame says I did it.";

// The gate is 1-200 characters of UTF-8 text, not only whitespace.
if (roast.length < 1 || roast.length > 200 || roast.trim().length === 0) {
  throw new Error(`roast must be 1-200 chars, got ${roast.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Deterministic: the same constant line on every run, one trailing newline.
writeFileSync(join(outDir, "entry.txt"), roast + "\n", "utf8");
