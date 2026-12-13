// One Line: The Funniest Excuse for Being Late.
// The excuse nobody dares say out loud: a wave returned to the wrong
// stranger, and the taxi ride taken purely to commit to the bit.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late — I waved back at a stranger who was waving at " +
  "the person behind me, so I had to hail a taxi and ride it " +
  "around the block to commit.";

const length = [...excuse].length;
if (length < 1 || length > 200) {
  throw new Error(`gate: entry.txt must be 1-200 characters, got ${length}`);
}
if (excuse !== excuse.trim() || excuse.includes("\n")) {
  throw new Error("excuse must be one trimmed line");
}
for (const required of ["waved back", "person behind me", "taxi", "to commit"]) {
  if (!excuse.includes(required)) {
    throw new Error(`excuse must keep its specifics: ${required}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one line`);
