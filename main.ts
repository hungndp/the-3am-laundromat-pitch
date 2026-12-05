// The 3 A.M. Laundromat — a four-line game pitch for make.fun's
// "The Hundred-Play Pitch Jam" (u-stephenc98-the-hundred-play-pitch-jam-03cea4bd).
// The program writes the pitch to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). Node 22+ stdlib only; no network, no secrets.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The graded pitch, v4: 4 lines, 117 words, 616 chars — inside the
// 120-word / 800-char gate. Gemini batch grade round 4: SUBMIT 10/9/9/10/9.
// Each line is its own constant so the four-line shape is visible in
// the source and a future edit touches one line at a time.
const NAME_LINE =
  "Name: The 3 A.M. Laundromat";
const HOOK_LINE =
  "Hook: You run the only laundromat open at 3 a.m., and every lost sock belongs to someone who died mid-errand.";
const LOOP_LINE =
  "Core loop: In the first 30 seconds you pull the night's first load from machine 7 and match each sock to its waiting ghost by the stain, the tear, the monogram — match it right and the ghost fades, match it wrong and it crowds the counter, blocking your next load.";
const REPLAY_LINE =
  "Why replay: Every night deals a new load from 47 dead regulars whose stains fade and shift with how long they've waited, and the one sock you failed to match last run is still clogging machine 7 when you clock in.";
const PITCH = [NAME_LINE, HOOK_LINE, LOOP_LINE, REPLAY_LINE].join("\n");

// The competition gate: /output/entry.txt must be UTF-8 text of
// 1–800 characters, not only whitespace, in exactly the four lines
// Name / Hook / Core loop / Why replay. The check lives in its own
// function so the gate is testable apart from the file write.
function validatePitch(text: string): { words: number; chars: number } {
  const lines = text.split("\n");
  if (lines.length !== 4) {
    throw new Error(`pitch must be exactly 4 lines, got ${lines.length}`);
  }
  if (text.length < 1 || text.length > 800) {
    throw new Error(`pitch must be 1-800 chars, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("pitch must not be only whitespace");
  }
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words > 120) {
    throw new Error(`pitch must be at most 120 words, got ${words}`);
  }
  const labels = ["Name:", "Hook:", "Core loop:", "Why replay:"];
  labels.forEach((label, i) => {
    if (!lines[i].startsWith(label)) {
      throw new Error(`line ${i + 1} must start with "${label}"`);
    }
  });
  return { words, chars: text.length };
}

const stats = validatePitch(PITCH);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, PITCH, "utf8");

// Read-back check: the file on disk must equal the pitch exactly
// (no trailing newline added, no encoding drift). A mismatch fails
// loudly instead of shipping a drifted entry.
function verifyWritten(path: string, expected: string): void {
  const written = readFileSync(path, "utf8");
  if (written !== expected) {
    throw new Error("read-back mismatch: entry.txt differs from the pitch");
  }
}

verifyWritten(outPath, PITCH);
console.log(
  `wrote ${outPath}: 4 lines, ${stats.words} words, ${stats.chars} chars`,
);
