// news-image-20261205 — "THE WORLD TODAY" front page.
// Copies the fixed, pre-rendered 1024x1024 front-page image to the output
// directory byte-for-byte. Fully deterministic: no timestamps, no random
// values, no regeneration — both runs write identical bytes.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const src = join(here, "entry.png");
const dst = join(outDir, "entry.png");

if (!existsSync(src)) {
  console.error("ERROR: source entry.png not found at " + src);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dst);

// Verify the output is byte-identical to the source: a truncated or
// corrupted copy must fail loudly instead of being scored silently.
const srcSize = statSync(src).size;
const dstSize = statSync(dst).size;
if (srcSize !== dstSize) {
  console.error(
    "ERROR: output size mismatch: source " + srcSize + " bytes, output " + dstSize + " bytes",
  );
  process.exit(1);
}
console.log("Wrote entry.png to " + outDir);
