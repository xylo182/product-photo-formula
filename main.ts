// The Product Photo Prompt Formula
// Entry program (Node, standard library only): writes the approved
// slot-fill product-photo prompt formula plus its filled example to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY: string =
  'FORMULA: "Catalogue photo, [product] in [colour], standing upright on [reflective/matte surface], plain [white/brand-colour] backdrop, twin strip lights for clean edge highlights, straight-on angle at product height, 100mm macro lens, focus-stacked, every texture visible, colours calibrated, square crop with 15% margin, no props, no shadows crossing the label." EXAMPLE: "Catalogue photo, amber glass serum bottle with dropper cap, standing upright on matte white acrylic, plain white backdrop, twin strip lights for clean edge highlights, straight-on angle at product height, 100mm macro lens, focus-stacked, every texture visible, colours calibrated, square crop with 15% margin, no props, no shadows crossing the label."';

// Gate guard: the contest accepts 1-780 UTF-8 characters, under 120 words.
if (ENTRY.length < 1 || ENTRY.length > 780 || ENTRY.trim().split(/\s+/).length >= 120) {
  throw new Error(`entry out of gate: ${ENTRY.length} chars`);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
