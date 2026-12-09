import { mkdirSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// --- text: the funniest lazy one-liner (94 chars, one sentence) ---
const TEXT =
  "My smartwatch filed a complaint: 4,000 steps a day, and 3,900 of them are trips to the fridge.";

// --- validate: gate rules for entry.txt ---
function countSentences(text: string): number {
  return text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
}

function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${text.length}`);
  }
  if (text.trim().length === 0) throw new Error("entry must not be only whitespace");
  if (text !== text.trim()) throw new Error("entry must not start or end with whitespace");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (countSentences(text) !== 1) {
    throw new Error("entry must be a single sentence");
  }
}

// --- build: the entry text is the constant, unchanged ---
const entry = TEXT;

// --- validate ---
validate(entry);

// --- write: to $OUTPUT_DIR/entry.txt (default /output), never deleting the dir ---
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
rmSync(target, { force: true });
writeFileSync(target, entry, "utf8");

// --- verify: read back and check byte-identical ---
const back = readFileSync(target, "utf8");
if (back !== entry) throw new Error("entry.txt does not match TEXT");
console.log(
  `wrote ${target}: ${entry.length} chars, ` +
    `${Buffer.byteLength(entry, "utf8")} bytes, ${countSentences(entry)} sentence`,
);
