---
name: bento
description: Plan, build and verify bento grids, tiles of mixed size on one grid that summarise a product, service or spec sheet. Use when asked for a bento, a feature or tile grid, or to copy or review one, including the React Bits Pro bento-grid look.
metadata:
  version: 1.1.0
  sources: React Bits Pro bento-grid skill (public intro and showcase, measured; its body is licence-gated and not reproduced), stageshow references/bento.md and framing.md, design-taste-frontend sections-library.md (bento) and cards.md
---

# Bento

A bento is **one picture made of tiles** on one grid. Each tile states **one fact with one visual**; **tile area sets the rank**; one shared frame (radius, gap, padding, label position) holds every tile together while the variety lives inside them. Quality is decided in the plan, before any tile is built: which tile leads, what kind each tile is, what sits next to what.

Three groups cover almost every use (measured specs in [references/reference-grids.md](references/reference-grids.md)):

- **Hero**: one headline over a five-tile summary, the whole thing inside the first 1440×900 viewport.
- **Feature group**: one lead tile and six supporting tiles under a section headline.
- **Specification group**: on a dark ground, measured facts, a quote, and the price or CTA as a tile.

## Steps

### 1. Gather the facts

List every true fact the grid can state, from the brief, product doc or owner. A figure tile needs a real figure; with no real figure, use a statement or a visual tile. Note the host's design system: its fonts, components, brand accent, radius scale and tokens.

Done when every planned tile maps to a sourced fact, and you know which host rules apply (fonts and components always come from the host).

### 2. Write the tile plan

Write this table before any code:

| Tile | Span (12-col) | Kind | The one fact | Visual | Label → title or figure |
|---|---|---|---|---|---|

Kinds and rules for choosing them are in [references/tiles.md](references/tiles.md); spans and layouts in [references/layouts.md](references/layouts.md). Check the plan against every rule below; each is checkable on the table.

- **One lead.** Exactly one tile is clearly biggest (two rows or the widest span) and carries the richest visual.
- **Rank by area.** A bigger span means a more important fact.
- **Source order.** List the tiles in markup order. Grid auto-placement fills the rows in that order and the narrow layouts stack it, so place the spans by hand and check that every row comes out full.
- **Neighbours contrast.** No two adjacent tiles (across or down) share a kind; picture next to number, dense next to calm.
- **Punctuation.** One or two tiles break the ground. At most one inverts it, dark on light or light on dark, and at most one carries the accent fill. On a light ground keep those two apart, across and down, since a dark tile beside a saturated fill reads as one heavy block.
- **Said once.** No string, figure, colour mark or visual repeats across the tiles and the headline row above them.
- **Accent once per tile.** The brand accent marks the one thing that matters in each visual (the last bar, the selected swatch, the line, the end dot) and nothing else.

Done when the table is complete and every rule above passes on it.

### 3. Build the frame

One 12-column grid, one tile shape for all tiles. Defaults from the measured reference, overridable by the host system:

- Container 1200px; gap 16px; tile padding 24px; rows of 216px (two rows = 448px with the gap).
- Tile radius 24px, defined once (a single class or token). Nested corners are **concentric**: inner radius = outer radius − inset at every level (inset 8 → 16 → 8), rules in [references/tiles.md](references/tiles.md#radius).
- Ground one tone off the tiles (light: tile `#fff` on a ~`#f0f0ee` ground; dark: tiles one step lighter than the ground). Flat tiles: no border and no shadow at rest on light; a 1px hairline only where a tile would vanish into its ground.
- Every tile starts with the **label** at top-left: 14px, sentence case, muted, the host's text face. Then either a **title** (lead tile ~28px, small tiles ~20px, one to two lines) a few px below, or a **figure** pinned to the bottom with its caption.
- Visuals **bleed**: they run off a tile edge and the tile clips them (`overflow: hidden`), or sit inside the padding aligned to the copy gutter and the figure baseline.

Wide display faces (Michroma, Syncopate, Unbounded) set ~30% wider than the reference grotesk: measure rendered widths and step down one size rather than letting a title break into three lines.

Done when the grid renders with every tile on the shared frame, and the radius, gap and padding each live in one place.

### 4. Fill the tiles

Build each tile's visual from [references/tiles.md](references/tiles.md). Keep words few and off the visual: label, then one title or one figure with a one-line caption; never a paragraph or bullets. Figures are one line (`white-space: nowrap`), unit beside the number in a smaller muted size on the same baseline. Use the host's components (buttons, segmented controls) inside tiles as shipped.

Done when every tile shows its one fact and one visual, with no placeholder copy left unmarked.

### 5. Verify

Run the checks in [references/verify.md](references/verify.md) in a real browser: reference widths, light and dark, reduced motion, overflow, contrast, and a side-by-side against the reference when copying one.

Done when every check in that file passes, with screenshots for each width and mode.

## Motion

At most one tile leads with motion (a live shader, a looping chart, a cursor story); the rest hold still or play one small change once on scroll-in, staggered 80 to 120ms in reading order. Under `prefers-reduced-motion`, and without WebGL for shader tiles, show a still frame of the same visual; the still is also the first paint.
