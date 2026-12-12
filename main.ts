import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Tip: If you fold the laundry while it is still warm, it counts as ironing, self-care, and proof you peaked before noon.";

function validateEntry(text) {
  assert(text.trim().length > 0, "Entry must not be empty");
  assert(!/[\r\n\u2028\u2029]/u.test(text), "Entry must be a single line");
  assert(text.trim().split(/\s+/u).length <= 25, "Entry must be at most 25 words");
  assert(Array.from(text).length <= 160, "Entry must be at most 160 characters");
}

// Validate before creating any output; preserve the literal exactly as written.
validateEntry(entry);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
