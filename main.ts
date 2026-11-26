// The Battery's Last Text to Its Charger
// Writes one line of plain text (at most 200 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, standard library only. Deterministic: no clock, no randomness,
// no network, no file reads. The entry line is a fixed constant.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "hey, it's me. i've been at 1% since lunch. that's not a battery, " +
  "that's a personality trait. tell the group chat i died doing what i " +
  "loved: ignoring low power mode.";

// Gate self-check: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-200`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
