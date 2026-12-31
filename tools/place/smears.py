"""smears.py <chapter> [place ...]: DARK SMEARS ON A WALL THAT ARE NO SHADOW ONE WOULD PAINT (31 Dec 2026: a clock four centimetres thick had a black cloud beside it like soot, in episode 4 chapter 4). The light's sheet has a point every five centimetres or so; what a small thing hung on a wall throws is finer than that, and comes out as a blur. Every wall of every place's sheet: small spots much darker than the wall about them, away from its edges; with what hangs there (from what the place was written down with), worst first.
     /home/user/mpenv/bin/python tools/place/smears.py e4c4      FILM=<folder of take.mjs, /tmp/film> SHEETS=<assets>"""
import sys, os, json, glob, numpy as np; from PIL import Image, ImageDraw; from scipy.ndimage import median_filter, label, gaussian_filter, uniform_filter; R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); A = [a for a in sys.argv[1:] if not a.startswith('--')]; CH = A[0]; WANT = A[1:]; D = (os.environ.get('FILM') or '/tmp/film') + '/' + CH; SH = os.environ.get('SHEETS') or R + '/assets'
J = json.load(open(D + '/fine.json')); OUT = []
for n in sorted(J, key=int):
    if WANT and n not in WANT or not os.path.exists(f'{D}/{n}.charts'): continue
    b = open(f'{D}/{n}.charts', 'rb').read(); nC, W, H = (int(v) for v in np.frombuffer(b, np.uint32, 3)); CF = np.zeros((nC, 15), np.float64); CI = np.zeros((nC, 4), int); o = 12
    for i in range(nC): CF[i] = np.frombuffer(b, np.float32, 15, o); CI[i] = np.frombuffer(b, np.int32, 4, o + 60); o += 76
    g = open(f'{D}/{n}.gin', 'rb').read(); nt, nl, ne = (int(v) for v in np.frombuffer(g, np.uint32, 3, 28)); T = np.frombuffer(g, np.float32, nt * 16, 40 + 4 * 13).reshape(nt, 16); M = T[:, :9].reshape(-1, 3, 3); mid = M.mean(1); eyes = np.frombuffer(g, np.float32, ne * 3, 40 + 4 * 13 + 4 * (nt * 16 + nl * 14)).reshape(-1, 3)
    for f in sorted(glob.glob(f'{SH}/film_{CH}_{n}.webp') + glob.glob(f'{SH}/film_{CH}_{n}_*.webp')):
        V = np.asarray(Image.open(f).convert('RGBA')).astype(np.float64)[..., 0] / 255
        if V.shape != (H, W): continue
        V = V ** 2
        for i in range(nC):
            c = CF[i]; x, y, w, h = CI[i]
            if abs(c[10]) > .3 or min(c[12], c[13]) < .8 or min(w, h) < 14: continue
            v = V[y + 2:y + h - 2, x + 2:x + w - 2]; q = c[14]; k = max(3, int(round(q * .9)) | 1); m = median_filter(v, size=min(k, 41), mode='nearest'); d = (v < .45 * m) & (m > .02); e = max(2, int(q * .12)); d[:e] = d[-e:] = False; d[:, :e] = d[:, -e:] = False; L, N = label(d)
            if not N: continue
            # (what is covered by the very thing that hangs there is seen by nobody: only what shows round it counts)
            r9 = (M - c[0:3]) @ c[9:12]; k9 = np.nonzero((r9.min(1) < .16) & (r9.max(1) > .004) & (np.abs((mid - c[0:3] - c[3:6] * c[12] / 2 - c[6:9] * c[13] / 2) @ c[3:6]) < c[12] / 2 + .5) & (np.abs((mid - c[0:3] - c[3:6] * c[12] / 2 - c[6:9] * c[13] / 2) @ c[6:9]) < c[13] / 2 + .5))[0]; cov = Image.new('L', (v.shape[1], v.shape[0])); dr = ImageDraw.Draw(cov); uu = ((M[k9] - c[0:3]) @ c[3:6]) * q - .5; vv = ((M[k9] - c[0:3]) @ c[6:9]) * q - .5
            for a9, b9 in zip(uu.tolist(), vv.tolist()): dr.polygon(list(zip(a9, b9)), fill=255, outline=255)
            d &= np.asarray(cov) == 0; L, N = label(d)
            for j in range(1, N + 1):
                ys, xs = np.nonzero(L == j); ar = len(ys) / q ** 2
                if ar < .006 or ar > .35: continue
                P = c[0:3] + (xs.mean() + .5) / q * c[3:6] + (ys.mean() + .5) / q * c[6:9]; de = float(np.sqrt(((eyes - P) ** 2).sum(1).min())); dark = float((v[ys, xs] / m[ys, xs]).mean()); near = (np.abs((mid - P) @ c[9:12] - .06) < .10) & (np.linalg.norm(mid - P, axis=1) < .45); OUT.append((ar * (1 - dark) / (1 + de * .25), ar, dark, de, P, os.path.basename(f), int(near.sum()), float(q)))
OUT.sort(key=lambda t: -t[0])
for s, ar, dark, de, P, f, k, q in OUT[:int(os.environ.get('SHOW', 8))]: print('  %.3f  %.2f square metres at %.2f of the wall about it, %s, %.1f m from his lens, %s, %d pieces of something there, %.0f points a metre' % (s, ar, dark, np.round(P, 2).tolist(), de, f, k, q))
print('SMEARS', CH, len(OUT), 'spots,', round(sum(t[0] for t in OUT), 3), 'in all')
