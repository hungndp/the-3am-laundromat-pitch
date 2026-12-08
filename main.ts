// Machine 7 — four-line game pitch for make.fun's "The Hundred-Play Pitch Jam".
// Pitch v6 (2026-12-08 13:10 loop re-grade): retitled to the incident (Machine 7),
// hook reframed from lore to the active threat, replay scaling made mechanical
// (failed socks decay into identical rags). 581 chars / 111 words / 4 lines.
// Node 22+ stdlib only. Writes the pitch to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output), then reads it back to prove it landed byte-exact.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The four lines, in the comp's required order: Name / Hook / Core loop / Why replay.
const LINES = [
  "Name: Machine 7",
  "Hook: You run the only laundromat open at 3 a.m. for 47 dead regulars, and every ghost whose sock you mismatch slams a dryer door on your hand.",
  "Core loop: In the first 30 seconds you pull the load from machine 7 while its ghost rattles the drum\u2014match by stain, tear, monogram, and a wrong match slams the door on your hand, forcing you to sort one-handed while loads pile up.",
  "Why replay: Every night deals a new load from 47 dead regulars, and each sock you fail to match decays into an identical rag, so the rags pile up and your failed sock still clogs machine 7.",
];

const PITCH = LINES.join("\n");

// Gate from the comp's RULES.txt: 1-800 chars, <=120 words, exactly four lines,
// each labelled in order, no trailing newline.
const CHAR_LIMIT = 800;
const WORD_LIMIT = 120;
const LABELS = ["Name:", "Hook:", "Core loop:", "Why replay:"];

function fits(text: string): boolean {
  if (text.length < 1 || text.length > CHAR_LIMIT) return false;
  if (text.split(/\s+/).length > WORD_LIMIT) return false;
  const lines = text.split("\n");
  if (lines.length !== 4) return false;
  if (!lines.every((line, i) => line.startsWith(LABELS[i]))) return false;
  if (text.endsWith("\n")) return false;
  return text.trim().length > 0;
}

function place(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  return join(dir, "entry.txt");
}

function confirm(path: string, expected: string): void {
  const back = readFileSync(path, "utf-8");
  if (back !== expected) {
    throw new Error("read-back mismatch: entry.txt does not equal the pitch");
  }
  if (Buffer.byteLength(back, "utf-8") !== Buffer.byteLength(expected, "utf-8")) {
    throw new Error("read-back mismatch: byte length differs");
  }
}

function main(): void {
  if (!fits(PITCH)) {
    throw new Error(
      "pitch fails the gate (1-800 chars, <=120 words, 4 labelled lines, no trailing newline)",
    );
  }
  const out = place();
  writeFileSync(out, PITCH, "utf-8");
  confirm(out, PITCH);
  console.log(
    `wrote entry.txt: ${PITCH.length} chars, ${PITCH.split(/\s+/).length} words, 4 lines, no trailing newline`,
  );
}

main();
