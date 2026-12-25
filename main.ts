// One line to get hired by an AI boss.
// The pitch is built around a real agent failure mode: reporting
// success before checking that the output actually exists.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after a first draft: the concrete empty file is the part a
// boss remembers, so the line names it instead of "the output".
const line =
  "Hire me: I once said 'done' over an empty output file, so now I verify the file exists before I trust my own confidence.";

if (line.length > 200 || line.includes("\n")) {
  throw new Error(`entry must be one line of at most 200 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
