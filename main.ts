// The Funniest One-Line Excuse Your Cat Gave for Knocking It Over
//
// A small deterministic program for the make.fun program/v1 harness.
// It writes exactly one funny line — the excuse, in the cat's own
// unrepentant voice, for knocking the mug off the counter — to
// /output/entry.txt. The gate wants UTF-8 text of 1 to 280 characters
// on a single line, so the program checks its own line before writing
// and refuses to emit anything that would fail the gate.

import { mkdirSync, writeFileSync } from "node:fs";

// The excuse. Three slow pushes: the cat gave fair warning, watched
// the human fail to respond, and is blaming the human's sprint speed
// rather than its own paw. No remorse anywhere in it.
const excuse: string =
  "I nudged your mug off in three slow pushes, giving you every chance to catch it — next time sprint from the shower like I sprint from the vacuum.";

// Self-check against the gate: one line, non-empty, at most 280
// characters. Counting code points keeps the em dash honest.
const characters = [...excuse].length;
if (excuse.includes("\n") || characters < 1 || characters > 280) {
  throw new Error(`excuse fails the gate: ${characters} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
