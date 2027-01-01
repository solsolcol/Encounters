"""lightfit.py <ph_key> ... · DOES EACH PIECE WEAR ITS OWN LIGHT? (1 Jan 2027) A place's light is worked out on one machine and was laid down on another, and the two cut and packed thousands of tiny pieces in a slightly different order: a row of
shophouses wore its mouldings black, white and yellow at random, and no check of whole pictures said so. Asked here of the files the game is sent: two pieces side by side, facing the same way on the same plane, stand in nearly the same light.
Printed: how far such neighbours differ, beside how far the same pieces would differ with their light dealt out at random among pieces of their own size (1.00 = no better than chance; a place that wears its own light reads well under .6), by size of piece."""
import sys, json, subprocess, numpy as np, os; from PIL import Image; from scipy.spatial import cKDTree; from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); T = os.environ.get('TMP9', '/tmp/lf'); os.makedirs(T, exist_ok=True); W = os.environ.get('ASSETS', R + '/assets')
def one(key, pages=None):
    f = T + '/' + key + '.bin'; subprocess.run(['node', R + '/tools/stage/lightfit.mjs', W + '/' + key + '.glb', f], check=True); J = json.load(open(f + '.json')); b = np.fromfile(f, np.uint8); V = b[:J['n'] * 32].view(np.float32).reshape(-1, 8); I = b[J['n'] * 32:].view(np.uint32).reshape(-1, 3)
    names = sorted({p[0] for p in J['parts']}); L = np.zeros(J['n'], np.float32); tri = np.repeat([names.index(p[0]) for p in J['parts']], [int(p[2]) for p in J['parts']]); pg = np.zeros(J['n'], int); pg[I.ravel()] = np.repeat(tri, 3); got = []
    for i, nm in enumerate(names):
        k = nm.split('_')[-1]; p = W + '/' + key + k + '.webp'
        if not os.path.exists(p): continue
        im = np.asarray(Image.open(p).convert('RGB')).astype(np.float32).mean(2) / 255; h, w = im.shape; m = pg == i; u = V[m, 6:8]; L[m] = im[np.clip((u[:, 1] * h).astype(int), 0, h - 1), np.clip((u[:, 0] * w).astype(int), 0, w - 1)]; got.append(k)
    e = np.concatenate([I[:, :2], I[:, 1:]]); n, lab = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(J['n'],) * 2), False); c = np.bincount(lab, minlength=n); mean = lambda x: np.bincount(lab, x, n) / c
    P = np.stack([mean(V[:, i]) for i in range(3)], 1); N = np.stack([mean(V[:, i]) for i in range(3, 6)], 1); N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9; li = mean(L); S = np.zeros(n); d = np.linalg.norm(V[:, :3] - P[lab], axis=1); np.maximum.at(S, lab, d); q = np.array([pg[0]] * n); q[lab] = pg
    ok = li > 0; pr = cKDTree(P).query_pairs(.45, output_type='ndarray'); a, b_ = pr[:, 0], pr[:, 1]; s = (np.abs((N[a] * N[b_]).sum(1)) > .985) & ((N[a] * N[b_]).sum(1) > 0) & (np.abs(((P[b_] - P[a]) * N[a]).sum(1)) < .05) & ok[a] & ok[b_]; a, b_ = a[s], b_[s]; lg = np.log(li + .01); out = []; rng = np.random.default_rng(3)
    for lo, hi in ((0, .03), (.03, .08), (.08, .3)):
        m = (S[a] >= lo) & (S[a] < hi) & (S[b_] >= lo) & (S[b_] < hi); k = int(m.sum())
        if k < 60: out.append('%.2f-%.2f m: %d pairs' % (lo, hi, k)); continue
        r = np.abs(lg[a[m]] - lg[b_[m]]).mean(); g = np.where((S >= lo) & (S < hi) & ok)[0]; sh = lg.copy()      # dealt out at random among pieces of nearly the same size on the same sheet
        o = g[np.lexsort((S[g].round(3), q[g]))]; B = 24; [sh.__setitem__(o[i:i + B], rng.permutation(lg[o[i:i + B]])) for i in range(0, len(o), B)]; z = np.abs(sh[a[m]] - sh[b_[m]]).mean(); out.append('%.2f-%.2f m: %d pairs differ %.3f, by chance %.3f = %.2f' % (lo, hi, k, r, z, r / max(z, 1e-6)))
    print(key, 'pages', got, n, 'pieces ·', ' | '.join(out), flush=True)
for k in sys.argv[1:]:
    try: one(k)
    except Exception as e: print(k, 'NOT READ', repr(e)[:160])
