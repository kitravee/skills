# Layouts

All on one 12-column grid with fixed row heights at the widest breakpoint (`grid-template-rows: repeat(n, 13.5rem)` for the reference 216px rows).

| Layout | Spans at 1440 | Use for |
|---|---|---|
| **Hero five** | lead 5×2 · row 1: 4 + 3 · row 2: 3 + 4 | A hero summary; the 4/3 then 3/4 swap makes a diagonal rhythm |
| **Feature seven** | lead 6×2 · tall 3×2 · two 3s stacked · row 3: 5 + 3 + 4 | A feature group with one lead |
| **Spec seven** | 5×2 · 3 · 4×2 · 3 · row 3: 4 + 5 + 3 | A spec sheet on a dark ground, price last |
| **Wide and four** | row 1: 8 + 4 · row 2: 4 + 4 + 4 | One main feature, four small ones |
| **Big square** | 6×2 lead, small tiles round it | Many items, one flagship |
| **Ruled** | Cells divided by hairlines inside a single rounded frame; spans vary, no gutters | Docs, API references and other technical pages |

Spans are listed in source order. Every row is full: the spans in a row add to 12. Tiles in a row share one height.

## Headline row

Above a hero or group: headline at left (columns 1–7 or 1–8), lead paragraph and actions at right (columns 9–12, starting on the same line as a tile edge below), on one 12-column grid. Bottoms aligned for a hero with CTAs, tops aligned for a section header. Hold a required headline wording and line break; if the host's display face is too wide for the reference size, keep the proportions (headline left, lead right, grid in the first viewport) and size the headline to its columns.

## Responsive

Design each breakpoint on its own terms:

- **≥1280**: the full 12-column layout with fixed rows.
- **640–1279**: two columns; the lead spans both (min-height ~28rem); the rest pair up in source order. An odd count after the lead needs one tile spanning both columns, placed after an even number of single tiles, or a tile sits alone in its row. Tiles are narrowest (~288px) between 640 and 767, so re-check every bleed and big glyph there.
- **<640**: one column, lead first, tiles keep a min-height (~13.5rem) so figure tiles still pin their figure to the bottom.
- Text never wraps a figure from its unit; titles stay at two lines or fewer where possible. Important text stays at least 12px at 320px.
