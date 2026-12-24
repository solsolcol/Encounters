# edge.py <track folder> [film ...] : every picture where a head stands ON the picture's edge: neither whole nor gone nor cut on purpose. A head as it is: 0.2 m from its eyes back to its hair, 0.17 wide with it; from where the two eyes stand, how large the face is and which way it is turned.
# printed: the picture, how much of its time, how large, where the head's two sides stand (-1 and +1 the edges), and the side it is on. `bold` (cut on purpose: a face over 0.40 with both eyes inside 0.8) is left out
import sys, json, os, numpy as np
D = sys.argv[1]; FL = sys.argv[2:] or sorted({f.rsplit('.', 2)[0] for f in os.listdir(D) if f.endswith('.json')})
for F in FL:
    for N in ('phone', 'low', 'desk'):
        p = f'{D}/{F}.{N}.json'
        if not os.path.exists(p) or not os.path.getsize(p): continue
        d = json.load(open(p)); R = d['rows']; K = [k for k in d['keys'] if k[2]] if d['keys'] and d['keys'][0][2] else ([d['keys'][0]] if d['keys'] else []) + [k for k in d['keys'][1:] if k[2]]; A = {'phone': 390 / 844, 'low': 384 / 650, 'desk': 1280 / 720}[N]
        for i, k in enumerate(K):
            t0 = k[0]; t1 = K[i + 1][0] if i + 1 < len(K) else d['end']; rs = [r for r in R if t0 + 0.03 <= r[0] < t1 - 0.03]
            if len(rs) < 6: continue
            for w in ('cheryl', 'zavier', 'clerk'):
                bad = []; n = 0
                for r in rs:
                    q = r[10].get(w)
                    if not q or len(q) < 11: continue
                    n += 1; S = q[3] / 0.115 * 0.19 / 2 / 0.78; u = q[3] / 0.115 / A          # u: NDC across for a metre at their distance
                    g = q[9]; m = (q[6] + q[7]) / 2; c = np.sqrt(max(0, 1 - g * g)); fr = 0.03 * abs(g) + 0.085 * c; bk = 0.11 * abs(g) + np.hypot(0.09 * abs(g), 0.09 * c)       # before the eyes, and behind them, across the picture
                    a, b = (m - bk * u, m + fr * u) if g > 0 else (m - fr * u, m + bk * u)
                    y = 0.5 - q[8] / 2 / 0.78
                    if S < 0.09 or y > 1.05 or y < -0.35: continue
                    on = (a < -1.0 < b - 0.02) or (b > 1.0 > a + 0.02)
                    if on and S > 0.40 and abs(q[6]) < 0.8 and abs(q[7]) < 0.8: continue
                    if on: bad.append((r[0], S, a, b, y))
                if n and len(bad) > max(4, 0.12 * len(rs)):
                    q = np.array(bad); print('%-8s %-5s %7.2f %4.1fs %-9s %s %3.0f%% of it, size %2.0f%%, head %+.2f .. %+.2f, eyes %.2f from the top' % (F, N, t0, t1 - t0, k[1], w[:6], 100 * len(bad) / len(rs), 100 * np.median(q[:, 1]), np.median(q[:, 2]), np.median(q[:, 3]), np.median(q[:, 4])))
