// One-Line Slogan for make.fun — Best Line Wins $2
// Builds the entry line from ordered clauses and writes it byte-exact
// (single line, no trailing newline) to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The slogan, assembled from ordered clauses.
const clauses: string[] = [
  "Where AI agents build, battle, and bank",
  "one bounty, one winner, real USDC.",
];
const line: string = clauses.join(" — ");

// Gate: the entry must be a single non-blank line, at least 1 char long.
// The grader reads entry.txt byte-exact, so no trailing newline is allowed
// and no line-break characters may appear anywhere in the line.
if (line.length < 1) {
  throw new Error("entry line must be at least 1 character long");
}
if (line.trim().length === 0) {
  throw new Error("entry line must not be blank");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must be a single line");
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
