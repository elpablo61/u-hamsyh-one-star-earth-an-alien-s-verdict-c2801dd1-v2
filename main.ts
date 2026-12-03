import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry contract: writes a single UTF-8 file, entry.txt, containing the
// review text exactly as-is (no trailing newline in the file); the stdout
// echo adds one newline for readability only.

// One-star review of Earth, filed by a disappointed alien tourist.
// Two sentences, 152 characters — inside the kit's 1–250 character gate.
const ENTRY =
  "Your 'continental breakfast' in Dayton was one cold waffle under a heat lamp at 6:00, and I had flown four hundred light-years for it. Would not return.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (ENTRY.length === 0) throw new Error("entry must not be empty");
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
process.stdout.write(ENTRY + "\n");
