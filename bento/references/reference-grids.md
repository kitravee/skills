# Reference grids

Measured from the three public showcase captures of the React Bits Pro bento-grid skill (2880×1800 PNGs, i.e. 1440×900 CSS at DPR 2; values below are CSS px). These are observations of the rendered result, not the licence-gated skill text. The product in the captures is a fictional GPS watch; only its structure carries over.

All three share: 1200px container (120px side gutters at 1440), 12 columns, 16px gap, 24px tile padding, 24px tile radius, column width 85.33px. Span widths: 3 → 288, 4 → 389.3, 5 → 490.7, 6 → 592.

## Hero: one headline over a five-tile summary

```
row 1 (216): [ lead 5×2 ] [ 4: figure + dot matrix ] [ 3: figure ]
row 2 (216): [ lead     ] [ 3: title + swatches + bleed ] [ 4: dark, title + chart ]
```

- **Page**: ground `#efefed`, tiles `#ffffff`, the dark tile `#141316`, ink `#050505`, muted `#4f4f4f`–`#545452`, accent `#ff591e`.
- **Header** 72px: logo left, centred nav, pill CTA right (44px tall, ~21px side padding, dark fill).
- **Headline row** (grid of 12, bottoms aligned): headline in columns 1–7, ~64px, line height 68px, two lines, ink, tight tracking. Lead paragraph and CTAs in columns 9–12: 18px/27px muted, 24px gap, then pill CTA plus a text link with a chevron, 25px apart. Header bottom to headline ~90px; headline row to grid 72px. Grid spans y 370–818, so the whole hero sits in one 900px viewport.
- **Lead tile** (5×2): full-bleed photograph; label (14px) and a two-line title (28px/32px) over the quiet sky at top-left.
- **Figure tile** (4): label; figure 72px with a 28px muted unit on the same baseline (figure baseline 156px below the tile top); caption 14px muted 20px under the baseline; a 3×7 matrix of 12px squares on a 16px pitch, bottom-right inside the padding, its bottom on the figure baseline, last square in the accent (21 squares = 21 days: the matrix is the figure drawn).
- **Figure tile** (3): label, figure and unit, caption. Baselines match the neighbouring figure tile exactly.
- **Swatch tile** (3): label, one-word title (~21px), four 28px circles 12px apart at bottom-left (the selected one ringed 2px at a 2px offset, its fill on the padding edge), and the product part in the accent bleeding off the bottom-right corner.
- **Dark tile** (4): label (white ~66%), one-line title (white ~21px), accent line chart bleeding off the left edge rising to a 10px end dot, a white readout (26px figure, small muted unit) 13px right of the dot, a dashed neutral threshold across the full width 150px below the tile top, and a right-aligned muted caption under it.

## Feature group: one lead and supporting tiles

```
row 1: [ lead 6×2: diagram ] [ 3×2: dark, device ] [ 3: stat ]
row 2: [ lead            ] [ dark           ] [ 3: spec list ]
row 3: [ 5: bars ] [ 3: stat ] [ 4: stat + segmented control ]
```

- Section header: headline (~48px, one line) at left, muted two-line lead in columns 9–12, tops aligned.
- **Lead**: a topographic map with an accent route; an inset panel 8px from the tile edges with radius 16 (the concentric ladder) holds two small figures and an elevation profile.
- **Dark tall tile**: a device face cropped by the tile's bottom and right edges, accent progress ring.
- **Spec list**: label, then three rows of name left and value right, hairlines between.
- **Bars**: label, two-line title, grey pill-topped bars with the last one in the accent and its value above it.
- **Segmented control** in the top-right of a stat tile (Run / Trail / Ultra), the selected segment dark.

## Specification group on a dark ground

```
row 1: [ 5×2: line drawing ] [ 3: stat ] [ 4×2: photograph ]
row 2: [ drawing          ] [ 3: stat + progress ] [ photo ]
row 3: [ 4: in-the-box list ] [ 5: quote, white tile ] [ 3: price, accent tile + CTA ]
```

- Ground near-black, tiles one step lighter; the quote tile is the one light tile (the inversion), the price tile the one accent fill.
- **Line drawing**: front and side views in thin white strokes with accent dimension lines and labels.
- **Progress stat**: figure, caption, then a thin accent progress bar on a muted track.
- **Quote**: large quoted sentence at top, attribution at the bottom (name in ink, role and figures muted).
- **Price tile**: label (ship date), two-line title, dark pill CTA at bottom-left.
