# heads.py <before> <after> : a face cut by the picture's edge or by the film's black bars, theirs apart: moments a head that is the shot's own (near enough and wide enough) leaves the picture, before and after
import sys, json, numpy as np, os; import shots as SH; from shots import load, shots
def bad(D, f):
    SH.D = D; d = load(f); asp = d['asp']; o = {}
    for s in shots(d):
        for w, h in s['F'].items():
            hw = h[:, 3] * 0.62 / asp; vis = (np.abs(h[:, 0]) < 1.25) & (np.abs(h[:, 1]) < 1.2) & (h[:, 3] > 0.075) & (h[:, 4] > 0.25); 
            if vis.mean() < 0.35: continue
            e = vis & ((np.abs(h[:, 0]) + hw > 1.0) | (h[:, 1] + h[:, 3] * 1.15 > 0.84 + 0.10) | (h[:, 1] - h[:, 3] * 0.9 < -0.84))
            o[(d['film'], s['name'], round(s['t0'], 1), w)] = (e.mean(), float(np.max(np.abs(h[vis, 0]) + hw[vis])) if vis.any() else 0, float(np.max(h[vis, 1] + h[vis, 3] * 1.15)) if vis.any() else 0, s['dur'], float(np.median(h[:, 3]) * 0.65))
    return o
A, B = sys.argv[1], sys.argv[2]
for N in ('phone', 'desk'):
    n = [0, 0]
    for f in sorted(os.listdir(B)):
        if not f.endswith('.' + N + '.json') or not os.path.exists(os.path.join(A, f)): continue
        a, b = bad(A, f), bad(B, f); ka = {(k[0], k[1], k[3]): [] for k in a}
        for k, v in a.items(): ka[(k[0], k[1], k[3])].append((k[2], v)); n[0] += v[0] > 0.1
        for k, v in b.items():
            n[1] += v[0] > 0.1; q = [x for x in ka.get((k[0], k[1], k[3]), []) if abs(x[0] - k[2]) < 1.2]; was = q[0][1] if q else None
            if v[0] > 0.1 and (was is None or v[0] > was[0] + 0.1): print(N, *k, 'cut %.0f %% of its time (was %s), side %.2f top %.2f, face %.0f %%H, %.1f s' % (100 * v[0], '%.0f %%' % (100 * was[0]) if was else 'not there', v[1], v[2], 100 * v[4], v[3]))
    print('==', N, 'shots with a face cut for a tenth of their time: before', n[0], 'after', n[1])
