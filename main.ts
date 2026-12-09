// Your Cat's One-Line Review of Your Life Choices.
// Writes one 113-character line — the cat's review of its human's
// life choices — to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
// Deterministic, standard library only, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Two stars. She cancelled date night 4 times to finish a deck, blamed me for the 2 a.m. zoomies. I was networking.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(
    `entry line is ${LINE.length} characters, outside the 1-199 gate`,
  );
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
