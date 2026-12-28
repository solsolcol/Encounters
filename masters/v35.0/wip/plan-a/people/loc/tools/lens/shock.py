# shock.py <npz ...> : the blows in a lens: inside a shot, a jump of the picture out of a calm of half a second, how far, how soon at its height, how long it rings
import sys, numpy as np, os; from lens import shots, fill
from scipy.signal import butter, sosfiltfilt
O = []
for p in sys.argv[1:]:
    d = np.load(p); R = d['R'].astype(float); f = float(d['fps']); cut = [0] + list(np.flatnonzero(R[:, 0] > 0)) + [len(R)]
    for a, b in zip(cut, cut[1:]):
        r = R[a:b]
        if len(r) < 30: continue
        M = [fill(np.where(r[:, 5] >= 8, r[:, k], np.nan)) for k in (1, 2, 4)]
        if any(m is None for m in M) or np.isfinite(r[:, 1]).mean() < 0.7: continue
        v = np.hypot(M[0], M[1]) * 100 * f; n = len(v)                      # % of the height a second
        i = 15
        while i < n - 6:
            calm = np.percentile(v[max(0, i - 15):i - 1], 80)
            if v[i] > 25 and v[i] > 5 * max(2.0, calm):
                w = slice(i - 1, min(n, i + 40)); X = np.cumsum(np.stack([M[0][w], M[1][w]], 1), 0) * 100; ro = np.degrees(np.cumsum(M[2][w])); lo = butter(2, 0.8 / (f / 2), output='sos')
                off = np.hypot(X[:, 0], X[:, 1]); pk = int(np.argmax(off[:12])); back = off[min(len(off) - 1, pk + 6)]; tail = np.hypot(*np.diff(X[-15:], axis=0).T).mean() * f if len(X) > 16 else 0
                O.append((os.path.basename(p), float(d['a']) + (a + i) / f, float(v[max(0, i):i + 6].max()), off[pk], (pk + 1) / f, back, np.abs(ro[:12]).max(), calm)); i += 30
            i += 1
print(len(O), 'jumps'); 
for q in O: print('%-8s %7.1f s  peak speed %5.0f %%H/s  how far %5.1f %%H  in %.2f s  6 pictures later %5.1f %%H  roll %.2f°  calm before %.1f' % q)
