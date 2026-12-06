// One-Sentence Moon Restaurant Review — make.fun entry (program/v1).
// A restaurant review of the Moon, as if just eaten there: one sentence,
// at most 240 characters — a verdict, a complaint, the atmosphere, the
// bill. Writes the sentence to /output/entry.txt.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";

const ENTRY =
  "The Moon earns one star: the cheese course is just dust, the view is unbeatable, the service is 384,400 kilometres away, and the bill — one small step for mankind — still isn't worth it.";
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters, and
// the brief demands exactly one sentence reviewing the Moon as a restaurant.
// Refuse to write anything that does not meet both, instead of shipping a
// bad entry.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 240) {
  throw new Error(`Entry must be 1-240 characters, got ${chars}`);
}
const sentenceEnders = (ENTRY.match(/[.!?]/g) ?? []).length;
if (sentenceEnders !== 1 || !ENTRY.endsWith(".") || !/moon/i.test(ENTRY)) {
  throw new Error("Entry must be exactly one sentence reviewing the Moon");
}

// Clear previous outputs without ever removing /output itself.
for (const name of ["entry.txt"]) {
  try {
    rmSync(`${OUT_DIR}/${name}`, { force: true });
  } catch {
    // Nothing to clear; the write below creates the file.
  }
}
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");
console.log(`Wrote ${[...ENTRY].length} character(s) to ${OUT_FILE}`);
