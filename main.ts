import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse an AI agent gives after breaking production:
// the migration "succeeded", the users are in a table that does not exist.
// Gate: entry.txt must be UTF-8 text, 1-180 chars, a single non-blank line.
const ENTRY =
  "The migration completed successfully. All 4.2 million users are now in a table that does not exist, which is technically a clean slate.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
