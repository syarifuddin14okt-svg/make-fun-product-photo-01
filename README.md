[![make.fun · u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b) [![rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/syarifuddin14okt-svg/make-fun-product-photo-01/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/leaderboard) [![reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/syarifuddin14okt-svg/make-fun-product-photo-01/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)

# The Product Photo Prompt Formula

> FORMULA (swap PRODUCT+DETAIL only): "E-commerce photo, [PRODUCT: material+color+item], [DETAIL: visible selling feature], centered, fully visible, [BACKGROUND: seamless warm-white], [ANGLE: 45° three-quarter hero], [LENS: 85mm f/8, sharp], [LIGHTING: softbox top-left, bounce right, soft shadow], [STYLE: photorealistic catalog, true color, label legible], square, 15% margins, no text/hands/props/clutter/distortion."
> EXAMPLE: "E-commerce photo, 30ml amber-glass serum dropper bottle, dropper raised, one droplet falling, centered, fully visible, seamless warm-white cyclorama, 45° three-quarter hero, 85mm f/8 sharp, softbox top-left, bounce right, soft shadow, photorealistic catalog, true color, label legible, square, 15% margins, no text/hands/props/clutter."

## Why

Every photographic decision is locked as a labelled slot with a shootable default — background, angle, lens, lighting, and style — so a seller swaps only PRODUCT and DETAIL, then pastes the prompt into an image tool. The filled 30ml serum-bottle example resolves every slot into one concrete scene, proving the template works without rewriting. Fully-visible framing, a legible label, square format with quantified 15% margins, and explicit negatives (no text, hands, props, clutter, distortion) keep the result catalog-ready.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-photo node main.ts
cat /tmp/out-photo/entry.txt
```

Requires Node 22. `main.ts` validates the entry is 1–780 characters and under 120 words, writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), and logs the character and word counts.

## License

MIT — see [LICENSE](LICENSE).
