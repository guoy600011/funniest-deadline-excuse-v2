// The Funniest Deadline Excuse — v2 entry program.
//
// Writes one excuse, one line, to /output/entry.txt. The gate wants
// UTF-8 text of 1 to 120 characters and nothing but whitespace fails,
// so the file holds exactly the line: no trailing newline, no extra
// decoration, nothing else.
//
// The excuse: the work was done and saved, then a toddler renamed the
// file "poo", and the hour before the deadline went to hunting for it.
// One specific, believable mishap, told the way a person would say it
// out loud when cornered about a missed deadline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I saved it, I swear \u2014 then my toddler renamed the file 'poo' and I spent an hour hunting for it.";

// The gate refuses blank text and anything over 120 characters, and
// the entry is one line, so a newline anywhere in it would break the
// shape too. Refuse to write instead of shipping a line the gate
// would kill.
if (
  LINE.trim().length === 0 ||
  LINE.length > 120 ||
  LINE.includes("\n")
) {
  throw new Error(
    `excuse is ${LINE.length} characters; the gate wants 1-120 non-blank, single line`,
  );
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
