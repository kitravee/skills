# Typefaces

Use this when the task chooses, pairs or swaps a typeface.

## Choose

Drop candidates in this order. Taste decides only between the ones left.

1. **Coverage.** The font has every script, accented letter and symbol the product can show, including text people type. A missing character comes from another font and looks foreign.
2. **Weights.** The family ships every weight in the type scale.
3. **Look-alikes.** Render `Il1 O0 38 56 17 rn m` at the smallest size in use. Where people read or type codes, IDs, prices or queue numbers, no two may look the same. Turn on the font's slashed zero or alternates, or set those strings in another font.
4. **Small sizes.** Interface text needs even strokes and open shapes in `a`, `c`, `e` and `s`. Keep high-contrast, condensed, script and strongly geometric faces for headings.
5. **Tone.** Compare the last few in the real screen, with its images and colors, not in a specimen. A neutral face is also a tone.

Run [font-check.js](font-check.js) in the page for the parts a script can measure:

```js
await fontCheck("Inter", { weight: 400, text: "é ₫ ฿" })
// { missing: ["฿", "ก", "ำ", "ฎ"], equalDigits: true, xHeight: 0.55, thaiLineHeight: null }
```

`missing` covers Latin, digits, `฿`, Thai and anything in `text`. `equalDigits: false` rules the font out for timers, prices and number columns. A font the device itself falls back to, such as Thonburi, shows as missing.

## Pair

- Stay in one family until there is a job it cannot do. Name that job in the report.
- For a second face, look in the same family first, such as its serif or mono, then at the same designer's other faces. Two sans-serifs with different letter shapes look like a mistake.
- For Thai with Latin, set both in one line, such as `Booking ห้อง 2`. Adjust until neither script looks bigger, heavier or higher. `size-adjust` in the `@font-face` of one font changes its size alone.

## Swap

The same `font-size` in two fonts gives two apparent sizes. Inter's lowercase is 0.55 of its size and Kanit's is 0.47, so Kanit looks about 15% smaller.

1. Set `font-size-adjust` to the old font's `xHeight`, or scale the type scale's sizes by the old value divided by the new one.
2. Recheck line-heights, wrapping, and the vertical centering of text in buttons, inputs and badges.
3. In a font with an `opsz` axis, compare headings at the scale's letter-spacing and at `0`. The axis already tightens large text.
