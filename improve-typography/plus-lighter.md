# Plus-lighter text

Use this for muted text on a gradient, an image, or a color with no paired text color.

`opacity` mixes the text color into the background, so faded white text on blue turns grey. `mix-blend-mode: plus-lighter` adds the text color to the background, so the text reads as light and keeps the background's hue.

```css
.muted-on-color {
  color: rgb(255 255 255 / 0.5);
  mix-blend-mode: plus-lighter;
}
```

In Tailwind, write `text-white/50 mix-blend-plus-lighter`.

Measured in Chrome with 50% white text on `rgb(40 80 220)`. Opacity renders `rgb(148 168 237)` at 2.8:1 contrast. Plus-lighter renders `rgb(168 208 255)` at 4.0:1.

## Rules

1. Use it on dark or saturated backgrounds only. Plus-lighter only brightens, so on a light background the text clips to pure white and vanishes. Give text on a light background a solid darker color.
2. Set brightness with the alpha in `color`. The alpha is the amount of light added. Opaque white clips to pure white.
3. Paint the background and the text inside the same stacking context. A wrapper between them with `transform`, `filter`, `opacity`, `will-change` or `isolation` cuts the blend, and the text falls back to the muddy opacity look. Put those properties on the text element itself or on the element that paints the background. Both keep the blend.
4. Write no fallback code. Where the blend does not apply, the semi-transparent color renders like the opacity version.

## Check

Render the page. Sample a text pixel and the lightest background pixel behind the text. The pair must pass WCAG 1.4.3 in [SKILL.md](SKILL.md). Raise the alpha until it passes. Compute contrast from rendered pixels, because the final color depends on the background.
