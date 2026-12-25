# faces.py <track folder> [film ...] : R37, R76, R110: in no picture of two people does one's face lie over the other's, touch it, or stand nearer than a third of a face to it. Read thirty times a second off tools/lens/track.mjs, both screens.
# a face: brow to chin, nose to ear; a head: with its hair. `room`: between the two faces, in widths of the wider one (0 they touch, under 0 one lies over the other). `head over`: the nearer one's whole head over the other's face
import sys, json, os, math
D = sys.argv[1]; FL = sys.argv[2:] or sorted({f.rsplit('.', 2)[0] for f in os.listdir(D) if f.endswith('.json')}); NEED = 1 / 3; bad = 0
def box(q, A, head):
    k = q[3] / 0.115; g = q[9]; c = math.sqrt(max(0, 1 - g * g)); a = abs(g); m = (q[6] + q[7]) / 2; u = k / A
    fr = 0.03 * a + 0.075 * c; bk = (0.19 * a + 0.09 * c) if head else (0.085 * a + 0.075 * c); up = 0.14 if head else 0.03
    x0, x1 = (m - bk * u, m + fr * u) if g > 0 else (m - fr * u, m + bk * u); return x0, x1, q[8] - 0.115 * k, q[8] + up * k
for F in FL:
    for N in ('phone', 'low', 'desk'):
        p = f'{D}/{F}.{N}.json'
        if not os.path.exists(p) or not os.path.getsize(p): print(F, N, 'NOT TRACKED'); bad += 1; continue
        d = json.load(open(p)); A = {'phone': 390 / 844, 'low': 384 / 650, 'desk': 1280 / 720}[N]; K = [d['keys'][0]] + [k for k in d['keys'][1:] if k[2]]; n = 0
        for i, k in enumerate(K):
            t0 = k[0]; t1 = K[i + 1][0] if i + 1 < len(K) else d['end']; w = []; ov = []; both = 0
            for r in d['rows']:
                if not (t0 - 1e-6 <= r[0] < t1 - 1e-6): continue
                P = [(nm, q) for nm, q in r[10].items() if q and len(q) >= 11]
                for x in range(len(P)):
                    for y in range(x + 1, len(P)):
                        a, b = box(P[x][1], A, 0), box(P[y][1], A, 0)
                        ina, inb = [v[1] > -1 and v[0] < 1 and v[3] > -0.78 and v[2] < 0.78 for v in (a, b)]
                        if not (ina and inb): continue
                        both += 1; wide = max(a[1] - a[0], b[1] - b[0]); gx = max(a[0], b[0]) - min(a[1], b[1]); gy = (max(a[2], b[2]) - min(a[3], b[3])) / A; room = max(gx, gy) / wide
                        if room < NEED: w.append((room, r[0], P[x][0], P[y][0]))
                        nr, fa = (P[x][1], b) if P[x][1][3] > P[y][1][3] else (P[y][1], a); h = box(nr, A, 1); ox = min(h[1], fa[1]) - max(h[0], fa[0]); oy = min(h[3], fa[3]) - max(h[2], fa[2])
                        if ox > 0 and oy > 0: ov.append((ox * oy / ((fa[1] - fa[0]) * (fa[3] - fa[2])), r[0]))
            if w or ov:
                n += 1; bad += 1; m = min(w) if w else None; o = max(ov) if ov else None
                print('%-7s %-5s %7.2f %4.1fs %-9s %s%s' % (F, N, t0, t1 - t0, k[1], ('%s and %s: room %+.2f of a face at %.2f, under a third for %.1f s' % (m[2], m[3], m[0], m[1], len(w) / 30)) if m else '', ('; the nearer head over %d%% of the other face at %.2f, %.1f s' % (100 * o[0], o[1], len(ov) / 30)) if o else ''))
        print('%-7s %-5s %s' % (F, N, 'CLEAN' if not n else '%d pictures' % n))
print('ALL CLEAN' if not bad else 'NOT CLEAN: %d' % bad); sys.exit(1 if bad else 0)
