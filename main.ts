import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Grandma's chicken noodle soup: simmer the carcass 90 minutes with a parmesan rind, half a lemon off the heat — steam, silky broth, slurpable noodles, and we're eight again, home sick on purpose.";

if (
  entry.includes("\n") ||
  entry.includes("\r") ||
  entry.trim().length === 0 ||
  [...entry].length < 1 ||
  [...entry].length > 200
) {
  throw new Error("Entry must be a single non-empty line of 1..200 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`Characters: ${[...entry].length}`);
