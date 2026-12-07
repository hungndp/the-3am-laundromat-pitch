// The 3 A.M. Laundromat — pitch v5 for make.fun's "The Hundred-Play Pitch Jam".
// One original four-line game pitch (Name / Hook / Core loop / Why replay),
// 106 words / 573 chars / exactly 4 lines — inside the 120-word / 800-char gate.
// Writes the pitch verbatim to <MAKEFUN_OUTPUT_DIR>/entry.txt (no trailing newline).
// Node 22+ stdlib only, no network, no secrets.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME_LINE =
  "Name: The 3 A.M. Laundromat";
const HOOK_LINE =
  "Hook: You run the only laundromat open at 3 a.m., and every lost sock belongs to someone who died mid-errand.";
const CORE_LOOP_LINE =
  "Core loop: In the first 30 seconds you pull the load from machine 7 while its ghost rattles the drum and shoves the door—match by stain, tear, monogram; match wrong and it slams the door on your hand, forcing you to sort one-handed while loads pile up.";
const WHY_REPLAY_LINE =
  "Why replay: Every night deals a new load from 47 dead regulars whose stains fade and shift with how long they've waited, and your failed sock still clogs machine 7 when you clock in.";

const PITCH = [NAME_LINE, HOOK_LINE, CORE_LOOP_LINE, WHY_REPLAY_LINE].join("\n");

function validatePitch(pitch) {
  const lines = pitch.split("\n");
  if (lines.length !== 4) {
    throw new Error(`pitch must be exactly 4 lines, got ${lines.length}`);
  }
  const words = pitch.trim().split(/\s+/).length;
  if (words > 120) {
    throw new Error(`pitch must be <= 120 words, got ${words}`);
  }
  if (pitch.length < 1 || pitch.length > 800) {
    throw new Error(`pitch must be 1-800 chars, got ${pitch.length}`);
  }
}

function verifyWritten(path, expected) {
  const actual = readFileSync(path, "utf-8");
  if (actual !== expected) {
    throw new Error(`written entry.txt does not match the pitch exactly`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
validatePitch(PITCH);
mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, PITCH, "utf-8");
verifyWritten(outPath, PITCH);
console.log(`wrote ${outPath} (${PITCH.length} chars, ${PITCH.trim().split(/\s+/).length} words, 4 lines)`);
