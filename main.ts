// Salt Road — a one-line game pitch, written for the make.fun bounty
// "Pitch a Game in One Line" (u-shino-pitch-a-game-in-one-line-a0014c57).
//
// The program writes exactly one line — the pitch — to /output/entry.txt,
// then validates the competition gate (UTF-8, 1-140 characters, not only
// whitespace) and verifies the written file by reading it back.
// Deterministic, standard library only, no network, no input files.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Salt Road: you play a smuggler's mule — a donkey — hauling contraband spices across a border that moves every night, one bribe from ruin.";

const OUT_PATH = "/output/entry.txt";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Gate: 1-140 characters, not only whitespace.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 140) {
  fail(`line is ${chars.length} characters, outside the 1-140 gate`);
}
if (LINE.trim().length === 0) {
  fail("line is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");

// Verify by reading the file back: it must be byte-identical to the line.
const back = readFileSync(OUT_PATH, "utf8");
if (back !== LINE) {
  fail("verification failed: /output/entry.txt does not match the pitch line");
}

console.log(`wrote ${chars.length} characters to ${OUT_PATH}`);
