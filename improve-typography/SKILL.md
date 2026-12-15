---
name: improve-typography
description: Material 3 type scale and text colors, Thai line-heights, typeface checks and WCAG text checks. Use when setting or reviewing font size, line-height, letter-spacing, font weight or text color, when choosing, pairing or swapping a typeface, when a page shows Thai text, and when text sits on a dark, gradient, image or colored background.
---

# Improve typography

This skill sets text size, line-height, letter-spacing, weight and color from Material 3 (M3), then checks the result against WCAG 2.2. For those five properties its values replace `better-typography`'s. Everything else about text stays with `better-typography`, such as font loading, wrapping, truncation and punctuation.

When the task chooses, pairs or swaps a typeface, read [typefaces.md](typefaces.md). In any other task keep the project's typeface.

A project's own type scale and text colors come first, wherever they live: `DESIGN.md`, theme tokens or a Tailwind `@theme` block. Use the M3 scale and color roles only in a project that defines none. Everything else here applies to every project.

The M3 values come from Google's tokens in `@material/web` 2.4.1 (`tokens/versions/v0_192/_md-sys-typescale.scss`) and from M3's [applying type](https://m3.material.io/styles/typography/applying-type) page. Update them from those sources. The rules on reading, spacing and typefaces restate ideas from [Google Fonts Knowledge](https://fonts.google.com/knowledge) and Erik Spiekermann's [Stop Stealing Sheep](https://static.googleusercontent.com/media/fonts.google.com/en/us/knowledge/stop_stealing_sheep.pdf).

## Decide how it is read

How long people look at a text decides its size and spacing. Sort each text into one of these before picking a role.

| People read it | Examples | Set it |
| --- | --- | --- |
| At a glance | Queue number, time, price, status | Large, on one line, in a normal or wide face, never condensed |
| By scanning | Headings, lists, cards, menus, search results | Short lines, with a clear step in size or weight between levels |
| In full | Articles, help, terms | Body large, with a capped line length and a plain face |

- One text leads each view. To make another text stand out, quiet the ones around it.
- Words emphasized inside a sentence take weight 700. Weight 500 barely shows inside 400 text.
- Names, headings and buttons use sentence case. All caps is for labels of a few words.
- Where someone agrees or pays, the amount, the terms and the consent text are at least as large as the body text around them and take the full text color.
- In a form, typed values take the full text color, and labels and hints the secondary one, so a filled form shows what the person entered.

## Pick a role

Give every piece of text one of 15 M3 roles. There are five roles, each in large, medium and small.

- **Display** is the largest text on screen, for short, important text or numerals. It works best on large screens.
- **Headline** is short, high-emphasis text on smaller screens, such as page and dialog headings.
- **Title** is medium-emphasis text that stays short, such as app bars, card titles and section headers.
- **Body** is for longer passages of text.
- **Label** is for text inside components and very small text such as captions. Buttons use Label large.

## Type scale

| Role | Size | Line-height | Letter-spacing | Weight |
| --- | --- | --- | --- | --- |
| Display large | 57px | 64px | -0.25px | 400 |
| Display medium | 45px | 52px | 0 | 400 |
| Display small | 36px | 44px | 0 | 400 |
| Headline large | 32px | 40px | 0 | 400 |
| Headline medium | 28px | 36px | 0 | 400 |
| Headline small | 24px | 32px | 0 | 400 |
| Title large | 22px | 28px | 0 | 400 |
| Title medium | 16px | 24px | 0.15px | 500 |
| Title small | 14px | 20px | 0.1px | 500 |
| Body large | 16px | 24px | 0.5px | 400 |
| Body medium | 14px | 20px | 0.25px | 400 |
| Body small | 12px | 16px | 0.4px | 400 |
| Label large | 14px | 20px | 0.1px | 500 |
| Label medium | 12px | 16px | 0.5px | 500 |
| Label small | 11px | 16px | 0.5px | 500 |

1. Use each row as one unit, so headings take the row's letter-spacing as is. Change a row only for a reason in **Spacing is one system**.
2. Write every value in `rem`, the pixel value divided by 16, so browser font settings and zoom still apply.
3. Set font-size and line-height together on the same element, so a child at another size never inherits a fixed line-height.
4. Text between two sizes takes the nearest row. The scale stays at 15 rows.

In Tailwind v4, each role becomes one utility. This block creates `text-body-large`:

```css
@theme {
  --text-body-large: 1rem;
  --text-body-large--line-height: 1.5rem;
  --text-body-large--letter-spacing: 0.03125rem;
  --text-body-large--font-weight: 400;
}
```

## Spacing is one system

Size, line length, line-height, letter-spacing and weight push on each other. M3 set its rows for Roboto, so another typeface or layout can need a different value. Change line-height in 4px steps, as M3 does.

| When | Then |
| --- | --- |
| A line runs past the length cap | Shorten the line. If it has to stay long, raise the line-height. |
| The typeface has tall lowercase letters, or long strokes above or below them | Raise the line-height until the gap between lines looks as open as it does in Roboto. |
| Text under 18px is extra bold or black | Lower the weight until the holes in `a`, `e` and `8` stay open in a screenshot. |
| A label changes weight on hover or selection | Keep its neighbours still. Change `GRAD` instead of weight, or reserve the width of the bold label. |

`GRAD` is a variable font axis that thickens strokes without changing widths: `font-variation-settings: "GRAD" 100` on weight 400 looks like weight 500. Write it in capitals. Few fonts have it, and the others ignore it silently, so confirm the axis in the font's documentation first.

## Thai

M3's line-heights fit Latin letters. Thai stacks vowels and tone marks above and below the line, so wrapped Thai text at an M3 heading line-height can touch the line above it. Keep the M3 size and weight, and change two values.

```css
:lang(th) {
  line-height: 1.5;
  letter-spacing: 0;
}
```

Keep this rule outside every `@layer`, so it overrides Tailwind's utilities. In plain CSS, put it after the classes that set a line-height, or they win. Set the line-height for the Thai font in use. Below these values, the tallest and deepest Thai marks can touch, measured in Chrome at weights 400 to 700.

| Thai font | Line-height |
| --- | --- |
| Kanit, Noto Sans Thai, Prompt | 1.5 |
| Anuphan | 1.5, or 1.55 at weight 700 |
| IBM Plex Sans Thai | 1.65 |
| Thonburi, the Apple system font | 1.75 |
| Sarabun | 1.85 |

For another font, run [font-check.js](font-check.js) in the page at each weight in use, and round `thaiLineHeight` up to the next 0.05.

- Google's Kanit and Prompt have digits of unequal width, and `tabular-nums` does not change that. Set timers, prices and number columns in a font where `fontCheck` returns `equalDigits: true`.
- Google's Inter and Roboto have no `฿`. Put a Thai font after them in `font-family`, or the sign comes from whatever font the device has.
- A project with its own Thai line-heights keeps them. When they hang on its type-scale classes, text with a hand-set size, such as `text-sm` or `text-[15px] leading-5`, misses them. So does Thai inside an element that lacks the class. Give that text a type-scale class, and put `lang` on the same element. A line that mixes the page's own words with a typed Thai name keeps the page's `lang` and takes the Thai line-height directly.
- Text that people type in, such as names and descriptions, can be Thai on a page in any language. Put `lang="th"` on an element whose text matches `/\p{Script=Thai}/u`, or the rule misses it.
- Text drawn on a canvas, such as a shared image, gets no CSS. Draw each line at the line-height the same text computes on the page.

## Text color

M3's default text color is `on-surface`, with `on-surface-variant` for secondary text. Pick the text color from the background it sits on.

| Background | Text color |
| --- | --- |
| `surface` or any `surface-container` | `on-surface`, or `on-surface-variant` for secondary text |
| `primary`, `secondary`, `tertiary` or `error` | The matching `on-` role, such as `on-primary` |
| A container, such as `primary-container` | The matching `on-` role, such as `on-primary-container` |
| A gradient, an image, or a color with no paired text color | Follow [plus-lighter.md](plus-lighter.md) |

- M3 generates each `on-` role in this table to at least 4.5:1 against its paired background at standard contrast. Measure every other pair.
- Secondary text gets its own solid color, `on-surface-variant`. Opacity is for disabled text only, which is `on-surface` at `0.38`.
- Light text on a dark background looks heavier than dark text on light at the same weight. In a variable font, lower `GRAD`, or the weight when there is no `GRAD`, until screenshots of both look equally heavy. Text under 18px stays at weight 400 or more.
- 4.5:1 is the floor. Aim for 7:1 on text people read in full.
- Links on a surface use `primary`, or `tertiary` to make them less prominent. Links are always underlined.
- A project with its own color tokens keeps them. Its secondary text still gets a solid token, such as shadcn's `muted-foreground`.

## WCAG 2.2 floors

Each of these is pass or fail at level AA.

- **1.4.3 Contrast.** Text needs 4.5:1 against its background. Large text needs 3:1, which means 24px and up, or 18.66px and up when bold. Disabled controls are exempt.
- **1.4.4 Resize text.** At 200% browser zoom, no text is clipped or lost.
- **1.4.10 Reflow.** At a 320px wide viewport, text fits without horizontal scrolling.
- **1.4.12 Text spacing.** Text survives a user setting line-height to 1.5, paragraph spacing to 2em, letter-spacing to 0.12em and word-spacing to 0.16em. Size text containers with `min-height` and padding so they grow with the text.
- **3.1.1 and 3.1.2 Language.** `<html>` carries `lang`, and so does any passage in another language. Proper names are exempt, but Thai names still need it for their line-height.

## Check

The work is done when every item holds on the rendered page.

1. Each text element's computed font-size, line-height, letter-spacing and weight match one row of the project's type scale, or of the M3 scale when the project has none. Thai text matches on size and weight, and takes its line-height and letter-spacing from **Thai**. [thai-lines.js](thai-lines.js) returns an empty list on every page that shows Thai, with the page in each language it supports, at phone and desktop widths, in Chromium and WebKit. Pass the project's own lines as `lines`, or the **Thai** table's value as `min`. Read rendered values rather than class names, because a search for classes misses named sizes and a class merger can drop a line-height class. A value changed under **Spacing is one system** or for a dark background passes when the report names the reason.
2. Every text and background pair passes 1.4.3. Pairs outside the color table, such as custom colors, plus-lighter text and text on images, are measured from rendered pixels.
3. With this CSS injected, no text is clipped or overlapping. Text cut on purpose, such as `line-clamp`, passes when the full text is one tap away. Skip screen-reader-only text.

   ```css
   * { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }
   p { margin-block-end: 2em !important; }
   ```

4. At 200% zoom and at a 320px wide viewport, no text is clipped and the page has no horizontal scroll.
5. In a screenshot blurred until no word is readable, the leading text and the section headings still stand out. One even gray fails.
6. At real size, no text looks bigger, heavier or tighter than its neighbours in the same role. Correct the token, not the element.

Check with the longest real content the project has, in every language it supports.

Report one row per root cause, worst first, with the columns Severity, Location (`file:line`), Before, After and Why. `HIGH` fails a WCAG floor, `MEDIUM` breaks any other rule here, and `LOW` is polish. In Why, name the M3 row, rule or WCAG criterion.
