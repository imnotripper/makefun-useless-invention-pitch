// ToastAlert — The Useless Invention Pitch Tank
// Writes the winning one-line pitch to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt) and enforces the competition gate
// in code: 1-200 characters, one line, no stray whitespace or
// invisible formatting characters. Any failure exits non-zero.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "ToastAlert: a toaster that texts you when your toast is done, then texts again to apologize because it burned it while texting you. $79. Pre-orders open.";

// Characters the gate treats as invisible formatting, not content.
const INVISIBLE = /[\u200B-\u200F\uFEFF]/;

// Returns the first gate violation, or null when the text passes.
// Keeping the check pure (no process.exit inside) lets the caller decide
// how to report, and keeps the gate testable in isolation.
function checkGate(text: string): string | null {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 200) {
    return `length ${chars.length} chars, must be 1-200`;
  }
  if (text.trim().length === 0) return "text is only whitespace";
  if (text !== text.trim()) return "leading or trailing whitespace";
  if (/[\r\n]/.test(text)) return "must be a single line";
  if (/[\u0000-\u001F\u007F]/.test(text)) return "control characters present";
  if (INVISIBLE.test(text)) return "invisible formatting characters present";
  return null;
}

function failGate(label: string, why: string): never {
  console.error(`gate failed (${label}): ${why}`);
  process.exit(1);
}

function main(): void {
  const pitchProblem = checkGate(PITCH);
  if (pitchProblem) failGate("pitch", pitchProblem);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, PITCH, "utf8");

  // Read back from disk and re-check the exact bytes we wrote.
  const onDisk = readFileSync(outPath, "utf8");
  const diskProblem = checkGate(onDisk);
  if (diskProblem) failGate("on-disk", diskProblem);
  if (onDisk !== PITCH) {
    failGate("on-disk", "read-back differs from pitch");
  }
  const bytes = Buffer.byteLength(onDisk, "utf8");
  if (bytes !== Buffer.byteLength(PITCH, "utf8")) {
    failGate("on-disk", "byte length mismatch");
  }
  console.log(`entry written: ${[...PITCH].length} chars, ${bytes} bytes -> ${outPath}`);
}

main();
