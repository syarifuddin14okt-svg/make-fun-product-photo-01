import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `FORMULA (swap 2 slots): "Studio e-commerce photo, [PRODUCT: material/color+item], [DETAIL: one selling feature], centered, [BACKGROUND: seamless warm-white cyclorama], [ANGLE: 45° three-quarter hero], [LENS: 85mm f/8, tack-sharp], [LIGHTING: big softbox upper-left, bounce card right, soft shadow below], [STYLE: photorealistic premium catalog, true color, clean reflections], square crop, airy margins, no text/hands/props/clutter/distortion."
EXAMPLE: "Studio e-commerce photo, amber-glass serum dropper bottle, dropper raised, clear droplet falling, centered, seamless warm-white cyclorama, 45° three-quarter hero, 85mm f/8 tack-sharp, big softbox upper-left, bounce card right, soft shadow below, photorealistic catalog, true color, square crop, no text/hands/props."`;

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
