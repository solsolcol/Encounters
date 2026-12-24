# lens.py <npz ...> [--each] : the numbers of a lens out of cam.py's reading. Per shot: its length; what its movement is once the way it means to go (all under 0.35 a second) is taken off: the hand, in shares of the picture's height, band by band;
# the slow part's speed; the push; the face's size; how much sharper a face is than its room
import sys, numpy as np, os; from scipy.signal import butter, sosfiltfilt, periodogram
EACH = '--each' in sys.argv; fs = [a for a in sys.argv[1:] if not a.startswith('--')]
def fill(a):
    b = np.isnan(a);
    if b.all(): return None
    a = a.copy(); a[b] = np.interp(np.flatnonzero(b), np.flatnonzero(~b), a[~b]); return a
def shots(p):
    d = np.load(p); R = d['R'].astype(float); F = d['F'].astype(float); f = float(d['fps']); n = len(R); cut = [0] + list(np.flatnonzero(R[:, 0] > 0)) + [n]; asp = float(d['W']) / float(d['H']); o = []
    for a, b in zip(cut, cut[1:]):
        r = R[a:b]; T = (b - a) / f; q = dict(src=os.path.basename(p)[:-4], t=float(d['a']) + a / f, dur=T, dark=float(np.mean(r[:, 7])), ends=(a == 0) or (b == n)); fc = F[(F[:, 0] >= a) & (F[:, 0] < b)]; q['face'] = float(np.median(fc[:, 5])) if len(fc) and (fc[:, 1] > 0).mean() > 0.5 else 0.0; q['two'] = float((fc[:, 1] > 1).mean()) if len(fc) else 0.0
        sh = fc[(fc[:, 11] > 0) & (fc[:, 12] > 0)] if len(fc) else fc; q['soft'] = float(np.median(sh[:, 11] / sh[:, 12])) if len(sh) else np.nan
        q['seen'] = float(np.isfinite(r[1:, 1]).mean()) if len(r) > 1 else 0; q['asp'] = asp
        if T >= 1.2 and q['seen'] > 0.7:
            M = [fill(np.where(r[:, 5] >= 8, r[:, k], np.nan)) for k in (1, 2, 3, 4)]
            if all(m is not None for m in M):
                X = [np.cumsum(np.concatenate([[0], m[1:]])) for m in M]; v = [np.gradient(x) * f for x in X]; q['slow'] = {}; q['band'] = {}
                lo = butter(2, 0.35 / (f / 2), output='sos'); S = [sosfiltfilt(lo, x, padlen=min(len(x) - 1, 60)) if len(x) > 12 else x for x in X]; H = [x - s for x, s in zip(X, S)]; m = slice(int(0.2 * f), len(X[0]) - int(0.2 * f))
                q['hand'] = [float(np.std(h[m])) for h in H]; q['speed'] = [float(np.median(np.abs(np.gradient(s) * f)[m])) for s in S]; q['go'] = [float(np.percentile(np.hypot(v[0], v[1]), 50)), float(np.percentile(np.hypot(v[0], v[1]), 95))]; q['push'] = float((S[2][-1] - S[2][0]) / T); q['path'] = float(np.hypot(S[0][-1] - S[0][0], S[1][-1] - S[1][0]))
                for nm, k in (('x', 0), ('y', 1), ('roll', 3), ('scale', 2)):
                    fr, P = periodogram(X[k] - np.polyval(np.polyfit(np.arange(len(X[k])), X[k], 1), np.arange(len(X[k]))), fs=f, window='hann'); q['band'][nm] = [float(np.sqrt(P[(fr >= u) & (fr < w)].sum() * (fr[1] - fr[0]))) for u, w in ((0.1, 0.35), (0.35, 0.8), (0.8, 1.6), (1.6, 3.2), (3.2, 7.0))]
        o.append(q)
    return o
if __name__ == '__main__':
    A = [q for p in fs for q in shots(p)]
    if EACH:
        for q in A:
            if 'hand' in q: print('%-14s %7.1f %5.1fs face %.2f seen %.2f | hand x %.3f y %.3f roll %.3f° scale %.3f %%H | slow %.2f %.2f %%H/s push %+.2f %%/s | go 50 %.2f 95 %.2f' % (q['src'][:14], q['t'], q['dur'], q['face'], q['seen'], q['hand'][0] * 100, q['hand'][1] * 100, np.degrees(q['hand'][3]), q['hand'][2] * 100, q['speed'][0] * 100, q['speed'][1] * 100, q['push'] * 100, q['go'][0] * 100, q['go'][1] * 100))
            else: print('%-14s %7.1f %5.1fs face %.2f seen %.2f' % (q['src'][:14], q['t'], q['dur'], q['face'], q['seen']))
