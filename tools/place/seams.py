"""seams.py <chapter> [place ...] [--fix]: WHERE THE LIGHT ON ONE SMOOTH SURFACE JUMPS (31 Dec 2026: the ceiling beams of episode 5 chapter 2's cafe had the light break off along a straight line, half way). A long wall or beam is cut into several pieces of the light's sheet; what lies on both sides of a cut is one surface, and the light goes over it without a step unless something is wrong. Every cut of every place's sheet, both sides measured: said, worst first, by how much, how long and how far from where he looks.
     /home/user/mpenv/bin/python tools/place/seams.py e5c2      FILM=<folder of take.mjs, /tmp/film> SHEETS=<folder of the packed sheets, assets>"""
import sys, os, json, glob, numpy as np; from PIL import Image; R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); A = [a for a in sys.argv[1:] if not a.startswith('--')]; CH = A[0]; WANT = A[1:]; D = (os.environ.get('FILM') or '/tmp/film') + '/' + CH; SH = os.environ.get('SHEETS') or R + '/assets'; lum = np.array([.2126, .7152, .0722])
J = json.load(open(D + '/fine.json')); tot = 0
def meets(o, d, T9):
    """does the short way from o along d (its whole length) meet one of these triangles?"""
    e1 = T9[:, 1] - T9[:, 0]; e2 = T9[:, 2] - T9[:, 0]; pv = np.cross(d, e2); det = (e1 * pv).sum(1); ok = np.abs(det) > 1e-12; iv = 1 / np.where(ok, det, 1); tv = o - T9[:, 0]; u = (tv * pv).sum(1) * iv; qv = np.cross(tv, e1); v = (qv @ d) * iv; t = (e2 * qv).sum(1) * iv; return bool((ok & (u >= -1e-4) & (v >= -1e-4) & (u + v <= 1.0001) & (t > 0) & (t < 1)).any())
for n in sorted(J, key=int):
    if WANT and n not in WANT or not os.path.exists(f'{D}/{n}.charts'): continue
    b = open(f'{D}/{n}.charts', 'rb').read(); nC, W, H = (int(v) for v in np.frombuffer(b, np.uint32, 3)); CF = np.zeros((nC, 15), np.float64); CI = np.zeros((nC, 4), int); o = 12
    for i in range(nC): CF[i] = np.frombuffer(b, np.float32, 15, o); CI[i] = np.frombuffer(b, np.int32, 4, o + 60); o += 76
    g = open(f'{D}/{n}.gin', 'rb').read(); dims = np.frombuffer(g, np.uint32, 3, 16); nt, nl, ne = (int(v) for v in np.frombuffer(g, np.uint32, 3, 28)); at = 40 + 4 * (3 + 3 + 1 + 6) + 4 * (nt * 16 + nl * 14); eyes = np.frombuffer(g, np.float32, ne * 3, at).reshape(-1, 3); T = np.frombuffer(g, np.float32, nt * 16, 40 + 4 * 13).reshape(nt, 16)[:, :9].reshape(-1, 3, 3).astype(np.float64); TL, TH = T.min(1), T.max(1)
    # (a step is natural where a wall, a frame, a skirting stands between the two, or where something lies on one of them: a rug's edge, a room's corner)
    def natural(P, O, N, q):
        k = np.linspace(0, len(P) - 1, min(5, len(P))).astype(int); no = 0
        for a, b in zip(P[k], O[k]):
            m = (a + b) / 2; near = np.nonzero((TL < m + .35).all(1) & (TH > m - .35).all(1))[0]; w = (b - a) / max(1e-9, np.linalg.norm(b - a)); T9 = T[near]
            if len(T9) and (any(meets(m - w * .16 + N * h, w * .32, T9) for h in (.02, .06)) or meets(m - w * .10 + N * .0035, N * .06, T9) or meets(m + w * .10 + N * .0035, N * .06, T9)): no += 1
        return no * 2 >= len(k)
    for h, f in enumerate(sorted(glob.glob(f'{SH}/film_{CH}_{n}.webp') + glob.glob(f'{SH}/film_{CH}_{n}_*.webp'))):
        im = np.asarray(Image.open(f).convert('RGB')).astype(np.float64) / 255; V = (im ** 2) @ lum
        if V.shape != (H, W): print(CH, n, os.path.basename(f), 'is of another size', V.shape, (H, W)); continue
        mid = float(np.median(V[V > 0])) if (V > 0).any() else 1; L = []
        for i in range(nC):
            c, (x, y, w, hh) = CF[i], CI[i]; q = c[14]
            for side in range(4):
                k = (hh if side < 2 else w) - 4
                if k < 3: continue
                t = np.arange(k); xs = np.full(k, x + 2) if side == 0 else np.full(k, x + w - 3) if side == 1 else x + 2 + t; ys = y + 2 + t if side < 2 else np.full(k, y + 2) if side == 2 else np.full(k, y + hh - 3); sg = [(-1, 0), (1, 0), (0, -1), (0, 1)][side]
                P = c[0:3] + ((xs - x - 1.5) / q)[:, None] * c[3:6] + ((ys - y - 1.5) / q)[:, None] * c[6:9]; O = P + (sg[0] * c[3:6] + sg[1] * c[6:9]) * 1.6 / q; mine = V[ys, xs]
                for j in range(nC):
                    if j == i: continue
                    d = CF[j]
                    if d[9:12] @ c[9:12] < .999 or abs((d[0:3] - c[0:3]) @ c[9:12]) > .003: continue
                    u = (O - d[0:3]) @ d[3:6]; v = (O - d[0:3]) @ d[6:9]; ok = (u >= 0) & (u <= d[12]) & (v >= 0) & (v <= d[13])
                    if ok.sum() < 3: continue
                    X, Y, w2, h2 = CI[j]; ux = np.clip(np.round(u * d[14] + X + 1.5).astype(int), X + 2, X + w2 - 3); vy = np.clip(np.round(v * d[14] + Y + 1.5).astype(int), Y + 2, Y + h2 - 3); his = V[vy, ux]; a9, b9 = mine[ok], his[ok]; r = np.log2((a9 + .06 * mid) / (b9 + .06 * mid)); s = float(np.median(np.abs(r))); le = ok.sum() / q
                    if s > .18 and le > .15 and natural(P[ok], O[ok], c[9:12], q): continue
                    if i < j or side in (0, 2): L.append((s, le, i, j, P[ok].mean(0), c[9:12], float(np.sqrt(((eyes - P[ok].mean(0)) ** 2).sum(1).min())), float(np.median(a9) / mid), float(np.median(b9) / mid)))
        bad = [q for q in L if q[0] > .18 and q[1] > .15]; tot += len(bad); bad.sort(key=lambda q: -q[0] * min(q[1], 3) / (1 + q[6] * .2)); print(f'{CH} {n} {os.path.basename(f)}: {nC} pieces, {len(L)} cuts within one surface, {len(bad)} with a step in the light' + (', the worst:' if bad else ''))
        for s, le, i, j, P, N, e, a, b9 in bad[:int(os.environ.get('SHOW', 12))]: print('     %.2f stops over %.1f m at %s facing %s, %.1f m from his lens: %.2f | %.2f of the middle (pieces %d, %d)' % (s, le, np.round(P, 2).tolist(), np.round(N, 1).tolist(), e, a, b9, i, j))
print('SEAMS', CH, tot, 'steps')
