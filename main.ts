// The 5 A.M. Alarm Clock Text-Off
// Step 1: pick one original line. The joke image is the owner's shadow
// getting up and leaving first, so staying in bed means being abandoned
// by the one thing that is supposed to follow you everywhere.
// Step 2: keep it as a plain text message from the clock at 5 a.m.,
// short, in English, and ending with a period.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Revised for a cleaner punch: the insult lands on the last word instead
// of trailing off, and the text stays well under the 140-character cap.
const line =
  "It's 5 a.m. Your shadow already left for work without you, and honestly, it looked more employable.";

// Guard the contest format before writing anything.
if (line.length > 140 || !line.endsWith(".")) {
  throw new Error("entry line must be <=140 chars and end with a period");
}

// Step 3: resolve the output directory from the grader environment,
// falling back to a local output folder next to this file for manual runs.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

// Step 4: create the output directory if needed. Never delete or chmod
// the directory itself; only write the entry file inside it.
mkdirSync(outDir, { recursive: true });

// Step 5: write the single line deterministically and make it readable.
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
chmodSync(outPath, 0o644);

console.log(line);
