"""unsmear.py <chapter> [chapter ...]: NO SOOT BESIDE A CLOCK (31 Dec 2026; smears.py says where). The light's sheet has a point every two to ten centimetres; what a clock, a frame, a switch throws on its wall is finer than that, and came out as a black cloud beside it. Here, after filmpack.py and finepack.py: on every wall of every place's sheet, a dark spot no larger than a small table that has nothing standing deeper than a hand's breadth before it is lifted
   to a faint soft shade; what a shelf, a cupboard, a person's height of furniture throws stays as it was gathered. The shapes are read from the game's own list of its faces (fine_<chapter>.bin), so it may be run at any time; what stands before a wall from the place as it was written down (FILM=<folder>/<chapter>/<n>.gin). Run twice it changes nothing more.
     /home/user/mpenv/bin/python tools/place/unsmear.py e4c4 [--dry]"""
import sys, os, json, glob, gzip, numpy as np; from PIL import Image; from scipy.ndimage import median_filter, label, gaussian_filter, binary_dilation; R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); DRY = '--dry' in sys.argv; SH = os.environ.get('SHEETS') or R + '/assets'; F0 = (os.environ.get('FILM') or '/tmp/film').split(':')
# a surface whose dark spots are none whatever stands near it: the board over his desk (episode 3 chapter 5), where other papers hang at other hours
SURE = {'e3c5': {'0': [(-.87, 1.2, -1.78)]}}
for CH in [a for a in sys.argv[1:] if not a.startswith('--')]:
    J = json.loads(gzip.decompress(open(f'{SH}/fine_{CH}.bin', 'rb').read())); say = []
    for n in sorted(J, key=int):
        S = J[n]; files = [f for f in sorted(glob.glob(f'{SH}/film_{CH}_{n}.webp') + glob.glob(f'{SH}/film_{CH}_{n}_*.webp'))]
        if not S.get('w') or not files: continue
        gi = next((f'{d}/{CH}/{n}.gin' for d in F0 if os.path.exists(f'{d}/{CH}/{n}.gin')), None); M = None
        if gi: g = open(gi, 'rb').read(); nt = int(np.frombuffer(g, np.uint32, 1, 28)[0]); M = np.frombuffer(g, np.float32, nt * 16, 40 + 4 * 13).reshape(nt, 16)[:, :9].reshape(-1, 3, 3).astype(np.float64); mid = M.mean(1); nl, ne = (int(v) for v in np.frombuffer(g, np.uint32, 2, 32)); eyes = np.frombuffer(g, np.float32, ne * 3, 40 + 4 * 13 + 4 * (nt * 16 + nl * 14)).reshape(-1, 3)
        faces = {}
        for t in S['things']:
            for f in t['f']: faces[tuple(f[12:16])] = f
        # (a notice board too: what is pinned to it at one hour left its shade there at another)
        walls = [f for f in faces.values() if abs(f[7]) < .3 and min(f[9], f[10]) >= .3 and max(f[9], f[10]) >= .45 and min(f[14], f[15]) >= 10 and f[11] >= 14]; pre = []
        for f in walls:
            o, a, N = (np.array(f[i:i + 3], np.float64) for i in (0, 3, 6)); b = np.cross(N, a); r9 = None
            if M is not None: q = mid - o; u, v, r = q @ a, q @ b, q @ N; k = (u > -.4) & (u < f[9] + .4) & (v > -.4) & (v < f[10] + .4) & (r > .004) & (r < .9); T9 = M[k] - o; r9 = (T9 @ a, T9 @ b, T9 @ N)
            pre.append((f, r9))
        for fn in files:
            im = np.asarray(Image.open(fn).convert('RGBA')).copy(); V = (im[..., 0].astype(np.float64) / 255) ** 2; n0 = 0; ar9 = 0
            if V.shape != (S['h'], S['w']): print(CH, os.path.basename(fn), 'of another size'); continue
            for f, r9 in pre:
                x, y, w, h = (int(v) for v in f[12:16]); q = f[11]; sure = any(max(abs(f[i] - z[i]) for i in range(3)) < .03 for z in SURE.get(CH, {}).get(n, [])); v = V[y + 2:y + h - 2, x + 2:x + w - 2]; m = median_filter(v, size=min(max(3, int(round(q * .95)) | 1), 45), mode='nearest'); d = (v < .74 * m) & (m > .008); L, N9 = label(d); lift = np.zeros(v.shape, bool)
                for j in range(1, N9 + 1):
                    ys, xs = np.nonzero(L == j); A = len(ys) / q ** 2
                    if A > .42 or v[ys, xs].min() > .62 * m[ys, xs].max(): continue
                    # (near his lens, where one sees it: what small things throw on a house across the street is what gives it its depth)
                    if M is not None and np.sqrt(((eyes - (np.array(f[0:3]) + (xs.mean() + .5) / q * np.array(f[3:6]) + (ys.mean() + .5) / q * np.cross(f[6:9], f[3:6]))) ** 2).sum(1)).min() > 7: continue
                    # (the soft shade along a corner, under a ceiling, over a skirting: it hugs the wall's edge, and is as it should be)
                    ed9 = np.minimum(np.minimum(ys, v.shape[0] - 1 - ys), np.minimum(xs, v.shape[1] - 1 - xs))
                    if not sure and ed9.min() <= 1 and ed9.max() / q < .17: continue
                    if not sure and r9 is not None and len(r9[0]):
                        u0, u1, v0, v1 = xs.min() / q - .18, xs.max() / q + .18, ys.min() / q - .18, ys.max() / q + .18; inn = ((r9[0] > u0) & (r9[0] < u1) & (r9[1] > v0) & (r9[1] < v1)).any(1)
                        if inn.any() and float(np.percentile(r9[2][inn].max(1), 97)) > .15: continue      # (something that stands out from the wall: its shade is a shade)
                    elif r9 is None and A > .2: continue
                    lift[ys, xs] = True; n0 += 1; ar9 += A
                if lift.any(): k = np.clip(gaussian_filter(binary_dilation(lift, iterations=max(1, int(q * .05))).astype(np.float64), max(.8, q * .03)), 0, 1); t = np.minimum(v, m) / np.maximum(m, 1e-6); up = np.where(v < m, m * np.maximum(t, 1e-3) ** .16, v); V[y + 2:y + h - 2, x + 2:x + w - 2] = v * (1 - k) + up * k
            if n0:
                new = np.sqrt(np.clip(V, 0, 1)) * 255; ch = np.abs(new - im[..., 0]) > .75; im[..., 0] = np.where(ch, np.clip(new + np.random.default_rng(7).random(new.shape) - .5, 0, 255), im[..., 0]).astype(np.uint8); say.append('%s %d spots %.1f m2' % (os.path.basename(fn)[5:-5], n0, ar9))
                if not DRY: Image.fromarray(im, 'RGBA').save(fn, lossless=True, quality=70, method=4, exact=True)
    print('UNSMEAR', CH, '; '.join(say) or 'nothing')
