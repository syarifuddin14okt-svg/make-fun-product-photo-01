import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `FORMULA (swap PRODUCT+DETAIL only): "E-commerce photo, [PRODUCT: material+color+item], [DETAIL: visible selling feature], centered, fully visible, [BACKGROUND: seamless warm-white], [ANGLE: 45° three-quarter hero], [LENS: 85mm f/8, sharp], [LIGHTING: softbox top-left, bounce right, soft shadow], [STYLE: photorealistic catalog, true color, label legible], square, 15% margins, no text/hands/props/clutter/distortion."
EXAMPLE: "E-commerce photo, 30ml amber-glass serum dropper bottle, dropper raised, one droplet falling, centered, fully visible, seamless warm-white cyclorama, 45° three-quarter hero, 85mm f/8 sharp, softbox top-left, bounce right, soft shadow, photorealistic catalog, true color, label legible, square, 15% margins, no text/hands/props/clutter."`;

const chars = [...entry].length;
const words = entry.trim().split(/\s+/).length;
if (chars < 1 || chars > 780 || entry.trim().length === 0) {
  throw new Error(`entry.txt must be 1..780 chars, got ${chars}`);
}
if (words >= 120) {
  throw new Error(`entry must be under 120 words, got ${words}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
console.log(`Wrote ${outPath}: ${chars} chars, ${words} words`);
console.log(entry);
