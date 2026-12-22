# v33.0 (R69) · THE TAXI'S CABIN, step 4b: THE BAKED LIGHT WITHOUT ITS GRAIN. cabsmooth.py <dir of cabpack.py>   (a python with scipy)
#   The first cut was read at each point with too few rays: the roof's lining showed clouds a hand wide, and a point lying inside another part read
#   black and drew a dark diamond over its neighbours. Each point's light is the average of the points within 7 cm facing its way (none across a fold),
#   weighed by nearness; one far darker than most round it takes theirs.
import json, sys, numpy as np
from scipy.spatial import cKDTree
d = sys.argv[1]; J = json.load(open(d + '/cab.json')); m = J['pieces']['cab']; rd = lambda q, n: np.fromfile(d + '/' + q['file'], q['type']).reshape(-1, n)
P, N = rd(m['pos'], 3).astype(np.float64), rd(m['nor'], 3); L = np.concatenate([rd(m['l0'], 4), rd(m['l1'], 4)], 1).astype(np.float64) ** 2; T = cKDTree(P); K = 40; R = 0.07
def go(L, R, K, sharp):
    out = np.empty_like(L)
    for s in range(0, len(P), 20000):
        dd, ii = T.query(P[s:s + 20000], k=K, distance_upper_bound=R, workers=4); ok = np.isfinite(dd); ii = np.where(ok, ii, 0); w = np.where(ok, np.exp(-(dd / (R * 0.5)) ** 2), 0) * np.clip((N[ii] * N[s:s + 20000][:, None]).sum(2), 0, 1) ** sharp; Q = L[ii]
        md = np.median(np.where((w > 1e-3)[..., None], Q, np.nan), axis=1) if False else None
        out[s:s + 20000] = (Q * w[..., None]).sum(1) / np.maximum(w.sum(1), 1e-9)[:, None]
    return out
A = go(L, R, K, 8); bad = L < 0.35 * A; L1 = np.where(bad, A, L); S = go(L1, R, K, 12); S = go(S, 0.05, 24, 12)
print('points far darker than their neighbours', bad.any(1).sum(), '| grain before', np.round(np.abs(L1 - S).mean(0) / S.mean(0), 3))
S = np.sqrt(np.clip(S, 0, 1)).astype(np.float32); S[:, :4].tofile(d + '/' + m['l0']['file']); S[:, 4:].tofile(d + '/' + m['l1']['file'])
