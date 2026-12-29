#!/usr/bin/env python3
"""smooth.py <place_xx.bin> <place number> [passes: 2]: THE LIGHT OF ONE LARGE ROOM, ITS LUMPS TAKEN OUT (29 Dec 2026): beside a lamp's own housing the light was worked out bright in one piece and dark in the next, half a metre across, and a judge saw soot on a canteen's ceiling. Each layer of it is evened with its neighbours to the side (never up or down, so a ceiling takes nothing from the floor); a piece that stands in a wall counts a tenth.
   For a hall that is one room: between two rooms with a thin wall it would let light through. Writes the file again in its place."""
import sys, gzip, json, struct, numpy as np
P, N, K = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]) if len(sys.argv) > 3 else 2
raw = gzip.decompress(open(P, 'rb').read()); n = struct.unpack('<I', raw[:4])[0]; H = json.loads(raw[4:4 + n]); o = 4 + n; out = [raw[:o]]
und = lambda b, w: np.cumsum(np.frombuffer(b, np.uint8).reshape(-1, w), axis=1, dtype=np.uint8); den = lambda a, w: np.diff(a.reshape(-1, w).astype(np.uint8), axis=1, prepend=np.zeros((a.size // w, 1), np.uint8)).astype(np.uint8).tobytes()
for q in H['places']:
    X, Y, Z = q['size']; h = q['half']; k = h[0] * h[1] * h[2]; near = und(raw[o:o + X * Y * Z], X).reshape(Z, Y, X); out.append(raw[o:o + X * Y * Z + 3 * k]); o += X * Y * Z + 3 * k
    if not q.get('lit'): continue
    a, b, c = q['lit']['n2']; M = a * b * c; planes = 0; rest = q['lit'].get('planes')
    L = [und(raw[o + i * M:o + (i + 1) * M], a).reshape(c, b, a).astype(np.float64) for i in range(8)]
    if q['n'] == N:
        iz, iy, ix = [np.minimum((np.arange(m) + 0.5) * s / m, s - 1).astype(int) for m, s in ((c, Z), (b, Y), (a, X))]; free = near[np.ix_(iz, iy, ix)] * q['reach'] / 255.0; w = np.where(free > q['cell'] * 0.6, 1.0, 0.1)
        def even(v):
            for ax in (2, 0):
                s = np.zeros_like(v); t = np.zeros_like(v)
                for d, g in ((-1, 1.0), (0, 2.0), (1, 1.0)):
                    r = np.roll(v, d, ax); f = np.roll(w, d, ax) * g; e = [slice(None)] * 3
                    if d: e[ax] = 0 if d > 0 else -1; f[tuple(e)] = 0
                    s += r * f; t += f
                v = s / np.maximum(t, 1e-6)
            return v
        before = [v.copy() for v in L]
        lin = [(v / 255.0) ** 2 for v in L[:3]]; lum = sum(lin) / 3 + 1e-6; dirs = [(v / 127.5 - 1) * lum for v in L[4:7]]
        for _ in range(K): lin = [even(v) for v in lin]; dirs = [even(v) for v in dirs]
        l2 = sum(lin) / 3 + 1e-6; L[:3] = [255 * np.sqrt(np.clip(v, 0, 1)) for v in lin]; L[4:7] = [(np.clip(v / l2, -1, 1) + 1) * 127.5 for v in dirs]
        for i, m in ((0, 254), (1, 254), (2, 254), (4, 252), (5, 252), (6, 252)): L[i] = (np.clip(np.round(L[i]), 0, 255).astype(np.uint8) & m)
        print(q['n'], 'evened', K, 'times; a piece', round(q['lit'].get('c2', 0), 3), 'm; moved by', round(float(np.mean([np.abs(x - y).mean() for x, y in zip(L[:3], before[:3])])), 2), 'of 255')
    out += [den(np.asarray(v), a) for v in L]; o += 8 * M
assert o == len(raw), (o, len(raw)); g = gzip.compress(b''.join(out), 9, mtime=0); open(P, 'wb').write(g); print(P.split('/')[-1], len(g) // 1024, 'KB')
