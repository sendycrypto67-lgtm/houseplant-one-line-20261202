// The Houseplant's Complaint, One Line — entry program.
//
// Writes the single text message a thirsty houseplant sends its owner
// after a week without water, to /output/entry.txt.
//
// The gate (sealed scorer): /output/entry.txt must be UTF-8 text of
// 1 to 140 characters, not only white space. The bounty also asks for
// a single line of at most 20 words. This program checks both before
// writing, so a bad line can never reach the judge. The output is a
// fixed string, so repeated runs write byte-identical files.
//
// Run: node main.ts  (grader runs Node 22.23.4; main.ts runs as-is)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: 97 characters, 18 words, one line.
// A deadpan accusation, not a cute plea: the plant has been eating its
// own dead leaves to stay alive, and answers the owner's "low
// maintenance" excuse with the driest word it knows — cannibalism.
const LINE =
  "I have eaten my own dead leaves to survive. You call that low maintenance. I call it cannibalism.";

const MAX_CHARS = 140;
const MAX_WORDS = 20;

function main(): void {
  const text = LINE.trim();

  // Single line: no line breaks, no stage directions, just the text.
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Gate: 1 to 140 characters of UTF-8 text, not only white space.
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  // Bounty rule: at most 20 words.
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length > MAX_WORDS) {
    throw new Error(`entry is ${words.length} words, must be at most ${MAX_WORDS}`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`${text.length} chars, ${words.length} words: ${text}`);
}

main();
