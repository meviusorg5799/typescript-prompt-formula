import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Writes the reusable one-shot TypeScript prompt formula to the
// make.fun output location: $MAKEFUN_OUTPUT_DIR/entry.txt, else
// /output/entry.txt. The formula itself lives in entry.txt next to
// this script; paths are resolved relative to this file, never from
// the process working directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(scriptDir, "entry.txt"), join(outDir, "entry.txt"));
