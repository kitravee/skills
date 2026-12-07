# Verify

Run every check against the running page. The scripts live in this skill's `scripts/` folder, not the project's, so call them by absolute path. They need Node 22+, Chrome, and Python with Pillow.

## Captures

```bash
S=/abs/path/to/bento/scripts   # this skill's scripts folder
URL=http://localhost:5173/      # the page under test, on the port the dev server printed
O=/abs/path/to/scratch/bento    # captures stay out of the repo
mkdir -p "$O"
node "$S/shoot.mjs" "$URL" "$O/1440.png"                 # light, DPR 2, first viewport
node "$S/shoot.mjs" "$URL" "$O/1440-dark.png" --dark
node "$S/shoot.mjs" "$URL" "$O/1440-still.png" --reduce  # motion off
node "$S/shoot.mjs" "$URL" "$O/1440-nogl.png" --nogl     # no WebGL
for w in 1024 768 640 390; do
  node "$S/shoot.mjs" "$URL" "$O/$w.png" --width $w --full
  node "$S/shoot.mjs" "$URL" "$O/$w-dark.png" --width $w --full --dark
done
```

Each run prints horizontal overflow and console errors. Look at every image; the printed lines do not judge composition.

When the change touches bento pieces a shipped page already uses, capture that page before and after at the same width and mode, then diff them. `None` means pixel-identical; otherwise it prints the changed box or the size change:

```bash
python3 -I -c 'import sys; from PIL import Image, ImageChops as C; a, b = (Image.open(p).convert("RGB") for p in sys.argv[1:3]); print(f"size {a.size} -> {b.size}" if a.size != b.size else C.difference(a, b).getbbox())' before.png after.png
```

## Checklist

1. **No overflow, no errors** at 1440, 1024, 768, 640 and 390, light and dark.
2. **Frame**: one radius, gap and padding on every tile. With a reference, compare edges number for number: `python3 -I "$S/measure.py" "$O/1440.png" --row 450 --row 700 --col 700`, the same on the reference capture. `--corner X Y` fits a radius from the box's exact top-left: X where the tile's `W` run starts on a `--row`, Y where it starts on a `--col` through the tile's middle. A line near a side crosses the corner's curve and puts the corner too low; half a pixel off skews the fit by several px.
3. **Concentric corners**: every nested panel, chip or control near a corner follows inner = outer − inset ([tiles.md](tiles.md#radius)). Measure both: `--corner` on the tile, then on the panel inside it.
4. **First viewport**: a hero grid ends inside 900px at 1440.
5. **Plan rules hold on the build**: every Step 2 rule in SKILL.md holds on the rendered page.
6. **Copy**: no title over two lines in a small tile at 1440; no figure split from its unit at any width; labels and captions clear 4.5:1 on their tile in both modes, the accent and inverted tiles included; the inverted tile stays readable in both modes.
7. **Bleeds**: every crop cuts filler only; no visual collides with copy or another mark at 640–767 (the narrowest two-column tiles).
8. **Motion**: at most one leading motion; reduced motion and no-WebGL show the still; the live layer lines up exactly over the still (same box, same aspect).
9. **Host**: fonts and components from the host system; typecheck, lint and formatter pass.

## Gotchas

- If spans are ignored or the grid collapses to one column right after you add a route file, Tailwind v4 under Vite has not scanned the new file yet. Touch the global CSS or restart the dev server, then recapture before debugging the layout.
- Headless `chrome --screenshot` will not lay out narrower than ~500px; `shoot.mjs` uses CDP device emulation instead.
- `--blink-settings=preferredColorScheme=1` forces light for plain `chrome --screenshot`; `shoot.mjs` uses emulated media.
- Emulated DPR does not reach `devicePixelContentBoxSize`, so WebGL canvases render at 1x under emulation; `shoot.mjs` sets the real scale factor.
- Tailwind v4 moves elements with the `translate` property, not `transform`: reset both when repositioning a node in a script.
- A newly installed dependency makes Vite re-optimise and reload; an "Invalid hook call" in an already-open tab right after an install is two copies of React until refresh, not a code bug.
- WebGL shader libraries (Paper shaders) throw without WebGL2: probe `canvas.getContext("webgl2")` before mounting, and fall back to the still.
- A host design system may remap Tailwind's radius names (`rounded-2xl` → 8px), so a class that reads right can render wrong; `--corner` catches it.
