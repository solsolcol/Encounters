# signs.py <track folder> [film ...]: a sign, a clock or a wall lamp CUT by the picture's edge while it is large enough to be read as a thing (a blind judge, 24 Dec 2026: "the EXIT sign cut in half").
# Reads the lens of every frame (tools/lens/track.mjs) and projects the hotel's own signs and lamps, by their places in b_world.js. A picture is what a film shows: 78 % of the height.
import sys, json, os, math
D = sys.argv[1]; FL = sys.argv[2:] or sorted({f.rsplit('.', 2)[0] for f in os.listdir(D) if f.endswith('.json')})
def corridor(X, Z):
    ze = Z + (1.6 - 4.2 * 8) - 1.0; T = []
    T.append(('EXIT', [(X + a, y, ze + 0.012) for a in (-0.235, 0.235) for y in (2.225, 2.415)]))
    for i in range(9):
        lz = Z + 1.6 - 4.2 * i
        for s in (-1, 1):
            sx = X + s * 0.95 - s * 0.15; T.append(('lamp %s%d' % ('L' if s < 0 else 'R', i), [(sx + a, y, lz + b) for a in (-0.1, 0.1) for y in (1.85, 2.07) for b in (-0.1, 0.1)]))
    return T
L = 80; W = []
W.append(('RECEPTION', [(-5.99, y, L - 4.2 + a) for a in (-0.42, 0.42) for y in (2.74, 3.24)]))
for i in range(4): W.append(('clock %d' % i, [(-5.98, y, L - 6.0 + i * 1.2 + a) for a in (-0.17, 0.17) for y in (2.24, 2.64)]))
for xx in (-2.2, 2.2): W.append(('sconce', [(xx + a, y, L - 10 + 0.17) for a in (-0.115, 0.115) for y in (1.95, 2.24)]))
for zz in (L - 6.1, L - 2.2): W.append(('sconce', [(6 - 0.17, y, zz + a) for a in (-0.115, 0.115) for y in (1.95, 2.24)]))
SETS = [corridor(0, 0), corridor(0, -80), W]
def proj(p, r, A):
    dx, dy, dz = p[0] - r[2], p[1] - r[3], p[2] - r[4]; y, x = r[5], r[6]
    a = math.cos(-y) * dx + math.sin(-y) * dz; c = -math.sin(-y) * dx + math.cos(-y) * dz       # turn by -yaw about y
    b = math.cos(-x) * dy - math.sin(-x) * c; c = math.sin(-x) * dy + math.cos(-x) * c          # then by -pitch about x
    if c > -0.05: return None
    k = 1 / math.tan(math.radians(r[8]) / 2); return (a * k / A / -c, b * k / -c)
V = 0.78
for F in FL:
    for N in ('phone', 'low', 'desk'):
        p = f'{D}/{F}.{N}.json'
        if not os.path.exists(p): continue
        d = json.load(open(p)); A = {'phone': 390 / 844, 'low': 384 / 650, 'desk': 1280 / 720}[N]; K = [d['keys'][0]] + [k for k in d['keys'][1:] if k[2]]; n = 0
        for i, k in enumerate(K):
            t0 = k[0]; t1 = K[i + 1][0] if i + 1 < len(K) else d['end']; cut = {}; tot = 0
            for r in d['rows']:
                if not (t0 - 1e-6 <= r[0] < t1 - 1e-6): continue
                tot += 1; S = SETS[2] if r[4] > 40 else SETS[1] if r[4] < -52 else SETS[0]
                if tot % 3: continue
                if 1.2 < r[2] < 8.2 and -32.0 < r[4] < -27.8: S = [('bed lamp %d' % i, [(x + a, y, -28.08 + b) for a in (-0.15, 0.15) for y in (0.8, 1.02) for b in (-0.15, 0.15)]) for i, x in enumerate((3.46, 5.88))]      # (in room 916: its walls hide the corridor)
                for nm, pts in S:
                    q = [proj(v, r, A) for v in pts]
                    if any(v is None for v in q): continue
                    x0, x1, y0, y1 = min(v[0] for v in q), max(v[0] for v in q), min(v[1] for v in q), max(v[1] for v in q)
                    if x1 < -1 or x0 > 1 or y1 < -V or y0 > V: continue
                    if (y1 - y0) / (2 * V) < 0.045: continue        # too small to be read
                    ix = min(x1, 1) - max(x0, -1); iy = min(y1, V) - max(y0, -V); s = ix * iy / ((x1 - x0) * (y1 - y0))
                    if s < 0.93: cut.setdefault(nm, []).append((r[0], s, 'top' if y1 > V else 'left' if x0 < -1 else 'right' if x1 > 1 else 'bottom', (y1 - y0) / (2 * V)))
            for nm, c in cut.items():
                w = min(c, key=lambda v: abs(v[1] - 0.5)); n += 1
                print('%-6s %-5s %7.2f %4.1fs %-9s %-10s cut at the %-6s for %.1f of %.1f s, %3.0f%% of it in at %.2f, height %2.0f%%' % (F, N, t0, t1 - t0, k[1], nm, w[2], len(c) / 10, tot / 30, w[1] * 100, w[0], w[3] * 100))
        if not n: print(F, N, 'clean')
