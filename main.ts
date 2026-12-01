import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE_LINE =
  "I can't make the meeting - my cat sat on my keyboard, joined the wrong call, and got promoted, so now I'm double-booked and outranked.";

if (EXCUSE_LINE.length === 0 || EXCUSE_LINE.length > 140) {
  throw new Error(
    `Entry line must be 1-140 characters, got ${EXCUSE_LINE.length}.`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, EXCUSE_LINE, "utf8");
