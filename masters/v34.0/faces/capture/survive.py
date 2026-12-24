# survive.py: how much of the acting arrives. For every clip: the real face's measures against the same measures on the driven ICT face: correlation, gain (how large the movement is beside the real one), lag, jitter
import numpy as np, sys, solve as S, ictdraw as D, feats as FT, cal
from scipy.signal import butter, filtfilt
E = D.EXPN; LIP = [i for i, n in enumerate(E) if n.startswith(('mouth', 'jaw'))]; LID = [i for i, n in enumerate(E) if n.startswith(('eyeBlink', 'eyeWide', 'eyeLook'))]; REST = [i for i in range(53) if i not in LIP and i not in LID]
def lp(w, fps, fc, o=2):
    if fc >= fps / 2 - .5: return w
    b, a = butter(o, fc / (fps / 2)); return np.clip(filtfilt(b, a, w, axis=0, padlen=min(9, len(w) - 1)), 0, 1)
def euro(w, fps, fmin=1.8, beta=0.04):
    a = lambda fc: 1 / (1 + fps / (2 * np.pi * fc)); x = w[0].copy(); dx = np.zeros_like(x); out = [x.copy()]
    for v in w[1:]:
        d = (v - x) * fps; dx = dx + a(1.0) * (d - dx); fc = fmin + beta * np.abs(dx) * 100 / 100; k = 1 / (1 + fps / (2 * np.pi * fc)); x = x + k * (v - x); out.append(x.copy())
    return np.array(out)
def lagof(r, m, fps):
    up = 8; t = np.arange(len(r)); T = np.linspace(0, len(r) - 1, (len(r) - 1) * up + 1); a = np.interp(T, t, r - r.mean()); b = np.interp(T, t, m - m.mean()); best = (-9, 0)
    for L in range(-4 * up, 4 * up + 1):
        p = a[max(0, -L):len(a) - max(0, L)]; q = b[max(0, L):len(b) - max(0, -L)]; c = (p @ q) / (np.linalg.norm(p) * np.linalg.norm(q) + 1e-12)
        if c > best[0]: best = (c, L)
    return best[1] / up / fps * 1000
K = ['mouthOpen', 'mouthWide', 'corners', 'browInner', 'browOuter', 'browGap', 'eyeOpen', 'irisLow']; acc = {}
for a in ('1052', '1063', '1091', '1001'):
    c = np.load(f'e-{a}.npz'); base = c['base']; fs = [str(f) for f in c['files']]
    for i, f in enumerate(fs):
        z = np.load(f); x, ok = S.prep(z); fps = float(z['fps']); FT.D3 = base; r = FT.F(FT.head(x, c[f'R{i}'], c[f'st{i}'])); w = np.nan_to_num(c[f'w{i}']); mp = FT.mpmap(np.nan_to_num(z['b']), [str(n) for n in z['names']])
        reg = w.copy(); reg[:, LIP] = lp(w[:, LIP], fps, 9); reg[:, REST] = lp(w[:, REST], fps, 5); reg[:, LID] = lp(w[:, LID], fps, 12)
        R = {'tracker 52': mp, 'my solve, raw': w, 'solve, 6 Hz both ways': lp(w, fps, 6), 'solve, by region': reg, 'solve, one-euro (live)': euro(w, fps)}
        for nm, ww in R.items():
            m = FT.F(FT.model(ww))
            for k in K:
                p, q = r[k], m[k]; sp = np.percentile(p, 95) - np.percentile(p, 5)
                if sp < {'mouthOpen': .06, 'mouthWide': .05, 'corners': .03, 'browInner': .025, 'browOuter': .025, 'browGap': .025, 'eyeOpen': .025, 'irisLow': .12}[k]: continue   # nothing to carry in this clip
                cc = np.corrcoef(p, q)[0, 1]; g = np.polyfit(p, q, 1)[0]; j = lambda v: np.sqrt(np.mean((v[2:] - 2 * v[1:-1] + v[:-2]) ** 2)); acc.setdefault((nm, k), []).append((cc, g, lagof(p, q, fps), j(q) / (j(p) + 1e-9), sp))
print('%-24s' % 'route' + ' '.join('%-22s' % k for k in K)); print(' (each: correlation / gain / lag ms / trembling beside the real one; clips counted)')
for nm in ['tracker 52', 'my solve, raw', 'solve, 6 Hz both ways', 'solve, by region', 'solve, one-euro (live)']:
    print('%-24s' % nm + ' '.join('%-22s' % ('%.2f/%.2f/%+.0f/%.1f (%d)' % (*np.median(np.array(acc[(nm, k)])[:, :4], 0), len(acc[(nm, k)])) if (nm, k) in acc else '-') for k in K))
