# Tiles

## Kinds

| Kind | Holds | Notes |
|---|---|---|
| **Lead visual** | A photograph, product render, live shader or the hero UI, filling or bleeding the tile | Only on the lead tile. Copy sits over its quiet area at top-left. |
| **Figure** | One real number at 48–72px, unit beside it, one-line caption | The calm tile. Pin to the bottom; align baselines with a neighbouring figure. |
| **Figure drawn** | A figure plus a small diagram of the same quantity (21 squares for 21 days, equal bars for a flat cost) | Diagram bottom-right inside the padding, bottom on the figure baseline. |
| **Statement** | One sentence in large type, maybe one coloured glyph | For promises with no figure. |
| **Options** | Swatches, sizes or modes with one selected, plus the thing they change bleeding off a corner | Selected = ring 2px at 2px offset, or the dark segment. |
| **Chart** | One line or bar series with one accented point, a threshold, a readout | Line bleeds off an edge; readout beside the end point. |
| **List** | Three or four name/value rows with hairlines | Specs, "in the box", sensors. |
| **Component** | One real control or panel from the product at true size, cropped by the tile | Never a whole window in a small tile; window chrome at most once per grid. |
| **Quote** | A short quote at title size, attribution at the bottom | Good as the inverted tile. |
| **Price / CTA** | Label, short offer, the host's primary button | Good as the accent-filled tile; last in reading order. |
| **Photo** | A real, licensed photograph | Never a scene drawn in CSS or SVG standing in for a photo. Wide landscape shots belong in wide tiles; under a title in a tall tile they shrink to a strip. |

A five-tile hero usually wants: one lead visual, one or two figures, one options or chart tile, and the punctuation tile. Product UI is something a bento breaks up, not something it repeats: at most a third to half of tiles show UI.

## Tile anatomy

1. **Label**, top-left, 14px, sentence case, muted, the host's text face. Format "noun, qualifier" ("Battery, smartwatch mode") or a short name.
2. **Title** a few px under the label (about 4px), one to two lines: ~28px on the lead tile, ~20px on small tiles, the host's heading face. Or a **figure** pinned to the bottom (`margin-top: auto`) with its caption 12–20px below the baseline.
3. **Visual**, bleeding an edge or aligned to the copy gutter. Centre an object only as a deliberate composition with air on all sides.
4. Bottom padding equals the tile padding; nothing hugs the bottom edge except a bleed.

Copy is page type, never the 12px of UI shown inside the tile. Labels and captions may be muted only while they clear 4.5:1 on their tile; running text in a tile uses the ink. On an accent fill, muted opacity rarely clears it. White at 70% on `#1f5bff` is about 3.3:1, so use the fill's foreground at full strength.

## Bleeds and crops

- Crop at the tile: `overflow: hidden` on the tile, the visual positioned past the edge.
- Crop filler only: the action, payoff and every real word stay whole. A sliced button or chip is a fault.
- Cut shapes that still read when cut (a strap, a chart line, a row of bars, a device) by a third or more; a tiny sliver reads as a mistake.
- In narrow tiles, check the visual against the copy and other marks at every width; step a big glyph or object down a size in the narrowest two-column range rather than let it overlap. Size a row of repeated marks (bars, dots, matrix cells) to fit 240px, the inner width of a 288px tile.

## Radius

Nested corners are **concentric**: an inner corner shares its centre with the outer one, so the curves run parallel.

- **inner radius = outer radius − inset**, where the inset is the gap between the two edges at that corner. Apply it at every level: tile → panel → chip.
- Ladder for the 24px tile: inset 8 → 16; a 16px panel with 8px padding → 8. Inset 24 (the tile padding) → 0.
- When the result is under 6px, either cut the inset (8px padding instead of 16) so the inner radius stays readable, or use the host's smallest radius. Never a pill near a corner: a 16px pill 16px inside a 16px panel reads as a mismatch.
- It binds only elements whose corner sits within about two outer radii of an outer corner; an element away from every corner takes the host's radius.
- Host components (buttons, inputs) keep their shipped radius. That radius must not exceed what the ladder allows where they sit, which a small-radius button at the tile padding satisfies.
- Write radii as literal values (`rounded-[1rem]`), not the host's named steps: a design system can remap `rounded-2xl` to 8px, silently breaking the ladder.
- Exempt: marks (circles, 2px), and visuals that bleed past the tile edge, since the tile owns that crop.

## Grounds and colour

- Default: one tile surface on one ground, plus one punctuation tile. Expressive grids may use several grounds when their lightness makes a rhythm; neighbours still stay distinct.
- The inverted tile works in both modes with tokens: `background: var(--foreground); color: var(--background)` turns it dark on a light page and light on a dark page.
- A fixed-colour tile (photo, shader backdrop) stays the same in both modes; give its text fixed colours that clear contrast on that ground.
- Accent text that must stay readable in dark mode uses the host's text-safe accent (a link token), never the fill accent.
