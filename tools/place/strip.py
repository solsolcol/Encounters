"""strip.py <folder his> <folder new> <out.jpg> <chapter:film:seconds> ... : WHAT FLICKER.MJS POINTS AT, SEEN (31 Dec 2026): six pictures about that moment, a tenth of a second apart, his above, the new one below. On the machine where the small pictures lie"""
import sys, json, os, numpy as np, cv2
A, B, OUT = sys.argv[1:4]; R = []
for q in sys.argv[4:]:
    c, n, t = q.split(':'); t = float(t); rows = []; J = json.load(open(f'{B}/{c}/{n}-phone.json')); w, h = J['small']; at = np.array(J.get('at') or [i / 10 for i in range(100000)], float); S = w * h * 3; fa, fb = (np.memmap(f'{d}/{c}/{n}-phone.rgb', np.uint8, 'r') for d in (A, B)); N = min(len(fa), len(fb)) // S; k = int(np.abs(at[:N] - t).argmin()); I = []
    for i in range(k - 3, k + 3):
        if i < 0 or i >= N: continue
        p = [cv2.cvtColor(np.array(f[i * S:(i + 1) * S]).reshape(h, w, 3), cv2.COLOR_RGB2BGR) for f in (fa, fb)]; p = [cv2.resize(x, (int(w * 210 / h), 210)) for x in p]; cv2.putText(p[0], '%.1f' % at[i], (3, 12), 0, .38, (0, 255, 255), 1); I.append(np.vstack(p))
    im = np.hstack(I); bar = np.zeros((16, im.shape[1], 3), np.uint8); cv2.putText(bar, f'{c} {n} {t}: his above, now below', (3, 12), 0, .4, (255, 255, 255), 1); R.append(np.pad(np.vstack([bar, im]), ((0, 4), (0, 8), (0, 0))))
W = max(1, int(os.environ.get('COLS', 3))); rows = [R[i:i + W] for i in range(0, len(R), W)]; X = max(sum(x.shape[1] for x in r) for r in rows); im = np.vstack([np.pad(np.hstack([np.pad(x, ((0, max(y.shape[0] for y in r) - x.shape[0]), (0, 0), (0, 0))) for x in r]), ((0, 0), (0, X - sum(x.shape[1] for x in r)), (0, 0))) for r in rows]); cv2.imwrite(OUT, im, [1, 86]); print(im.shape)
