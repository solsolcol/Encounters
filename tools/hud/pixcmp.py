#!/usr/bin/env python3
"""pixcmp — TWO PIXEL BASELINES OF THE HUD, CASE BY CASE (docs/HUD-LAYOUT-PLAN.md section 3 E; v30.0, build 41).

    python3 -I tools/hud/pixcmp.py <A/pix-phone> <B/pix-phone> [--tol 6] [--top 40] [--out DIR]

A and B are folders of pictures written by tools/hud/hudsweep.mjs with PIX=1 (one a case: <state>_<WxH>.png, the HUD
alone and held still). For every case both hold: how many pixels differ by more than --tol on any channel (of 255),
and the box that holds them. Printed: how many cases are the same to the pixel, and each case that is not, the most
changed first, grouped by state. --out writes, for each changed case, one picture of A, B and the difference side by
side, to be looked at full size. Exit 1 where any case differs or is in only one folder, so a script can stop on it.

TWO RUNS OF ONE BUILD MUST COME OUT THE SAME before a comparison of two builds means anything: that is this tool's own
noise, and it is measured first (docs/HUD-LAYOUT-PLAN.md section 9 E has the number)."""
import os
import sys

from PIL import Image, ImageChops


def main():
    args = sys.argv[1:]
    tol, top, out, dirs = 6, 40, None, []
    i = 0
    while i < len(args):
        if args[i] == '--tol':
            tol = int(args[i + 1]); i += 2
        elif args[i] == '--top':
            top = int(args[i + 1]); i += 2
        elif args[i] == '--out':
            out = args[i + 1]; i += 2
        else:
            dirs.append(args[i]); i += 1
    if len(dirs) != 2:
        print(__doc__); return 2
    a_dir, b_dir = dirs
    a = {f for f in os.listdir(a_dir) if f.endswith('.png')}
    b = {f for f in os.listdir(b_dir) if f.endswith('.png')}
    if out:
        os.makedirs(out, exist_ok=True)
    same, rows, odd = 0, [], []
    for f in sorted(a & b):
        ia = Image.open(os.path.join(a_dir, f)).convert('RGB')
        ib = Image.open(os.path.join(b_dir, f)).convert('RGB')
        if ia.size != ib.size:
            odd.append('%s: %s against %s' % (f, ia.size, ib.size)); continue
        d = ImageChops.difference(ia, ib)
        # (the largest difference of the three channels, then everything over the tolerance)
        r, g, bl = d.split()
        m = ImageChops.lighter(ImageChops.lighter(r, g), bl).point(lambda v: 255 if v > tol else 0)
        box = m.getbbox()
        if not box:
            same += 1; continue
        n = m.histogram()[255]
        rows.append((n, f, box))
        if out:
            w, h = ia.size
            sheet = Image.new('RGB', (w * 3 + 20, h), (40, 40, 40))
            sheet.paste(ia, (0, 0)); sheet.paste(ib, (w + 10, 0))
            hot = Image.new('RGB', (w, h), (0, 0, 0)); hot.paste((255, 60, 60), mask=m)
            sheet.paste(Image.blend(ib, hot, 0.65), (2 * w + 20, 0))
            sheet.save(os.path.join(out, f))
    rows.sort(reverse=True)
    print('%d cases in both; %d the same to the pixel (tolerance %d of 255); %d differ; only in A: %d; only in B: %d'
          % (len(a & b), same, tol, len(rows), len(a - b), len(b - a)))
    by_state = {}
    for n, f, box in rows:
        by_state.setdefault(f.rsplit('_', 1)[0], []).append((n, f, box))
    for st in sorted(by_state, key=lambda s: -sum(x[0] for x in by_state[s])):
        xs = by_state[st]
        print('  %-18s %3d page(s), %d px in all; most: %s %d px in box %s' % (st, len(xs), sum(x[0] for x in xs), xs[0][1].rsplit('_', 1)[1][:-4], xs[0][0], list(xs[0][2])))
    for n, f, box in rows[:top]:
        print('    %7d px  %-34s box %s' % (n, f[:-4], list(box)))
    for o in odd:
        print('  SIZE: ' + o)
    return 1 if (rows or odd or (a - b) or (b - a)) else 0


if __name__ == '__main__':
    sys.exit(main())
