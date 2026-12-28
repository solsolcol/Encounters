#!/usr/bin/env python3
"""tools/cloth.py · THE CLOTH OF A BODY MADE HERE, SEEN NEAR (28 Dec 2026, v35.0; six judges and the new films' near pictures: "her blouse has torn wedges at both armpits", "collars that end in a ragged skin-coloured
fringe"). Two faults of every body the generator and its rig-maker gave us, each mended in the finished file by the smallest change there is: no point moves, no triangle is added or taken, no take is touched, nobody is made again (R200).

  python tools/cloth.py <in.glb> <out.glb> [--like <the same person's full body>] [--ties 2.0] [--no-line] [--no-ties] [--pre <scratch prefix>]        (python with numpy, scipy, cv2; node's packages beside tools/)

1. THE TIES (which bones hold each point of the shirt). A shirt as it is modelled has folds, the deepest from the armpit to the breast. The rig-maker ties the cloth over a fold to the arm and the collar bone and the cloth under it to the back, in steps, and drops each point's fifth bone: a library take carries our
   shoulders 4 to 8 cm from where they were modelled (its collar bones turned 20 to 39 degrees), so one side of the fold slides over the other, the fold turns inside out and stands open like a tear; the collar, tied to the left collar bone up to its middle and to the right one from there, goes into a V, or square.
   Here the ties are made a SMOOTH FUNCTION OF PLACE (a Gaussian of `--ties` centimetres in space, not along the cloth): both sides of a fold are tied alike, so a fold moves as one thing and cannot turn over. The back's bones are first told as how much, and where between them: a point is held by the two of them it lies
   between, the collar bone and the arm: four, and never a fifth to cut off (cut off, it is a step again: a jagged edge across the shirt; tried). From a third of the way up from the hips, both sleeves to the elbow, the collar; NOT the skin of the neck over the collar (a moving face is sewn to it), nor the head, the
   forearms, the hands, the trousers.
2. THE LINE between cloth and skin, round the neck and both arms. The generator painted from pictures in which the sleeves hid the arm and the collar the neck: under every edge the paint of one runs over the other, ragged. The true line is the valley under the cloth's edge: found as the cheapest cut round the neck (or the
   arm) on the body's own triangles, cheap where the surface folds inward, the paint only its adviser (a minimum cut). Every point of the sheet on the wrong side of it is painted from its own side's nearest paint, the smears under a sleeve with it, and a point the line runs through is part skin, part cloth (all of one or all of the other, the edge is a saw). The sheet is packed again (WebP); nothing else of it is changed on purpose. A lighter body's triangles are too large to show the valley: it takes the line of the full one (--like: the same person, the same place).
Run it on a file as it came, once (it says so in the file's own words, asset.extras.cloth, and refuses a second time). A moving head (p5*hf) is worked whole, its face's own part left as it is above the collar."""
import sys, os, json, subprocess, tempfile, time, argparse
import numpy as np, cv2
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix, csr_matrix
from scipy.sparse.csgraph import maximum_flow, breadth_first_order, connected_components

HERE = os.path.dirname(os.path.abspath(__file__)); TRUNK = ['Hips', 'Spine02', 'Spine01', 'Spine', 'neck']; HEAD = ['Head', 'headfront', 'head_end']; FAR = ['LeftForeArm', 'RightForeArm', 'LeftHand', 'RightHand']
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))

def read(path, pre, again=False):
    r = subprocess.run(['node', HERE + '/clothio.mjs', 'read', path, pre], capture_output=True, text=True, env=dict(os.environ, AGAIN='1') if again else None)
    if r.returncode: sys.exit('cloth: cannot open ' + path + '\n' + r.stderr[-800:])
    m = json.load(open(pre + '.json')); g = lambda n, t, c: np.fromfile(pre + '.' + n, t).reshape(-1, c); B = dict(meta=m, joints=m['joints'], ibm=g('ibm', '<f4', 16).astype(float).reshape(-1, 4, 4).transpose(0, 2, 1)); P = []; off = 0
    for k, p in enumerate(m['parts']):
        q = dict(p, pos=g(f'{k}.pos', '<f4', 3).astype(float), w=g(f'{k}.w', '<f4', 4).astype(float), j=g(f'{k}.j', '<u2', 4).astype(int), idx=g(f'{k}.idx', '<u4', 3).astype(int) + off, uv=g(f'{k}.uv', '<f4', 2).astype(float) if os.path.exists(f'{pre}.{k}.uv') else np.zeros((p['n'], 2)), off=off); off += p['n']; P.append(q)
    B['parts'] = P
    for n in ('pos', 'w', 'j', 'uv'): B[n] = np.concatenate([p[n] for p in P])
    B['w'] = B['w'] / np.maximum(B['w'].sum(1, keepdims=True), 1e-9); B['idx'] = np.concatenate([p['idx'] for p in P]); B['ofsheet'] = np.concatenate([np.full(len(p['idx']), p['sheet']) for p in P]); B['ptsheet'] = np.concatenate([np.full(p['n'], p['sheet']) for p in P])
    # the body as it was modelled, in metres, and its joints
    nd = m['nodes']; W = {}
    def world(i):
        if i not in W:
            x, y, z, w = np.array(nd[i]['r'], float) / np.linalg.norm(nd[i]['r']); L = np.eye(4); L[:3, :3] = np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]]) * np.array(nd[i]['s'], float); L[:3, 3] = nd[i]['t']; W[i] = L if nd[i]['p'] < 0 else world(nd[i]['p']) @ L
        return W[i]
    G = np.array([world(i) for i in m['jn']]); M4 = G @ B['ibm']; X4 = np.einsum('nk,nkij->nij', B['w'], M4[B['j']]); B['X'] = np.einsum('nij,nj->ni', X4[:, :3], np.c_[B['pos'], np.ones(len(B['pos']))]); B['at'] = {n: G[i][:3, 3] for i, n in enumerate(m['joints'])}
    B['img'] = cv2.imread(pre + '.img', cv2.IMREAD_COLOR) if m['sheet'] else None; return B

def dense(B):
    D = np.zeros((len(B['pos']), len(B['joints'])))
    for k in range(4): np.add.at(D, (np.arange(len(D)), B['j'][:, k]), B['w'][:, k])
    return D

def mesh(B):
    """the body's surface welded where its sheet's seams split it: places, triangles, neighbours across an edge, how sharply each edge folds inward (1/m, read over some millimetres)"""
    X = B['X']; u, iv = np.unique(np.round(X * 2e5).astype(np.int64), axis=0, return_inverse=True); iv = iv.ravel(); P = np.zeros((len(u), 3)); P[iv] = X; F = iv[B['idx']]; n = len(F)
    c = P[F].mean(1); q = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); ar = np.linalg.norm(q, axis=1) / 2; q *= 1 if (q * (c - P.mean(0))).sum() > 0 else -1; vn = np.zeros_like(P)
    for k in range(3): np.add.at(vn, F[:, k], q)
    vn /= np.linalg.norm(vn, axis=1, keepdims=True) + 1e-20; fn = vn[F].mean(1); fn /= np.linalg.norm(fn, axis=1, keepdims=True) + 1e-20
    E = np.sort(np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]), 1); f = np.tile(np.arange(n), 3); key = E[:, 0].astype(np.int64) * len(P) + E[:, 1]; o = np.argsort(key, kind='stable'); same = np.nonzero(key[o][1:] == key[o][:-1])[0]; a, b = f[o[same]], f[o[same + 1]]; e = E[o[same]]
    d = c[b] - c[a]; fold = -((fn[b] - fn[a]) * d).sum(1) / (np.linalg.norm(d, axis=1) + 1e-9) ** 2; return dict(P=P, F=F, iv=iv, c=c, ar=ar, a=a, b=b, e=e, fold=fold, long=np.linalg.norm(P[e[:, 0]] - P[e[:, 1]], axis=1), fn=fn)

def lab(bgr): return cv2.cvtColor((np.asarray(bgr, float).reshape(-1, 1, 3) / 255).astype(np.float32), cv2.COLOR_BGR2LAB)[:, 0].astype(float)

def advice(B, D, sheet):
    """how much a colour is this person's skin and how much this shirt: the forearms and the front of the neck (not the face: a lip is as red as a maroon shirt, and the nape has hair) against the trunk under the arms; a function of a colour, and the skin's own middle and spread"""
    from scipy.ndimage import gaussian_filter
    ix = B['joints'].index; at = B['at']; X = B['X']; h, w = sheet.shape[:2]; col = lab(sheet[np.clip((B['uv'][:, 1] * h).astype(int), 0, h - 1), np.clip((B['uv'][:, 0] * w).astype(int), 0, w - 1)]); ok = B['ptsheet']
    o = at['neck']; sk = ok & ((D[:, ix('LeftForeArm')] + D[:, ix('RightForeArm')] > .9) | ((X[:, 1] > o[1] + .02) & (X[:, 1] < at['Head'][1]) & (X[:, 2] > o[2] + .01) & (np.hypot(X[:, 0] - o[0], X[:, 2] - o[2]) < .08))); cl = ok & (D[:, ix('Spine01')] + D[:, ix('Spine02')] > .8) & (X[:, 1] < at['LeftArm'][1] - .08)
    cell = lambda c: tuple(np.clip(((c - [0, -60, -60]) / [100, 120, 120] * [20, 30, 30]).astype(int), 0, [19, 29, 29]).T); H = []
    for m in (sk, cl): q = np.zeros((20, 30, 30)); np.add.at(q, cell(col[m]), 1); q = gaussian_filter(q, 1.0); q += 1e-9 * q.sum(); H.append(q / q.sum())
    R = np.log(H[0] / H[1]); mid = np.median(col[sk], 0); out = np.sqrt((.35 * (col[sk][:, 0] - mid[0])) ** 2 + ((col[sk][:, 1:] - mid[1:]) ** 2).sum(1)); far = np.quantile(out, .9) + 6; return lambda c: np.where(np.sqrt((.35 * (c[:, 0] - mid[0])) ** 2 + ((c[:, 1:] - mid[1:]) ** 2).sum(1)) > far, np.minimum(R[cell(c)], 0), R[cell(c)]), col

def line(B, Q, r, say):
    """the line between cloth and skin: for each triangle 1 skin, 0 cloth; and where it was looked for"""
    P, F, a, b, c, ar = Q['P'], Q['F'], Q['a'], Q['b'], Q['c'], Q['ar']; at = B['at']; rf = np.clip(r[B['idx']].mean(1), -4, 4) / 4; side = np.where(rf > 0, 1, 0).astype(np.int8); roi = np.zeros(len(F), bool); of = B['ofsheet']; edge = np.zeros(len(Q['long']), bool)
    for part in ('neck', 'LeftArm', 'RightArm'):
        if part == 'neck': o = at['neck']; reg = of & (np.linalg.norm(c - o, axis=1) < .17) & (c[:, 1] > o[1] - .13) & (c[:, 1] < o[1] + .09); sk = reg & (c[:, 1] > o[1] + .055) & (np.hypot(c[:, 0] - o[0], c[:, 2] - o[2]) < .075) & (rf > .2); cl = reg & (np.linalg.norm(c - o, axis=1) > .155) & (c[:, 1] < o[1] + .02)
        else: p0, p1 = at[part], at[part.replace('Arm', 'ForeArm')]; L = np.linalg.norm(p1 - p0); u = (p1 - p0) / L; t = (c - p0) @ u; reg = of & (t > L * .25) & (t < L * 1.25) & (np.linalg.norm(c - p0 - t[:, None] * u, axis=1) < .085); sk = reg & (t > L * 1.12); cl = reg & (t < L * .33)
        m = np.nonzero(reg)[0]; n = len(m); loc = np.full(len(F), -1); loc[m] = np.arange(n); q = (loc[a] >= 0) & (loc[b] >= 0); la, lb = loc[a[q]], loc[b[q]]; k = Q['fold'][q]; cap = Q['long'][q] * 100 * (.02 + .98 / (1 + (np.maximum(k, 0) / 90.) ** 2)); d = rf[m] * ar[m] * 1e4 * .35; S, T, U, big = n, n + 1, 2000, 10 ** 7
        cs = np.where(sk[m], big, np.maximum(d, 0) * U).astype(np.int64); ct = np.where(cl[m] & ~sk[m], big, np.maximum(-d, 0) * U).astype(np.int64); w = np.maximum((cap * U).astype(np.int64), 1); i = np.arange(n)
        g = coo_matrix((np.concatenate([w, w, cs, ct]), (np.concatenate([la, lb, np.full(n, S), i]), np.concatenate([lb, la, i, np.full(n, T)]))), shape=(n + 2, n + 2)).tocsr(); g.sum_duplicates(); g = csr_matrix((np.minimum(g.data, 2 ** 31 - 2).astype(np.int32), g.indices, g.indptr), shape=g.shape)
        rs = (g - maximum_flow(g, S, T).flow).tocsr(); rs.data[rs.data < 0] = 0; rs.eliminate_zeros(); on = np.zeros(n + 2, bool); on[breadth_first_order(rs, S, return_predecessors=False)] = True; side[m] = on[:n]; roi |= reg; cu = on[la] != on[lb]; edge[np.nonzero(q)[0][cu]] = True
        say(f"  the line round the {part}: {Q['long'][q][cu].sum() * 100:.0f} cm, in a fold of {np.median(k[cu]):.0f} a metre")
        if np.median(k[cu]) < 150: say('  NOT A VALLEY: look at it before this file is used')
    return side, roi, edge

def borrowed(QF, sideF):
    """a fuller body's line, asked at any place of a lighter one: the side of the surface nearest to it that looks the same way"""
    t = cKDTree(QF['c']); soft = soft_side(QF, sideF)[QF['F']].mean(1)
    def ask(X, N):
        out = np.zeros(len(X))
        for i in range(0, len(X), 50000): d, k = t.query(X[i:i + 50000], k=16); g = np.clip((QF['fn'][k] * N[i:i + 50000][:, None]).sum(2), 0, 1) ** 2 + 1e-4; g *= np.exp(-(d ** 2 - d[:, :1] ** 2) / (2 * .002 ** 2)); out[i:i + 50000] = (g * soft[k]).sum(1) / g.sum(1)
        return out
    return ask

def smooth(F, X, A, q, s, step=.0055):
    """each column of F read over a ball of s metres round the places X[q], every place by the room it takes"""
    k = np.floor(X / step).astype(np.int64); _, iv = np.unique(k[:, 0] * 73856093 ^ k[:, 1] * 19349663 ^ k[:, 2] * 83492791, return_inverse=True); a = np.bincount(iv, weights=A); P = np.stack([np.bincount(iv, weights=A * X[:, i]) for i in range(3)], 1) / a[:, None]; W = np.stack([np.bincount(iv, weights=A * F[:, i]) for i in range(F.shape[1])], 1) / a[:, None]; t = cKDTree(P); R = np.zeros((len(q), F.shape[1])); K = np.nonzero(W.any(0))[0]
    for i in range(0, len(q), 4000):
        Q = q[i:i + 4000]; nb = t.query_ball_point(X[Q], 2.6 * s); col = np.concatenate([np.asarray(x) for x in nb]).astype(int); row = np.repeat(np.arange(len(Q)), [len(x) for x in nb]); g = np.exp(-((X[Q][row] - P[col]) ** 2).sum(1) / (2 * s * s)) * a[col]; Z = np.bincount(row, weights=g, minlength=len(Q))
        for c in K: R[i:i + 4000, c] = np.bincount(row, weights=g * W[col, c], minlength=len(Q)) / Z
    return R

def four(D, J):
    """the four strongest; what a fifth holds goes to its nearest kin among them, never cut off"""
    kin = {'Hips': ['Spine02'], 'Spine02': ['Spine01', 'Hips'], 'Spine01': ['Spine', 'Spine02'], 'Spine': ['Spine01', 'neck'], 'neck': ['Spine', 'Head'], 'Head': ['neck', 'headfront'], 'headfront': ['Head'], 'head_end': ['Head'], 'LeftUpLeg': ['Hips'], 'RightUpLeg': ['Hips']}
    for s in ('Left', 'Right'): kin.update({s + 'Shoulder': [s + 'Arm', 'Spine'], s + 'Arm': [s + 'Shoulder', s + 'ForeArm'], s + 'ForeArm': [s + 'Arm', s + 'Hand'], s + 'Hand': [s + 'ForeArm']})
    D = D.copy(); ix = {n: i for i, n in enumerate(J)}
    for _ in range(16):
        bad = np.nonzero((D > 1e-6).sum(1) > 4)[0]
        if not len(bad): break
        lo = np.where(D[bad] > 1e-6, D[bad], 9).argmin(1); v = D[bad, lo]; D[bad, lo] = 0
        for l in np.unique(lo):
            m = lo == l; g = bad[m]; x = v[m].copy()
            for k in kin.get(J[l], []):
                if k in ix: h = (x > 0) & (D[g, ix[k]] > 1e-6); D[g[h], ix[k]] += x[h]; x[h] = 0
            D[g] *= (1 + x / np.maximum(D[g].sum(1), 1e-9))[:, None]
    o = np.argsort(-D, axis=1, kind='stable')[:, :4]; w = np.take_along_axis(D, o, 1); w /= w.sum(1, keepdims=True); q = np.floor(w * 255 + 1e-9).astype(int); left = 255 - q.sum(1); r = np.argsort(-(w * 255 - q), axis=1, kind='stable')
    for k in range(4): q[np.arange(len(q)), r[:, k]] += (left > k)
    o[q == 0] = 0; return q, o

def ties(B, D, Q, side, cm, say):
    J = B['joints']; ix = J.index; at = B['at']; X = B['X']; n = len(X); A = np.zeros(n); ny, hy, sy = at['neck'][1], at['Hips'][1], at['LeftArm'][1]
    for k in range(3): np.add.at(A, B['idx'][:, k], Q['ar'] / 3)
    A = np.maximum(A, 1e-10); sp = np.zeros(len(Q['P'])); pa = np.zeros(len(Q['P']))
    for k in range(3): np.add.at(sp, Q['F'][:, k], side * Q['ar']); np.add.at(pa, Q['F'][:, k], Q['ar'])
    skin = (sp / np.maximum(pa, 1e-12))[Q['iv']] > .5; own = B['ptsheet']; o = at['neck']; throat = skin & (np.hypot(X[:, 0] - o[0], X[:, 2] - o[2]) < .15) & (X[:, 1] > ny - .12)
    z = ss(hy + .02, hy + .02 + (sy - hy) * .35, X[:, 1]) * (1 - ss(0, .25, sum(D[:, ix(k)] for k in FAR))) * (1 - ss(0, .15, sum(D[:, ix(k)] for k in HEAD if k in J)) * skin) * own; z = np.where(throat, z * (1 - ss(ny - .03, ny + .002, X[:, 1])), z); z[(X[:, 1] > ny + .1)] = 0
    q = np.nonzero(own)[0]; z0 = z.copy(); m = np.nonzero(own & (np.abs(X[:, 1] - ny) < .14))[0]; z[m] = smooth(z0[own][:, None], X[own], A[own], np.searchsorted(q, m), .006, .003)[:, 0]; z[throat & (X[:, 1] > ny + .004)] = 0      # (the zone's own edge a little softened: no step where the collar meets the neck; over the neck's joint its skin stays as it is)
    trunk = [n_ for n_ in TRUNK if n_ in J]; T = np.stack([D[:, ix(k)] for k in trunk], 1); rest = [k for k in J if k not in trunk]; Fd = np.c_[T.sum(1), (T * np.arange(len(trunk))).sum(1), D[:, [ix(k) for k in rest]]]; q = np.nonzero((z > 1e-3) & own)[0]; src = np.nonzero(own)[0]; R = smooth(Fd[src], X[src], A[src], np.searchsorted(src, q), cm / 100)
    t = R[:, 0]; u = np.clip(R[:, 1] / np.maximum(t, 1e-9), 0, len(trunk) - 1); i = np.minimum(u.astype(int), len(trunk) - 2); f = u - i; ci = np.array([ix(k) for k in trunk]); N = np.zeros((len(q), len(J))); r = np.arange(len(q)); N[r, ci[i]] += t * (1 - f); N[r, ci[i + 1]] += t * f
    for k, name in enumerate(rest): N[:, ix(name)] += R[:, 2 + k]
    for s, other in (('Left', 'Right'), ('Right', 'Left')):      # (never a fifth: where this arm holds, the other collar bone lets go; where the forearm holds, this collar bone gives its own to the arm)
        for hold, gone, to in ((N[:, ix(s + 'Arm')] + N[:, ix(s + 'ForeArm')], other + 'Shoulder', s + 'Shoulder'), (N[:, ix(s + 'ForeArm')] + N[:, ix(s + 'Hand')], s + 'Shoulder', s + 'Arm')): x = N[:, ix(gone)] * ss(0, .08, hold); N[:, ix(gone)] -= x; N[:, ix(to)] += x
    E = D.copy(); E[q] = D[q] * (1 - z[q])[:, None] + N * z[q][:, None]; moved = np.nonzero(np.abs(E - D).max(1) > 2e-3)[0]; w, j = four(E[moved], J); say(f'  the ties: {len(moved)} of {n} points held anew'); return moved, w.astype(np.uint8), j.astype(np.uint8), z

def soft_side(Q, side):
    """the side of each place, 0 to 1, evened over some two millimetres: the line runs smooth across the triangles, not along their teeth"""
    F, ar = Q['F'], Q['ar']; n = len(Q['P']); v, t = np.zeros(n), np.zeros(n); many = max(1, min(6, int(round((.0028 / np.median(Q['long'])) ** 2 * 3))))
    for k in range(3): np.add.at(v, F[:, k], side * ar); np.add.at(t, F[:, k], ar)
    v /= np.maximum(t, 1e-15); e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]])
    for _ in range(many): u, c = v.copy(), np.ones(n); np.add.at(u, e[:, 0], v[e[:, 1]]); np.add.at(u, e[:, 1], v[e[:, 0]]); np.add.at(c, e[:, 0], 1); np.add.at(c, e[:, 1], 1); v = u / c
    return v

def paint(B, Q, D, side, roi, pts, like, sheet, say, of=None, wide=.05):
    """every point of the sheet near the line whose colour is of the other side, painted from its own side's nearest paint"""
    h, w = sheet.shape[:2]; P, c = Q['P'], Q['c']; L = cKDTree(pts); X = B['X']; near = np.nonzero(roi & B['ofsheet'] & (L.query(c, distance_upper_bound=wide)[0] < wide))[0]; own = np.full((h, w), -1, np.int32); I = B['idx']; UV = B['uv'] * [w, h]
    # which triangle each point of the sheet belongs to (its middle inside, a hair over)
    px, py, ft = [], [], []
    for t in near:
        p = UV[I[t]]; x0, y0 = np.floor(p.min(0) - .5).astype(int); x1, y1 = np.ceil(p.max(0) + .5).astype(int)
        if x1 - x0 > 400 or y1 - y0 > 400: continue
        gx, gy = np.meshgrid(np.arange(max(x0, 0), min(x1, w - 1) + 1), np.arange(max(y0, 0), min(y1, h - 1) + 1)); gx, gy = gx.ravel(), gy.ravel(); d = (p[1, 0] - p[0, 0]) * (p[2, 1] - p[0, 1]) - (p[2, 0] - p[0, 0]) * (p[1, 1] - p[0, 1])
        if abs(d) < 1e-9: continue
        fx, fy = gx + .5 - p[0, 0], gy + .5 - p[0, 1]; u = (fx * (p[2, 1] - p[0, 1]) - (p[2, 0] - p[0, 0]) * fy) / d; v = ((p[1, 0] - p[0, 0]) * fy - fx * (p[1, 1] - p[0, 1])) / d; m = (u > -.02) & (v > -.02) & (u + v < 1.02); px.append(gx[m]); py.append(gy[m]); ft.append(np.c_[np.full(m.sum(), t), 1 - u[m] - v[m], u[m], v[m], np.tile([(p[2, 1] - p[0, 1]) / d, -(p[2, 0] - p[0, 0]) / d, -(p[1, 1] - p[0, 1]) / d, (p[1, 0] - p[0, 0]) / d], (m.sum(), 1))])
    px, py, ft = np.concatenate(px), np.concatenate(py), np.concatenate(ft); k = py.astype(np.int64) * w + px; _, first = np.unique(k, return_index=True); px, py, ft = px[first], py[first], ft[first]; t = ft[:, 0].astype(int); XT = X[I[t]]; W3 = (XT * ft[:, 1:4, None]).sum(1); VT = soft_side(Q, side)[Q['F'][t]] if of is None else None; f = (VT * ft[:, 1:4]).sum(1) if of is None else of(W3, Q['fn'][t]); s = f > .5; col = sheet[py, px].astype(float); C = lab(col); r = like(C); new = col.copy(); did = np.zeros(len(px), bool); dl = L.query(W3)[0]
    arm = np.linalg.norm(W3 - B['at']['neck'], axis=1) > .19; sure = {k: np.nonzero((s == k) & (dl > np.where(arm & k, .018, .008)) & ((r > .5) if k else (r < -.5)))[0] for k in (True, False)}      # (what is surely each side's own paint: off the line, and its colour; an arm's skin from farther off: the smears under a sleeve reach a centimetre and a half down it. What is said of an arm alone below is so because by the neck there is hair)
    away = lambda p, ref: np.sqrt((.35 * (p[:, 0] - ref[:, 0])) ** 2 + ((p[:, 1:] - ref[:, 1:]) ** 2).sum(1))
    if min(len(q) for q in sure.values()) < 200: say('  too little sure paint near the line: left as it is'); return None
    tree = {k: cKDTree(W3[q]) for k, q in sure.items()}
    for skin in (True, False):
        m = np.nonzero(s == skin)[0]; mine, his = (C[sure[k]][tree[k].query(W3[m], k=24)[1]] for k in (skin, not skin)); own_, var = away(C[m], mine.mean(1)), mine[:, :, 1:].std(1).mean(1); var = np.where(arm[m] & skin, np.minimum(var, 2.2), var); other = np.min([away(C[m], his[:, k]) for k in range(0, 24, 3)], 0)
        strong = (own_ > 8 + var) & (other < 14) & (other < own_) & ((r[m] < 1) if skin else (r[m] > -1)); strong |= (own_ > 14 + var) & (r[m] < -1) & (dl[m] < .025) & arm[m] & skin      # (of the other side: nearer to its paint than to one's own, and near it: hair by the collar is neither; on an arm also any colour of a patterned shirt, whatever the shirt is beside it)
        if not strong.any(): continue
        bad = strong | ((cKDTree(W3[m][strong]).query(W3[m], distance_upper_bound=.0035)[0] < .0035) & (own_ > 4.5 + var)); bad |= cKDTree(W3[m][bad]).query(W3[m], distance_upper_bound=.0012)[0] < .0012; bad |= (dl[m] < .0035) & (C[m][:, 0] - mine[:, :, 0].mean(1) > 4 + 1.5 * mine[:, :, 0].std(1));
        if skin and (bad & arm[m]).any():      # (and on an arm what runs on from it unbroken: the smear of half paint left down an arm, faint by itself)
            c_ = np.nonzero(arm[m] & (bad | ((own_ > 3.2 + .7 * var) & (dl[m] < .025))))[0]; pr = cKDTree(W3[m][c_]).query_pairs(.0022, output_type='ndarray'); _, lb_ = connected_components(coo_matrix((np.ones(len(pr), np.int8), (pr[:, 0], pr[:, 1])), shape=(len(c_),) * 2), directed=False); hit = np.zeros(lb_.max() + 1, bool); hit[lb_[bad[c_]]] = True; bad[c_[hit[lb_]]] = True; bad |= arm[m] & (cKDTree(W3[m][bad]).query(W3[m], distance_upper_bound=.0024)[0] < .0024)
        odd = np.nonzero(~bad & (own_ > 7 + var) & (dl[m] < .02))[0]
        if len(odd): T0 = cKDTree(W3[m]); nb = T0.query_ball_point(W3[m][odd], .004); calm = own_ <= 7 + var; lone = np.array([calm[x].mean() > .55 for x in nb]); bad[odd[lone]] = True; bad |= cKDTree(W3[m][odd[lone]]).query(W3[m], distance_upper_bound=.0012)[0] < .0012 if lone.any() else False
        good = m[~bad & ((own_ < 5 + var) | ~arm[m] | (not skin))]      # (with it what hangs on it: the blurred edge between the two, the shade once painted under it, the pale hem the generator drew along it; and near the line a lone fleck in even paint)
        if len(good) < 100: continue
        tg = cKDTree(W3[good]); g = m[bad]; d, nb = tg.query(W3[g], k=min(48, len(good))); a = (d[:, :1] * .8 + .0012); wt = np.exp(-(d / a) ** 2 / 2) + 1e-9; new[g] = (col[good][nb] * wt[:, :, None]).sum(1) / wt.sum(1, keepdims=True); did[g] = True; say(f"  the paint: {'skin' if skin else 'cloth'} {bad.sum()} points of the sheet painted from its own side ({bad.mean() * 100:.0f} in a hundred of what lies within {wide * 100:.0f} cm of the line)")
    # the edge: a point of the sheet the line runs through is part skin, part cloth (all of one or all of the other, the edge is a saw of the sheet's own points: a torn collar again, seen near)
    e = np.nonzero(dl < .006)[0]; J2 = ft[e, 4:]
    if of is None: g = np.stack([(VT[e, 1] - VT[e, 0]) * J2[:, k] + (VT[e, 2] - VT[e, 0]) * J2[:, k + 2] for k in (0, 1)], 1)
    else: g = np.stack([of(W3[e] + (XT[e, 1] - XT[e, 0]) * J2[:, k, None] + (XT[e, 2] - XT[e, 0]) * J2[:, k + 2, None], Q['fn'][t[e]]) - f[e] for k in (0, 1)], 1)
    off = (f[e] - .5) / np.maximum(np.linalg.norm(g, axis=1), 1e-4); on = np.abs(off) < .9; far_ = np.ones(len(px), bool); far_[e[np.abs(off) < 1.3]] = False; part = ss(-.9, .9, off[on])[:, None]; q = e[on]; two = []
    for skin in (True, False):
        m = np.nonzero((s == skin) & far_ & (dl < .03))[0]; d, nb = cKDTree(W3[m]).query(W3[q], k=16); a = d[:, :1] + .0012; wt = np.exp(-(d / a) ** 2 / 2) + 1e-9; two.append((new[m][nb] * wt[:, :, None]).sum(1) / wt.sum(1, keepdims=True))
    new[q] = two[0] * part + two[1] * (1 - part); did[q] = True; say(f'  the edge: {len(q)} points of the sheet part skin, part cloth')
    if not did.any(): return None
    out = sheet.astype(float).copy(); out[py[did], px[did]] = new[did]
    # the empty sheet beside an island takes the new colour too, or the old one bleeds back in at the seam
    island = np.zeros((h, w), np.uint8)
    for q in range(0, len(I), 20000):
        tri = np.round(UV[I[q:q + 20000]][B['ofsheet'][q:q + 20000]] * 16 - 8).astype(np.int32); cv2.fillPoly(island, list(tri), 1, lineType=cv2.LINE_8, shift=4) if len(tri) else None
    mk = np.zeros((h, w), np.uint8); mk[py[did], px[did]] = 1; cur = out.copy(); m = mk.astype(np.float32)
    for _ in range(6): n = cv2.blur(m, (3, 3), borderType=cv2.BORDER_CONSTANT); v = cv2.blur((cur * m[:, :, None]).astype(np.float32), (3, 3), borderType=cv2.BORDER_CONSTANT); g = (m == 0) & (n > 1e-6) & (island == 0); cur[g] = v[g] / n[g][:, None]; m[g] = 1
    g = (m > 0) & (mk == 0); out[g] = cur[g]; return np.clip(np.round(out), 0, 255).astype(np.uint8)

if __name__ == '__main__':
    p = argparse.ArgumentParser(); p.add_argument('src'); p.add_argument('out'); p.add_argument('--like'); p.add_argument('--ties', type=float, default=2.0); p.add_argument('--no-ties', action='store_true'); p.add_argument('--no-line', action='store_true'); p.add_argument('--quality', type=int, default=92); p.add_argument('--pre'); a = p.parse_args(); say = lambda *x: print(*x, flush=True)
    own = None if a.pre else tempfile.TemporaryDirectory(prefix='cloth-'); pre = a.pre or own.name + '/b'; os.makedirs(os.path.dirname(pre) or '.', exist_ok=True); t0 = time.time(); B = read(a.src, pre); say(f"{os.path.basename(a.src)}: {sum(q['tris'] for q in B['parts']):.0f} triangles"); D = dense(B); Q = mesh(B); like, col = advice(B, D, B['img']); of = None
    if a.like:
        BF = read(a.like, pre + 'f', True); QF = mesh(BF); lf, cf = advice(BF, dense(BF), BF['img']); sF, rF, eF = line(BF, QF, lf(cf), say); of = borrowed(QF, sF); side = (of(Q['c'], Q['fn']) > .5).astype(np.int8); roi = cKDTree(QF['c'][rF]).query(Q['c'], distance_upper_bound=.02)[0] < .02; e = QF['e'][eF]; pts = (QF['P'][e[:, 0]] + QF['P'][e[:, 1]]) / 2; far = cKDTree(QF['c']).query(Q['c'])[0]; say(f"  the line is {os.path.basename(a.like)}'s: the two surfaces {np.median(far) * 1000:.1f} mm apart, {np.sort(far)[int(len(far) * .99)] * 1000:.0f} at the most of ninety-nine in a hundred")
    else: side, roi, edge = line(B, Q, like(col), say); e = Q['e'][edge]; pts = (Q['P'][e[:, 0]] + Q['P'][e[:, 1]]) / 2
    for q in range(len(B['parts'])):
        for e in ('newj', 'neww'):
            if os.path.exists(f'{pre}.{q}.{e}'): os.remove(f'{pre}.{q}.{e}')
    if os.path.exists(pre + '.newimg'): os.remove(pre + '.newimg')
    if not a.no_ties:
        moved, w, j, z = ties(B, D, Q, side, a.ties, say); W0 = np.round(B['w'] * 255).astype(np.uint8); J0 = B['j'].astype(np.uint8); W0[moved] = w; J0[moved] = j
        for k, q in enumerate(B['parts']):
            if ((moved >= q['off']) & (moved < q['off'] + q['n'])).any(): raw_j = B['j'][q['off']:q['off'] + q['n']].astype(np.uint8); W0[q['off']:q['off'] + q['n']].tofile(f'{pre}.{k}.neww'); J0[q['off']:q['off'] + q['n']].tofile(f'{pre}.{k}.newj')
    if not a.no_line:
        new = paint(B, Q, D, side, roi, pts, like, B['img'], say, of)
        if new is not None: ok, buf = cv2.imencode('.webp', new, [cv2.IMWRITE_WEBP_QUALITY, a.quality]); buf.tofile(pre + '.newimg'); back = cv2.imdecode(buf, 1).astype(float); same = (new == B['img']).all(2); say(f"  the sheet: {os.path.getsize(pre + '.img') // 1024} KB, now {len(buf) // 1024}; where nothing was painted it differs from what it was by {np.abs(back - B['img'])[same].mean():.2f} of 255 on the mean")
    r = subprocess.run(['node', HERE + '/clothio.mjs', 'write', a.src, pre, a.out], capture_output=True, text=True); say(r.stdout.strip() or r.stderr[-600:]); say(f'  {time.time() - t0:.0f} s')
    if own: own.cleanup()
    sys.exit(r.returncode)
