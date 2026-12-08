// One sentence that makes a stranger smile.
// Writes exactly one sentence (118 characters) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "You look like the kind of person who still says thank you to the elevator, and the elevator has been telling everyone.";

function main(): void {
  if (SENTENCE.length < 1 || SENTENCE.length > 280) {
    throw new Error(`sentence must be 1-280 characters, got ${SENTENCE.length}`);
  }
  if (SENTENCE.trim().length === 0) {
    throw new Error("sentence must not be only whitespace");
  }
  if (SENTENCE.includes("\n") || SENTENCE.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (/https?:\/\//i.test(SENTENCE) || SENTENCE.includes("0x")) {
    throw new Error("entry must contain no links or wallet addresses");
  }
  const terminators = (SENTENCE.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !/[.!?]$/.test(SENTENCE)) {
    throw new Error("entry must be exactly one sentence");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", SENTENCE, "utf8");
}

main();
