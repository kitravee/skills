"""Measure a bento screenshot: tile edges along rows and columns, and a corner radius.

usage: python3 -I measure.py <shot.png> [--dpr 2] [--row Y ...] [--col X ...] [--corner X Y]
All coordinates are CSS px. Prints runs of ground (G), white tile (W), dark tile (D) and
other (?) along each line, so two screenshots (yours and a reference) can be compared
number for number. --corner fits the radius of the box (tile or inset panel) whose top-left corner is at X,Y.
Needs Pillow.
"""
import argparse
import math

from PIL import Image

p = argparse.ArgumentParser()
p.add_argument("shot")
p.add_argument("--dpr", type=float, default=2)
p.add_argument("--row", type=float, action="append", default=[])
p.add_argument("--col", type=float, action="append", default=[])
p.add_argument("--corner", type=float, nargs=2)
a = p.parse_args()

im = Image.open(a.shot).convert("RGB")
px = im.load()
W, H = im.size
ground = px[4, 4]


def kind(c):
    if min(c) > 250:
        return "W"
    if max(c) < 40:
        return "D"
    if all(abs(c[i] - ground[i]) < 4 for i in range(3)):
        return "G"
    return "?"


def runs(points):
    out, prev, start = [], None, 0
    for i, (x, y) in enumerate(points):
        k = kind(px[x, y])
        if k != prev:
            if prev is not None:
                out.append((prev, round(start / a.dpr, 1), round((i - 1) / a.dpr, 1)))
            prev, start = k, i
    out.append((prev, round(start / a.dpr, 1), round((len(points) - 1) / a.dpr, 1)))
    return [r for r in out if r[0] != "?" and r[2] - r[1] >= 6]


print("ground", "#%02x%02x%02x" % ground)
for y in a.row:
    print(f"row y={y}:", runs([(x, int(y * a.dpr)) for x in range(W)]))
for x in a.col:
    print(f"col x={x}:", runs([(int(x * a.dpr), y) for y in range(H)]))
if a.corner:
    x0, y0 = int(a.corner[0] * a.dpr), int(a.corner[1] * a.dpr)
    # Whatever sits outside the corner (ground for a tile, the tile for an inset panel).
    out = px[x0, y0]
    near = lambda c: all(abs(c[i] - out[i]) < 6 for i in range(3))
    offs = []
    for k in range(80):
        x = x0
        while x < x0 + 120 and near(px[x, y0 + k]):
            x += 1
        offs.append(x - x0)
    fit = lambda r: sum((offs[k] - (r - math.sqrt(max(0, r * r - (r - k) ** 2)))) ** 2 for k in range(r))
    print("corner radius ~", min(range(4, 80), key=fit) / a.dpr, "css px (antialiasing skews this by ~1-2px)")
