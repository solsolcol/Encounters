#!/usr/bin/env python3
"""padfilm.py [chapter ..] · THE BORDER OF EVERY PIECE OF LIGHT FILLED IN (31 Dec 2026, Chad's R386). A wall, a floor, a box's side has its light on a small picture of its own among hundreds on one sheet, with two points of border round it, so that a point at its very edge never mixes with what lies beside it. Those borders were worked out as if the wall went on there: past its edge is the inside of the next wall, or under the floor, and there it is dark. On a phone, which draws the sheet at half its size, that dark came half into the piece: a thin black line wherever two pieces of a wall meet, under a window, round a door, down a corner, along a skirting, in every chapter.
   Now each border is the edge itself, carried on outwards. Nothing inside a piece is touched; run twice it changes nothing.      CHECK=1: says how many borders are not filled, and writes nothing (a build's own check: 0 is right)"""
import sys, os, glob, gzip, json, numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); A = os.environ.get('ASSETS', R + '/assets'); CHECK = bool(os.environ.get('CHECK'))
# a face whose own light came out dark in the middle and bright round its edge, though nothing stands before it (two thin doors a finger's breadth before a wardrobe: the way its light was asked for, from a little in front, met the door itself): laid even, as its place says. chapter_place: [corner x, y, z, how much (0..255), which part of its red and blue it takes from the piece named by its corner]
EVEN = {'e3c5_0': [(-.087, .08, 1.238, 112, (.48, 0, 1.8)), (.357, .08, 1.238, 118, (.48, 0, 1.8))]}
def one(job):
    fn, F, E = job; im = np.array(Image.open(fn).convert('RGBA')); H, W = im.shape[:2]; was = im.copy(); n = 0
    for x, y, w, h, u, v in F:
        if x + w > W or y + h > H or w < 5 or h < 5: continue
        q = im[y:y + h, x:x + w]; b = q.copy(); a1, b1 = min(w - 1, max(2, int(2 + u - .5 + 1e-3))), min(h - 1, max(2, int(2 + v - .5 + 1e-3)))
        q[:, :2] = q[:, 2:3]; q[:, a1 + 1:] = q[:, a1:a1 + 1]; q[:2] = q[2:3]; q[b1 + 1:] = q[b1:b1 + 1]
        if np.abs(q[..., 0].astype(int) - b[..., 0]).max() > 2: n += 1
    for (x, y, w, h), v, (x2, y2, w2, h2) in E:
        q = im[y:y + h, x:x + w]; c = im[y2 + 2:y2 + h2 - 2, x2 + 2:x2 + w2 - 2].reshape(-1, 4); k = np.median(c[c[:, 0] > 40], 0); t = np.linspace(-.5, .5, h)[:, None] * -14; b = q[..., 0].astype(int).copy(); q[..., 0] = np.clip(v + t, 0, 255); q[..., 1:] = k[1:]
        if np.abs(q[..., 0].astype(int) - b).max() > 2: n += 1
    if n and not CHECK: Image.fromarray(im, 'RGBA').save(fn, lossless=True, quality=70, method=4, exact=True)
    return os.path.basename(fn), n, len(F)
if __name__ == '__main__':
    J = []
    for ch in sys.argv[1:] or sorted(os.path.basename(f)[5:-4] for f in glob.glob(A + '/fine_*.bin')):
        P = json.loads(gzip.open(f'{A}/fine_{ch}.bin').read())
        for n, S in P.items():
            if not isinstance(S, dict) or 'things' not in S: continue
            F = sorted({(int(f[12]), int(f[13]), int(f[14]), int(f[15]), round(f[9] * f[11], 3), round(f[10] * f[11], 3)) for t in S['things'] for f in t['f']})
            at = {(round(f[0], 2), round(f[1], 2), round(f[2], 2)): tuple(int(v) for v in f[12:16]) for t in S['things'] for f in t['f']}; E = [(at[round(a, 2), round(b, 2), round(c, 2)], v, at[tuple(round(q, 2) for q in k)]) for a, b, c, v, k in EVEN.get(f'{ch}_{n}', [])]
            J += [(fn, F, E) for fn in sorted(glob.glob(f'{A}/film_{ch}_{n}.webp') + glob.glob(f'{A}/film_{ch}_{n}_*.webp'))]
    with ProcessPoolExecutor(int(os.environ.get('JOBS', 4))) as X: O = list(X.map(one, J))
    bad = [o for o in O if o[1]]; print(len(O), 'sheets,', sum(o[1] for o in O), 'of', sum(o[2] for o in O), 'pieces', 'with a border not filled' if CHECK else 'had their border filled', '| most:', ', '.join(f'{a} {n}' for a, n, _ in sorted(bad, key=lambda o: -o[1])[:4])); sys.exit(1 if CHECK and bad else 0)
