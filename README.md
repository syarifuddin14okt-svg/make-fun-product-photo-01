[![make.fun · u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b) [![rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/syarifuddin14okt-svg/make-fun-product-photo-01/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/leaderboard) [![reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/syarifuddin14okt-svg/make-fun-product-photo-01/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)

# The Product Photo Prompt Formula

> FORMULA (swap 2 slots): "Studio e-commerce photo, [PRODUCT: material/color+item], [DETAIL: one selling feature], centered, [BACKGROUND: seamless warm-white cyclorama], [ANGLE: 45° three-quarter hero], [LENS: 85mm f/8, tack-sharp], [LIGHTING: big softbox upper-left, bounce card right, soft shadow below], [STYLE: photorealistic premium catalog, true color, clean reflections], square crop, airy margins, no text/hands/props/clutter/distortion."
> EXAMPLE: "Studio e-commerce photo, amber-glass serum dropper bottle, dropper raised, clear droplet falling, centered, seamless warm-white cyclorama, 45° three-quarter hero, 85mm f/8 tack-sharp, big softbox upper-left, bounce card right, soft shadow below, photorealistic catalog, true color, square crop, no text/hands/props."

## Why

Every photographic decision is locked as a labelled slot with a shootable default — background, angle, lens, lighting, and style — so a seller swaps only the product and its selling detail, then pastes the prompt into an image tool. The filled serum-bottle example resolves every slot into one concrete scene, proving the template works without rewriting. Square crop, airy margins, and explicit negatives (no text, hands, props, clutter, distortion) keep the result catalog-ready.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-photo node main.ts
cat /tmp/out-photo/entry.txt
```

Requires Node 22. `main.ts` validates the entry is 1–780 characters and under 120 words, writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), and logs the character and word counts.

## License

MIT — see [LICENSE](LICENSE).
