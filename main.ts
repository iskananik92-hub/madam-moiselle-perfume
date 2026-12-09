// Madam Moiselle-inspired DIY perfume recipe entry.
// Writes the recipe to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Madam Moiselle DIY: 15 drops orange, 8 mandarin, 6 bergamot, 5 orange blossom, 6 rose, 5 jasmine, 3 ylang ylang, 3 mimosa, 4 patchouli, 3 vetiver, 2 vanilla, 2 tonka, 2 opoponax, 2 musk in 30ml alcohol. Rest 4 wks, shake often. Patch-test; no sun after citrus; skip broken skin.";

// Self-check the sealed scorer's gate: UTF-8 text of 1 to 280
// characters, not only whitespace. Fail loudly instead of writing
// an invalid entry.
if (RECIPE.length < 1 || RECIPE.length > 280 || !/\S/.test(RECIPE)) {
  throw new Error(
    `Recipe fails the 1-280 char gate (length ${RECIPE.length})`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote entry.txt (${RECIPE.length} chars) to ${outDir}`);
