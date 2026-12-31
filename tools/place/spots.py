"""spots.py <folder of the written rooms> <folder with the sheets: assets> <out folder> [chapter ...] : ROUND SPOTS OF LIGHT ON A WALL, A FLOOR OR A CEILING, AND WHAT MAKES THEM (Chad's R361, R364: "the curve of the light appeared on the wall with no real source of light, that is the fucking problem";
   31 Dec 2026: one more stood on chapter 2's wall, made by the order's mark, and no picture of mine had been asked about it). Every sheet of light as the game has it, surface by surface: a pool that is closed all round (from its middle, whichever way one goes, the light falls under three fifths within three quarters of a metre) is written down
   with the nearest thing that is SEEN giving light there. One with none within a metre and three quarters is told as NO LAMP, and a lens is set before it (<out>/<chapter>.json, tools/place/see.mjs LENS=) so that it is looked at.
     /root/mp/bin/python tools/place/spots.py /root/film3 assets /root/spots"""
import sys, os, json, glob, numpy as np, cv2
from scipy.ndimage import gaussian_filter
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); F, AS, OUT, *CHS = sys.argv[1:]; os.makedirs(OUT, exist_ok=True); CHS = CHS or sorted(os.path.basename(d) for d in glob.glob(F + '/*') if os.path.exists(d + '/places.json')); H = {k: v for k, v in json.load(open(R + '/src/place/hang.json'))['at'].items()}; tot = 0
for c in CHS:
    L = json.load(open(f'{F}/{c}/lamps.json')) if os.path.exists(f'{F}/{c}/lamps.json') else []; LENS = {}; n9 = 0
    for f in sorted(glob.glob(f'{F}/{c}/*.charts')):
        n = os.path.basename(f)[:-7]; b = open(f, 'rb').read(); nC, W, Hh = (int(v) for v in np.frombuffer(b, np.uint32, 3)); CF = np.zeros((nC, 15), np.float32); CI = np.zeros((nC, 4), np.int32); o = 12
        for i in range(nC): CF[i] = np.frombuffer(b, np.float32, 15, o); CI[i] = np.frombuffer(b, np.int32, 4, o + 60); o += 76
        E9 = [np.array(q['at']) for q in L if str(q['n']) == n and 'gaffer' not in q['w']] + [np.array([float(v) for v in k.split(',')]) for k in H]
        for g in sorted(glob.glob(f'{AS}/film_{c}_{n}.webp') + glob.glob(f'{AS}/film_{c}_{n}_[0-9]*.webp')):
            h = os.path.basename(g)[:-5].split('_')[3:] or ['0']; h = h[0]; S = cv2.imread(g, cv2.IMREAD_UNCHANGED)
            if S is None: continue
            Y = (S[..., 2].astype(np.float32) / 255) ** 2; ref = float(np.percentile(Y[Y > 0], 90)) if (Y > 0).any() else 1
            for cf, (x, y, w, hh) in zip(CF, CI):
                px = float(cf[14]);
                if min(w, hh) < .7 * px or px < 4: continue
                s = gaussian_filter(Y[y:y + hh, x:x + w], max(.6, .06 * px), mode='nearest'); m = s.copy(); hh, w = s.shape
                if min(w, hh) < 3: continue
                for _ in range(4):
                    j = int(np.argmax(m)); v, u = divmod(j, w); pk = float(m[v, u])
                    if pk < .16 * ref: break
                    closed = 0
                    for r in (.3, .45, .6, .75):
                        a = np.linspace(0, 2 * np.pi, 16, endpoint=False); uu, vv = np.round(u + np.cos(a) * r * px).astype(int), np.round(v + np.sin(a) * r * px).astype(int); ok = (uu >= 0) & (uu < w) & (vv >= 0) & (vv < hh)
                        if ok.sum() >= 13 and (s[vv[ok], uu[ok]] < .6 * pk).all(): closed = r; break
                    if closed:
                        P = cf[0:3] + (u - 1.5) / px * cf[3:6] + (v - 1.5) / px * cf[6:9]; N = cf[9:12]; d = [(float(np.linalg.norm(e - P)), e) for e in E9 if float(np.dot(e - P, N)) > -.05]; near = min(d, key=lambda q: q[0])[0] if d else 99
                        if near > 1.75:
                            n9 += 1; t = np.array([-N[2], 0, N[0]]) if abs(N[1]) < .7 else np.array([1., 0, 0]); e = P + N * 1.5 + t * .35 + (np.array([0, .25, 0]) if abs(N[1]) < .7 else np.array([0, 0, .9])); LENS.setdefault(f'{n}.{h}', []).append([f'{n}_{h}-{n9}', *[round(float(q), 3) for q in e], *[round(float(q), 3) for q in P], 60]); print(c, 'place', n, 'hour', h, 'at', np.round(P, 2).tolist(), 'facing', np.round(N, 1).tolist(), 'falls off within %.2f m' % closed, 'as bright as %.2f of the room\'s bright' % (pk / ref), 'NO LAMP nearer than %.1f m' % near)
                    yy, xx = np.ogrid[:hh, :w]; m[(yy - v) ** 2 + (xx - u) ** 2 < (1.1 * px) ** 2] = 0
    if LENS: json.dump(LENS, open(f'{OUT}/{c}.places.json', 'w'))
    tot += n9; print(c, n9, 'round spots with no lamp', flush=True)
print(tot, 'in all SPOTS_DONE')
