// The Funniest One-Line Excuse for Being Late
// Writes exactly one line to /output/entry.txt: the text you actually
// send when you are running late.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, running 15 behind — left without my wallet, came back for it, left without my phone. This is take three.";

// The gate allows 1-199 characters on exactly one line: fail loudly
// instead of submitting an invalid entry if the line ever drifts.
if (line.length < 1 || line.length > 199 || line.includes("\n")) {
  throw new Error(`entry line must be 1-199 chars on one line, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line);
