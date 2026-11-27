// Invent a Word We Need — entry program.
// Writes one coined word and its one-line definition to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// "deep-cleaning" sharpens the joke: the avoidance is not a quick tidy but
// a full deep-clean, which is exactly how far the procrastination goes.
const ENTRY =
  "procrasticlean (n.) \u2014 deep-cleaning the whole house to avoid the one task you actually have to do.";

// Gate: the entry must be 1–140 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 140 || !ENTRY.trim()) {
  throw new Error(
    `entry must be 1-140 non-blank characters, got ${ENTRY.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
