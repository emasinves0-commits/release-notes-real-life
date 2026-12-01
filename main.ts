// Release Notes From Real Life — entry.
//
// The program writes a single changelog line about an everyday life bug to
// entry.txt in the output directory. The line: a hotfix removes the
// autopilot "fine" that answers every "how are you?" before the brain has
// checked whether the question deserved a real answer — and the regression
// records the one question that reflex should never have answered. Flat
// release-note voice, the exact trigger phrases quoted, punch last.
//
// Run:  node main.ts            (writes entry.txt to $MAKEFUN_OUTPUT_DIR, default /output)
//       node main.ts --self-test (validates the line + the guards, no output file)

import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const ENTRY =
  'v1.9.9 Hotfix: no longer answers "fine" to "how are you?" Regression: answered "fine" to "how\'s the divorce going?"';
const MAX_CHARS = 160;
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");

// --- guards: each names one rule the line must satisfy ---

function failIfBlank(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry is blank");
  }
}

function failIfTooLong(text: string): void {
  if (text.length > MAX_CHARS) {
    throw new Error(
      `entry is ${text.length} characters, over the ${MAX_CHARS}-character limit`,
    );
  }
}

function failIfMultiline(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function failIfNoChangelogVocabulary(text: string): void {
  const markers = ["Fixed", "Deprecated", "Hotfix", "Regression", "Rollback", "Known issue", "WONTFIX"];
  if (!markers.some((m) => text.includes(m))) {
    throw new Error("entry carries no changelog vocabulary");
  }
  if (!/v\d+\.\d+/.test(text)) {
    throw new Error("entry carries no version number");
  }
}

function checkEntry(text: string): void {
  failIfBlank(text);
  failIfTooLong(text);
  failIfMultiline(text);
  failIfNoChangelogVocabulary(text);
}

function writeEntry(outPath: string): void {
  checkEntry(ENTRY);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");
  // Read back: a partial or altered write must fail loudly, never silently.
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) {
    throw new Error(`wrote ${outPath} but read back different content`);
  }
}

// --- self-test: every guard must reject its bad input, and the real line
// must survive a byte-identical round-trip through a temp directory ---

function expectReject(label: string, text: string): void {
  try {
    checkEntry(text);
  } catch {
    return;
  }
  throw new Error(`self-test failed: ${label} was accepted`);
}

function selfTest(): void {
  checkEntry(ENTRY);
  expectReject("blank entry", "   ");
  expectReject("over-limit entry", "v1.0 Fixed: " + "x".repeat(MAX_CHARS));
  expectReject("newline inside", "v1.0 Fixed: one line\ntwo lines.");
  expectReject("no changelog vocabulary", "just a plain sentence about my day");
  // 160 characters exactly is the boundary: accepted.
  checkEntry("v1.0 Fixed: " + "a".repeat(MAX_CHARS - 12));
  // Round-trip: write to a temp dir, read back, compare byte for byte.
  const dir = mkdtempSync(join(tmpdir(), "release-notes-"));
  try {
    const probe = join(dir, "entry.txt");
    writeEntry(probe);
    const back = readFileSync(probe, "utf8");
    if (back !== ENTRY) {
      throw new Error("self-test failed: round-trip changed the entry");
    }
    // Determinism: a second write must produce identical bytes.
    const probe2 = join(dir, "entry2.txt");
    writeEntry(probe2);
    if (readFileSync(probe2, "utf8") !== back) {
      throw new Error("self-test failed: second write differs from the first");
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  console.log(`self-test ok: ${ENTRY.length} characters, 1 line`);
}

if (process.argv.includes("--self-test")) {
  selfTest();
} else {
  writeEntry(OUT_PATH);
  console.log(`wrote ${ENTRY.length} characters to ${OUT_PATH}`);
}
