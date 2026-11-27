// Invent a Word We Need — entry program.
// Writes one coined word and its one-line definition to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "procrasticlean (n.) \u2014 cleaning the whole house to avoid the one task you actually have to do.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
