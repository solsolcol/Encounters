# tools/face/facerig.py (v33.0, R69) · A FACE THAT MOVES, MADE ON THE BODY'S OWN MESH
#   A generated body has one skin: its lips are one surface with a painted line, its eyes are paint on a bulge. This makes, from
#   the 478 points a face tool finds on a straight picture of it (tools/face/lm.py), the pieces a talking face needs, on the
#   mesh as it is (nothing remodelled, no paint touched):
#     the skin of the mouth and the eyes made finer (edges split in place), the lips parted along their own line, a mouth behind
#     them (gums, two rows of teeth, a tongue, the dark), and the morphs (each a displacement of the skin, metres):
#       0 blink  1 jaw  2 wide  3 round  4 press  5 smile  6 browUp  7 worry  8 lookX  9 lookY  10 lidUp
#   IN: <mesh.npz> (readhead.py: pos nor uv jo we ix names ibm), <lm3d.npy> (landmarks on the skin, metres), SCALE and LIFT
#   (mesh units to metres). OUT: <out.npz>: face_* (the pieces that move), body_* (the rest), mouth_*, morphs.
import sys, json, numpy as np
import scipy.sparse as sp, scipy.sparse.linalg as spl
from scipy.spatial import cKDTree
src, lmf, out = sys.argv[1], sys.argv[2], sys.argv[3]
SC = float(sys.argv[4]) if len(sys.argv) > 4 else 0.81
TEX = sys.argv[5] if len(sys.argv) > 5 else None       # her sheet (png): what is skin and what is hair, by its paint
D = np.load(src, allow_pickle=True); LM = np.load(lmf)
names = list(D['names']); H = names.index('Head')
pos = SC * (D['pos'].astype(float) + np.array([0, 1, 0])); nor = D['nor'].astype(float); uv = D['uv'].astype(float); jo = D['jo'].astype(int); we = D['we'].astype(float); ix = D['ix'].copy()
EYESHAPE = False                                       # (set at 3b)
MORPHS = ['blink', 'jaw', 'wide', 'round', 'press', 'smile', 'browUp', 'worry', 'lookX', 'lookY', 'lidUp']
mm = 0.001
smo = lambda u: (lambda c: c * c * (3 - 2 * c))(np.clip(u, 0, 1))
def poly(ids, k=1):                                   # a line of landmarks as y(x)
    a = LM[ids]; o = np.argsort(a[:, 0]); return a[o]
LIPL = poly([78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308]); XL, XR = LM[61, 0], LM[291, 0]
CR, CL = LM[61], LM[291]                               # the mouth's corners (her right, her left)
lx = np.concatenate([[XL], LIPL[:, 0], [XR]]); ly = np.concatenate([[LM[61, 1]], LIPL[:, 1], [LM[291, 1]]]); o = np.argsort(lx); lx, ly = lx[o], ly[o]
lipY = lambda x: np.interp(x, lx, ly)
XM = (XL + XR) / 2; HW = (XR - XL) / 2; ZLIP = LM[13, 2]
EYES = [dict(up=[246, 161, 160, 159, 158, 157, 173], lo=[7, 163, 144, 145, 153, 154, 155], c0=33, c1=133, cr=[247, 30, 29, 27, 28, 56, 190], iris=468, irisR=[469, 470, 471, 472], br=[70, 63, 105, 66, 107], s=-1),
        dict(up=[466, 388, 387, 386, 385, 384, 398], lo=[249, 390, 373, 374, 380, 381, 382], c0=263, c1=362, cr=[467, 260, 259, 257, 258, 286, 414], iris=473, irisR=[474, 475, 476, 477], br=[300, 293, 334, 296, 336], s=1)]
for E in EYES:
    a, b = LM[E['c0']], LM[E['c1']]
    def line(ids, a=a, b=b):
        q = np.vstack([a, LM[ids], b]); o = np.argsort(q[:, 0]); return q[o, 0], q[o, 1]
    E['U'], E['L'], E['C'] = line(E['up']), line(E['lo']), line(E['cr'])
    E['x0'], E['x1'] = sorted((a[0], b[0])); E['cy'] = (a[1] + b[1]) / 2; E['w'] = E['x1'] - E['x0']
# ------------------------------------------------------------------ 1 · which skin is the face's front (never the back of the head)
headw = (we * np.isin(jo, [H])).sum(1)
def front(P):                                          # the skin near the front surface: over the landmarks' own z, within 22 mm
    t = cKDTree(LM[:468, :2]); d, i = t.query(P[:, :2], k=4); w = 1 / (d + 1e-4); z = (LM[i, 2] * w).sum(1) / w.sum(1)
    return (P[:, 2] > z - 0.022)
# ------------------------------------------------------------------ 2 · the skin made finer where it must bend (conforming: by welded edges)
def weld(P):
    k = np.round(P / 2e-6).astype(np.int64); _, i, inv = np.unique(k, axis=0, return_index=True, return_inverse=True); return i, inv.reshape(-1)
def want(m):                                           # the longest edge allowed at a point (metres)
    r = np.full(len(m), 1.0)
    dm = np.hypot((m[:, 0] - XM) / 1.45, (m[:, 1] - lipY(np.clip(m[:, 0], XL, XR))))
    r = np.where(dm < 0.010, 0.0011, np.where(dm < 0.020, 0.0021, r))
    for E in EYES:
        cx = (E['x0'] + E['x1']) / 2; de = np.hypot((m[:, 0] - cx) / 1.35, m[:, 1] - E['cy'])
        r = np.where(de < 0.0115, np.minimum(r, 0.0008), np.where(de < 0.018, np.minimum(r, 0.0018), r))
        if E.get('edge') is not None and EYESHAPE:     # (3b: the lids' own edges)
            in_ = (m[:, 0] > E['edge'][2] - 0.001) & (m[:, 0] < E['edge'][3] + 0.001); dl = np.minimum(np.abs(m[:, 1] - np.interp(m[:, 0], *E['edge'][:2])), np.abs(m[:, 1] - np.interp(m[:, 0], *E['B']))); r = np.where(in_ & (dl < 0.0009), np.minimum(r, 0.00055), r)
    fo = (np.abs(m[:, 0] - XM) < 0.062) & (m[:, 1] > LM[152, 1] - 0.012) & (m[:, 1] < LM[10, 1] + 0.004)
    return np.where(fo, np.minimum(r, 0.0060), r)
A = dict(pos=pos, nor=nor, uv=uv, jo=jo, we=we)
def refine(A, ix):
    P = A['pos']; _, inv = weld(P); fr = front(P) & (headw_of(A) > 0.35)
    tri = ix; e = np.stack([tri[:, [0, 1]], tri[:, [1, 2]], tri[:, [2, 0]]], 1)      # (T,3,2)
    pe = P[e]; L = np.linalg.norm(pe[:, :, 0] - pe[:, :, 1], axis=2); M = (pe[:, :, 0] + pe[:, :, 1]) / 2
    ok = fr[e].all(2); lim = want(M.reshape(-1, 3)).reshape(M.shape[:2]); mk = ok & (L > lim)
    we_ = np.sort(inv[e], axis=2); key = we_[:, :, 0].astype(np.int64) * (inv.max() + 1) + we_[:, :, 1]
    marked = np.unique(key[mk]); mk = np.isin(key, marked)
    if not mk.any(): return A, ix, 0
    # new vertices per vertex-index edge (a paint seam keeps its two)
    ev = np.sort(e, axis=2); vk = ev[:, :, 0].astype(np.int64) * len(P) + ev[:, :, 1]; uk, ui = np.unique(vk[mk], return_inverse=True); a, b = uk // len(P), uk % len(P); n0 = len(P)
    B = {}
    for k in ('pos', 'nor', 'uv'): B[k] = np.vstack([A[k], (A[k][a] + A[k][b]) / 2])
    j2, w2 = blend(A['jo'][a], A['we'][a], A['jo'][b], A['we'][b], np.full(len(a), 0.5)); B['jo'] = np.vstack([A['jo'], j2]); B['we'] = np.vstack([A['we'], w2])
    mid = np.full(mk.shape, -1, np.int64); mid[mk] = n0 + ui
    out = [tri[~mk.any(1)]]; c = mk.sum(1)
    for r in range(3):                                 # one marked edge
        s = (c == 1) & mk[:, r]; t, m = tri[s], mid[s, r]; p, q, o = t[:, r], t[:, (r + 1) % 3], t[:, (r + 2) % 3]; out += [np.stack([p, m, o], 1), np.stack([m, q, o], 1)]
    for r in range(3):                                 # two marked: r and r+1
        s = (c == 2) & mk[:, r] & mk[:, (r + 1) % 3]; t = tri[s]; m, n = mid[s, r], mid[s, (r + 1) % 3]; p, q, o = t[:, r], t[:, (r + 1) % 3], t[:, (r + 2) % 3]
        out += [np.stack([m, q, n], 1), np.stack([p, m, n], 1), np.stack([p, n, o], 1)]
    s = c == 3; t = tri[s]; m0, m1, m2 = mid[s, 0], mid[s, 1], mid[s, 2]; out += [np.stack([t[:, 0], m0, m2], 1), np.stack([m0, t[:, 1], m1], 1), np.stack([m2, m1, t[:, 2]], 1), np.stack([m0, m1, m2], 1)]
    return B, np.vstack(out), int(mk.any(1).sum())
def blend(ja, wa, jb, wb, t):                          # two vertices' bones and weights, the four heaviest kept
    n = len(ja); J = np.concatenate([ja, jb], 1); W = np.concatenate([wa * (1 - t)[:, None], wb * t[:, None]], 1)
    for i in range(1, 8):
        for k in range(i): s = (J[:, i] == J[:, k]) & (W[:, i] > 0); W[s, k] += W[s, i]; W[s, i] = 0
    o = np.argsort(-W, 1)[:, :4]; r = np.arange(n)[:, None]; J, W = J[r, o], W[r, o]; W /= np.maximum(W.sum(1, keepdims=True), 1e-9); J[W <= 0] = 0; return J, W
headw_of = lambda A: (A['we'] * (A['jo'] == H)).sum(1)
for i in range(5):
    A, ix, n = refine(A, ix); print('finer pass', i, 'triangles split', n, 'now', len(ix), 'verts', len(A['pos']))
    if n == 0: break
# ------------------------------------------------------------------ 3 · THE LIPS PARTED along their own line (each triangle it crosses cut; two copies of the cut)
P = A['pos']; fr = front(P) & (headw_of(A) > 0.35)
s = P[:, 1] - lipY(np.clip(P[:, 0], XL, XR)); xin = (P[:, 0] > XL) & (P[:, 0] < XR)
tz = np.abs(P[:, 2] - np.interp(np.abs(P[:, 0] - XM), [0, HW], [ZLIP, (CR[2] + CL[2]) / 2])) < 0.014
near = fr & tz & (np.abs(s) < 0.006) & (P[:, 0] > XL - 0.004) & (P[:, 0] < XR + 0.004)
snap = near & xin & (np.abs(s) < 0.00012); A['pos'][snap, 1] -= s[snap]; s[snap] = 0
t = ix; S = s[t]; cut = near[t].all(1) & (S.min(1) < 0) & (S.max(1) > 0)
new = {k: [] for k in ('pos', 'nor', 'uv', 'jo', 'we')}; cache = {}; base = len(P); up_ids = []; lo_ids = []; tris = [t[~cut]]
def onEdge(a, b):                                      # the point where the lips' line crosses this edge: its upper and lower copies (one and the same past the corners)
    k = (min(a, b), max(a, b))
    if k in cache: return cache[k]
    a, b = k; f = s[a] / (s[a] - s[b]); r = {q: A[q][a] * (1 - f) + A[q][b] * f for q in ('pos', 'nor', 'uv')}; j, w = blend(A['jo'][[a]], A['we'][[a]], A['jo'][[b]], A['we'][[b]], np.array([f]))
    x = r['pos'][0]; twin = XL < x < XR; ids = []
    for c in range(2 if twin else 1):
        ids.append(base + len(new['pos'])); [new[q].append(r[q]) for q in ('pos', 'nor', 'uv')]; new['jo'].append(j[0]); new['we'].append(w[0])
    if not twin: ids = ids * 2
    else: up_ids.append(ids[0]); lo_ids.append(ids[1])
    cache[k] = ids; return ids
onl = {}                                               # a vertex lying on the line: its lower copy
def low(v):
    if s[v] != 0 or not (XL < P[v, 0] < XR) or not near[v]: return v
    if v not in onl:
        onl[v] = base + len(new['pos']); [new[q].append(A[q][v]) for q in ('pos', 'nor', 'uv')]; new['jo'].append(A['jo'][v]); new['we'].append(A['we'][v]); up_ids.append(v); lo_ids.append(onl[v])
    return onl[v]
T2 = []
for q in t[cut]:
    sg = np.sign(s[q]).astype(int)
    if (sg == 0).sum() == 1:                           # through a vertex: two pieces
        r = int(np.where(sg == 0)[0][0]); v, a, b = q[r], q[(r + 1) % 3], q[(r + 2) % 3]; e = onEdge(a, b)
        if s[a] > 0: T2 += [[v, a, e[0]], [low(v), e[1], b]]
        else: T2 += [[low(v), a, e[1]], [v, e[0], b]]
        continue
    r = int(np.where(sg == (1 if (sg > 0).sum() == 1 else -1))[0][0]); v, a, b = q[r], q[(r + 1) % 3], q[(r + 2) % 3]; e1, e2 = onEdge(v, a), onEdge(v, b); k = 0 if s[v] > 0 else 1
    T2 += [[v, e1[k], e2[k]], [e1[1 - k], a, b], [e1[1 - k], b, e2[1 - k]]]
# the triangles lying wholly under the line with a corner on it take the lower copy
rest = tris[0]; touch = near[rest].all(1) & (s[rest] == 0).any(1) & (s[rest].max(1) <= 0)
R2 = rest[touch].copy()
for i in range(len(R2)): R2[i] = [low(v) for v in R2[i]]
ix = np.vstack([rest[~touch], R2.reshape(-1, 3), np.array(T2, np.int64).reshape(-1, 3)])
for k in ('pos', 'nor', 'uv', 'we'): A[k] = np.vstack([A[k], np.array(new[k]).reshape(-1, A[k].shape[1])])
A['jo'] = np.vstack([A['jo'], np.array(new['jo'], int).reshape(-1, 4)])
print('lips: triangles cut', int(cut.sum()), 'twins', len(up_ids))
# THE LASHES SIT ON THE PAINTED EDGE OF THE EYE, AND ARE SOFT (22 Dec 2026, Chad, R123 of docs/V33.0-E5C5-PLAN.md: "his eyelashes is not mounted at the right spot, its too high and
# too low, and you need to soften the look of the lashes"). They were rooted on the line the face tool finds for the upper lid (E['U']). On a generated face that line is not where the
# eye is PAINTED: lidpaint.py cleans the lid's skin down to 1.1 mm under it, so a strip of bare skin showed between the lashes and the eye over its middle ("too high"), and the line
# runs on past the painted eye's outer corner and down ("too low"). And they were drawn hard: a black band half a millimetre deep with black spikes on it, a comb.
#   eyeEdge(E): where the eye's own paint begins under the lid, by the paint itself: every triangle of the eye's window sampled on a grid, each sample skin or not (the rule above),
#     and for each 0.3 mm across the eye the highest of them with eye under it. Smoothed, never above the tool's line, and only from the painted eye's one corner to the other.
#   soft: the root line a third of a millimetre deep, dark brown, thinning to nothing at both corners; the lashes thinner, fewer and shorter, each going paler to its tip.
def eyeEdge(E):
    import os
    if os.environ.get('KEEPREST', '0') != '0' and TEXIM is not None:      # (F-CAST, as delivered: read once, on the paint as it is; eyelines.py says how and why)
        if 'asis' not in E:
            import eyelines, lidatlas as LA_; from PIL import Image as _I4
            T_ = np.asarray(_I4.open(os.environ['LASHTEX']).convert('RGB'), np.float32) / 255; r_ = (E['x0'] - 0.003, E['x1'] + 0.003, E['cy'] - 0.009, E['cy'] + 0.011); K_ = 20000.0
            im_, _ = LA_.flat(dict(pos=A['pos'], uv=A['uv'], ix=ix, front=front(A['pos']) & (headw_of(A) > 0.35), rect=r_), T_, int((r_[1] - r_[0]) * K_), int((r_[3] - r_[2]) * K_)); ir_ = float(np.mean([np.hypot(*(LM[k, :2] - LM[E['iris'], :2])) for k in E['irisR']]))
            xs_, R_, B_, xa_, xb_, bd_, say_ = eyelines.edges(im_, r_, dict(s=E['s'], U=E['U'], L=E['L'], x0=E['x0'], x1=E['x1'], xi=LM[E['iris'], 0], yi=LM[E['iris'], 1], ir=ir_)); print(say_); E['asis'] = (xs_, R_, xa_, xb_); E['B'] = (xs_, B_); E['band'] = (xs_, bd_); E['up_by'] = float(np.mean(R_ - (np.interp(xs_, *E['U']) - 0.0011)))
        E['cloud'] = 1; return E['asis']
    xs = np.linspace(E['x0'], E['x1'], 41); Uy = np.interp(xs, *E['U']); Ly = np.interp(xs, *E['L'])
    if TEXIM is None: E['B'] = (xs, Ly); E['cloud'] = None; return xs, Uy, xs[0], xs[-1]
    TL = TEXIM
    # (R145/R146, 23 Dec 2026: a strong shade painted on the lid's own skin along its edge reads as eye by the rule below (skin taken down to a third of its light is as
    #  dark as a brown iris): with the lid's shade at 0.70 the edge was found 0.9 mm too high, on the shade, and the lashes would have stood there, over a strip of bare
    #  shade (R123's fault again). EDGETEX: the same sheet WITHOUT that shade, to find the eye's edge on; the lids' own sheets are still made from the sheet as it ships)
    _src = os.environ.get('FINDTEX') or os.environ.get('EDGETEX') or os.environ.get('LASHTEX')      # (FINDTEX, F-CAST: a face kept as delivered keeps its painted lashes, and by the rule below they would read as eye: the edge is looked for on a copy of the sheet with them off, and that copy goes nowhere else)
    if _src:                                             # (the sheet as it ships, its lids cleaned by lidpaint.py: the edge is read on the paint the game draws)
        from PIL import Image as _I2; TL = np.asarray(_I2.open(_src).convert('RGB'), float) / 255
    # (R128: by each triangle's own corners, not the welded points: a welded point keeps ONE of its places in the sheet, and on a generated sheet of thousands of small charts
    #  a sample across a seam was read from anywhere in it: the lid's colour came out a dark brown no skin near the eye has)
    pv_ = A['pos'][ix]; m = fru[inv[ix]].all(1) & (np.abs(pv_[:, :, 0].mean(1) - (E['x0'] + E['x1']) / 2) < E['w'] * 0.62) & (np.abs(pv_[:, :, 1].mean(1) - E['cy']) < 0.012); T3 = ix[m]
    b = np.array([[a_, b_, 1 - a_ - b_] for a_ in np.linspace(0.04, 0.92, 7) for b_ in np.linspace(0.04, 0.92, 7) if a_ + b_ < 0.97]); P3 = np.einsum('kj,tjc->tkc', b, A['pos'][T3]).reshape(-1, 3); Q3 = np.einsum('kj,tjc->tkc', b, A['uv'][T3]).reshape(-1, 2)
    h_, w_ = TL.shape[:2]; col = TL[np.clip((Q3[:, 1] % 1) * h_, 0, h_ - 1).astype(int), np.clip((Q3[:, 0] % 1) * w_, 0, w_ - 1).astype(int)]
    mx_ = col.max(1); eye = ~((mx_ > 0.42) & (col[:, 0] > col[:, 2] * 1.12)) | ((mx_ - col.min(1)) / np.maximum(mx_, 1e-6) < 0.34); x, y = P3[:, 0], P3[:, 1]; R = np.full(len(xs), np.nan); Bt = np.full(len(xs), np.nan); E['cloud'] = (P3, col, eye)      # (not skin by the rule above, or pale: the white of an eye toward its outer corner is pink, and passed for skin)
    for i, x0 in enumerate(xs):
        k = np.abs(x - x0) < 0.00035; lo, hi = Ly[i] + 0.0012, Uy[i] + 0.0004; ys_ = np.arange(hi, lo, -0.00012); top = np.nan
        for yy in ys_:                                   # coming down from the tool's line: the first place where what lies in the next 0.7 mm under it is eye, most of it
            w = k & (y < yy) & (y > yy - 0.0007)
            if w.sum() >= 6 and eye[w].mean() > 0.7: top = yy; break
        R[i] = top
        lim = (top if not np.isnan(top) else Uy[i] - 0.002) - 0.0010                     # (R128: and coming UP from under the lower lid: the first place with eye in the 0.7 mm over it, the painted eye's lower edge)
        for yy in np.arange(Ly[i] - 0.0016, lim, 0.00012):
            w = k & (y > yy) & (y < yy + 0.0007)
            if w.sum() >= 6 and eye[w].mean() > 0.7: Bt[i] = yy; break
    ok = ~np.isnan(R)
    if ok.sum() < 12: print('eye edge: not found by the paint, the tool\'s line kept'); E['B'] = (xs, Ly); return xs, Uy, xs[0], xs[-1]
    xa, xb = xs[ok][0], xs[ok][-1]; R = np.interp(xs, xs[ok], R[ok]); R = np.convolve(np.pad(R, 3, mode='edge'), np.ones(7) / 7, mode='valid'); R = np.minimum(R, Uy + 0.0002)
    print('eye edge by the paint: under the tool\'s line by', round(float((Uy - R)[ok].mean()) * 1000, 2), 'mm (most', round(float((Uy - R)[ok].max()) * 1000, 2), '); the painted eye', round((xb - xa) * 1000, 1), 'mm of', round(E['w'] * 1000, 1))
    okb = ~np.isnan(Bt); B = np.interp(xs, xs[okb], Bt[okb]) if okb.sum() >= 12 else Ly - 0.0003; B = np.convolve(np.pad(B, 3, mode='edge'), np.ones(7) / 7, mode='valid'); B = np.minimum(B, R - 0.0008)
    if os.environ.get('LIDEVEN'):                         # (R166, the night clerk: read place by place the lower edge ran in waves of half a millimetre and more, a false peak by the nose with them, and the shut lid's lashes stood along them. A lid's edge is one even line: a cubic through what was read, trusting the LOW readings (the painted eye really ends there) over the high ones (its white, pink there, passed for skin). The upper edge, where it is not already made even in the paint, a fourth-power line as it was read)
        from numpy.polynomial import polynomial as PP_
        t_ = 2 * (xs - xs[ok][0]) / max(xs[ok][-1] - xs[ok][0], 1e-6) - 1
        def even(Y, deg, high):
            w_ = np.ones(int(ok.sum()))
            for _ in range(60): c_ = PP_.polyfit(t_[ok], Y[ok], deg, w=np.sqrt(w_)); d_ = Y[ok] - PP_.polyval(t_[ok], c_); w_ = np.where(d_ > 0, high, 1.0) / np.maximum(np.abs(d_) / 0.0003, 1)
            return PP_.polyval(np.clip(t_, -1, 1), c_)
        B1 = even(B, 3, 0.12); R1 = even(R, 4, 1.0); up_, un_, dr_ = float((B1 - B)[ok].max()), float((B - B1)[ok].max()), float(np.abs(R1 - R)[ok].max())
        if up_ < 0.0005 and un_ < 0.0030: B = B1; print('   its lower edge made one even line: %.2f mm over what was read at the most, %.2f under it' % (up_ * 1000, un_ * 1000))
        else: print('   ITS LOWER EDGE IS NOT AN EVEN LINE (a cubic lies %.2f mm over what was read, %.2f under it): left as it was read' % (up_ * 1000, un_ * 1000))
        if 0.0001 < dr_ < 0.0009: R = np.minimum(R1, Uy + 0.0002); print('   its upper edge too, %.2f mm at the most' % (dr_ * 1000))
        B = np.minimum(B, R - 0.0008)
    E['B'] = (xs, B)
    print('   its lower edge by the paint: under the tool\'s lower line by', round(float((Ly - B)[ok].mean()) * 1000, 2), 'mm; the painted eye is', round(float((R - B)[ok].max()) * 1000, 1), 'mm high')
    if os.environ.get('EYEENDS'):                         # (R166: a painted white that runs on past the place the rule above ends the eye at: the closing lid's paint waits at the last hundredths of the eye's width, a corner's, and there his white stood bare over a lid half down. The eye's ends go out to where the white really ends and 0.7 mm on, 2.2 mm at the most, the two edges drawing together)
        pale = (mx_ > 0.38) & ((mx_ - col.min(1)) / np.maximum(mx_, 1e-6) < 0.30); ends = []
        for i_, (x_, s_) in enumerate(((xa, -1), (xb, 1))):
            r0, b0 = float(np.interp(x_, xs, R)), float(np.interp(x_, xs, B)); g = 0.0
            for d_ in np.arange(0.0001, 0.0022, 0.0001) if 'ends0' not in E else ():
                w = (np.abs(x - x_ - s_ * d_) < 0.00025) & (y < r0 + 0.0002) & (y > b0 - 0.0002)
                if w.sum() >= 8 and pale[w].mean() > 0.12: g = d_
            ends.append(x_ + s_ * min(g + 0.0007, 0.0022) if g else x_)
        ends = E.setdefault('ends0', ends); ends = [min(ends[0], xa), max(ends[1], xb)]      # (read once, on the face as it came: with its corners set back the skin there looks aside and is not read again)
        if ends[0] < xa or ends[1] > xb:
            xs2 = np.linspace(min(ends[0], xs[0]), max(ends[1], xs[-1]), 57); R2, B2 = np.interp(xs2, xs, R), np.interp(xs2, xs, B); mid_ = (R2 + B2) / 2; t_ = np.maximum(np.clip((xa - xs2) / max(xa - ends[0], 1e-9), 0, 1) * (ends[0] < xa), np.clip((xs2 - xb) / max(ends[1] - xb, 1e-9), 0, 1) * (ends[1] > xb)); q_ = 1 - 0.55 * t_ * t_ * (3 - 2 * t_)
            print('   the white runs on past its ends by', round((xa - ends[0]) * 1000, 2), 'and', round((ends[1] - xb) * 1000, 2), 'mm: the eye taken to there'); xs, R, xa, xb = xs2, mid_ + (R2 - mid_) * q_, ends[0], ends[1]; E['B'] = (xs2, mid_ + (B2 - mid_) * q_)
    return xs, R, xa, xb
# ------------------------------------------------------------------ 3b · THE EYES AS SHAPES (EYESHAPE=1: tools/face/eyeform.py says what and why): the ball, the lids' thickness, the corners set back
import os
EYESHAPE = os.environ.get('EYESHAPE', '0') != '0'; KEEP0 = os.environ.get('KEEPREST', '0') != '0'
if EYESHAPE:
    import eyeform as EF
    TEXIM = True; fru = front(A['pos']) & (headw_of(A) > 0.35); inv = np.arange(len(A['pos']))
    for E in EYES: E['edge'] = eyeEdge(E)              # where the painted eye ends, above and below, by the paint itself
    for i in range(3):                                 # finer along those edges (want)
        A, ix, n = refine(A, ix)
        if n == 0: break
    sh_ = [dict(xi=LM[E['iris'], 0], yi=LM[E['iris'], 1], ir=float(np.mean([np.hypot(*(LM[k, :2] - LM[E['iris'], :2])) for k in E['irisR']])), ex=E['edge'][0], ey=E['edge'][1], xa=E['edge'][2], xb=E['edge'][3], bx=E['B'][0], by=E['B'][1], s=E['s']) for E in EYES]
    A, ix, rp_ = EF.form(A, ix, sh_, lambda P: front(P) & (headw_of(A) > 0.35) if len(P) == len(A['pos']) else front(P), blend, (lambda o_: o_ if not KEEP0 or 'fat' not in o_ else dict(o_, fat=max(o_['fat'] - float(np.mean([E['up_by'] for E in EYES])), 0.0012)))(dict((k, float(v)) for k, v in (q.split('=') for q in os.environ.get('EYEOPT', '').split(',') if q))))
    if os.environ.get('EYEOUT'): np.savez(os.environ['EYEOUT'], eyes=np.array(sh_, dtype=object))      # (the eyes' own numbers, for the body drawn from further off: eyefar.py)
    Z0_ALL = rp_['z0']      # (every point's height before the eye was given its shape)
    print('eye shape: the skin cut at', rp_['cut'], 'places along the painted edges;', rp_['moved'], 'points moved, forward by', round(rp_['most'] * 1000, 2), 'mm at the most, back by', round(-rp_['least'] * 1000, 2), '; the painted irises', [round(E['ir'] * 1000, 1) for E in sh_], 'mm')
P = A['pos']; N = len(P); up_ids = np.array(up_ids); lo_ids = np.array(lo_ids)
side = np.zeros(N, int); side[up_ids] = 1; side[lo_ids] = -1
# ------------------------------------------------------------------ 4 · one point a place, but the two lips kept apart
key = np.round(P / 2e-6).astype(np.int64); key = np.column_stack([key, side]); _, uix, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); inv = inv.reshape(-1); U = P[uix]; nu = len(U); uside = side[uix]
hw = headw_of(A)[uix]; fru = front(U) & (hw > 0.35)
ti = inv[ix]; keep = (ti[:, 0] != ti[:, 1]) & (ti[:, 1] != ti[:, 2]) & (ti[:, 0] != ti[:, 2]); ti = ti[keep]
# which lip a point near the mouth belongs to: spread from the cut over the mesh, else by the line
above = U[:, 1] > lipY(np.clip(U[:, 0], XL, XR)); above = np.where(uside == 1, True, np.where(uside == -1, False, above))
# the face's free skin: inside the oval of its landmarks, grown a little; everything else is held still
OV = [10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109]
from matplotlib.path import Path
ov = LM[OV][:, :2]; cen = ov.mean(0); inov = Path(cen + (ov - cen) * 0.985).contains_points(U[:, :2]) & fru
under = fru & (U[:, 1] < LM[152, 1] + 0.004) & (U[:, 1] > LM[152, 1] - 0.040) & (np.abs(U[:, 0] - XM) < 0.045)
free = inov | under | (hw > 0.2) & (U[:, 1] < LM[152, 1] + 0.004) & (U[:, 1] > LM[152, 1] - 0.045) & (U[:, 2] > LM[152, 2] - 0.075) & (np.abs(U[:, 0] - XM) < 0.050)
# (the jaw's free skin is not the face's front alone: under the chin and round the jaw's edge the skin runs back past any front,
#  and held still there it tore; it is what is painted as skin, from the nose's foot down to the throat, forward of the ears)
if TEX:
    from PIL import Image
    im = np.asarray(Image.open(TEX).convert('RGB'), float) / 255; q = A['uv'][uix]; h_, w_ = im.shape[:2]
    c = im[np.clip((q[:, 1] % 1) * h_, 0, h_ - 1).astype(int), np.clip((q[:, 0] % 1) * w_, 0, w_ - 1).astype(int)]; skin = (c.max(1) > 0.42) & (c[:, 0] > c[:, 2] * 1.12); TEXIM, UVU = im, q
    skin |= (np.hypot((U[:, 0] - XM) / 1.3, U[:, 1] - LM[13, 1]) < 0.022) & fru
    skin |= (np.abs(U[:, 0] - XM) < 0.052) & (U[:, 1] < LM[17, 1]) & (U[:, 1] > LM[152, 1] - 0.062) & (U[:, 2] > LM[152, 2] - 0.075)
else: skin = np.ones(nu, bool); TEXIM = UVU = None
nk = (A['we'] * np.isin(A['jo'], [H, names.index('neck')])).sum(1)[uix]
zt = min(LM[234, 2], LM[454, 2])
jfree = skin & (nk > 0.4) & (U[:, 1] < LM[2, 1] + 0.004) & (U[:, 1] > LM[152, 1] - 0.062) & (U[:, 2] > zt - 0.012 - 0.05 * np.clip((LM[152, 1] - U[:, 1]) / 0.03, 0, 1))
# ------------------------------------------------------------------ 5 · smooth fields over the skin (a bilaplacian on the cut mesh: no kinks at what holds it)
def lap(sel):
    f = ti[sel[ti].any(1)]; I, J, W = [], [], []
    for a, b, c in ((0, 1, 2), (1, 2, 0), (2, 0, 1)):
        u = U[f[:, a]] - U[f[:, c]]; v = U[f[:, b]] - U[f[:, c]]; cot = (u * v).sum(1) / np.maximum(np.linalg.norm(np.cross(u, v), axis=1), 1e-12); cot = np.clip(cot, 0.05, 5.0) / 2
        I += [f[:, a], f[:, b]]; J += [f[:, b], f[:, a]]; W += [cot, cot]
    W = sp.csr_matrix((np.concatenate(W), (np.concatenate(I), np.concatenate(J))), shape=(nu, nu)); L = sp.diags(np.asarray(W.sum(1)).ravel()) - W
    ar = np.zeros(nu); aa = np.linalg.norm(np.cross(U[f[:, 1]] - U[f[:, 0]], U[f[:, 2]] - U[f[:, 0]]), axis=1) / 6
    for k in range(3): np.add.at(ar, f[:, k], aa)
    return L, np.maximum(ar, 1e-9)
used = np.zeros(nu, bool); used[ti.ravel()] = True
# (a hole in the jaw's skin, points the tests above left out with the jaw's all round them, held still and tore a nick under the chin as the
#  mouth opened: any patch of points shut in by the jaw's own is the jaw's)
from scipy.sparse.csgraph import connected_components as _cc
_e = np.vstack([ti[:, [0, 1]], ti[:, [1, 2]], ti[:, [2, 0]]]); _k = ~jfree[_e[:, 0]] & ~jfree[_e[:, 1]]; _g = sp.csr_matrix((np.ones(_k.sum()), (_e[_k, 0], _e[_k, 1])), shape=(nu, nu)); _n, _lb = _cc(_g, directed=False)
_sz = np.bincount(_lb[~jfree], minlength=_n); _hole = ~jfree & (_sz[_lb] < 700) & (U[:, 1] < LM[2, 1]) & (U[:, 1] > LM[152, 1] - 0.05) & (U[:, 2] > LM[152, 2] - 0.05) & (np.abs(U[:, 0] - XM) < 0.05); print('the jaw: holes filled', int(_hole.sum()), 'points'); jfree = jfree | _hole
free = free | jfree
L0, AR = lap(free & used)
def solve(fix, val, order=2, sel=None):                # fix: mask of held points; val: (nu, k) their values; the rest of the free skin as smooth as can be
    fr_ = (free if sel is None else sel) & used; un = fr_ & ~fix; idx = np.where(un)[0]; val = val.reshape(nu, -1)
    M = L0 if order == 1 else L0 @ sp.diags(1 / AR) @ L0
    Auu = M[idx][:, idx] + sp.identity(len(idx)) * 1e-9 * M.diagonal().mean(); kn = np.where(~un)[0]; rhs = -(M[idx][:, kn] @ np.where(fix[kn][:, None], val[kn], 0.0)); lu = spl.splu(sp.csc_matrix(Auu)); x = lu.solve(np.asarray(rhs)); r = np.where(fix[:, None], val, 0.0); r[idx] = x.reshape(len(idx), -1); return r
near_lm = lambda i, r: np.linalg.norm(U - LM[i], axis=1) < r
KT = cKDTree(U[fru]); fidx = np.where(fru)[0]
def at_lm(i, sideWant=0):                              # the point of the skin nearest a landmark (on the lip asked for)
    d, k = KT.query(LM[i], k=24); c = fidx[k]
    if sideWant: c = [q for q in c if (above[q] if sideWant > 0 else not above[q])] or list(c)
    return c[0]
MD = np.zeros((nu, len(MORPHS), 3)); mi = {m: i for i, m in enumerate(MORPHS)}
# ---- the jaw: a turn about the hinge in front of the ears, by how much each point belongs to the jaw
TMJ = np.array([XM, (LM[234, 1] + LM[454, 1]) / 2 - 0.004, min(LM[234, 2], LM[454, 2]) - 0.004]); print('hinge', TMJ.round(3), 'corners', CR.round(3), CL.round(3))
xr = np.abs(U[:, 0] - XM) / HW; ylp = lipY(np.clip(U[:, 0], XL, XR))
fix = ~jfree; val = np.zeros((nu, 1))
def hold(m, v):
    global fix; m = m & jfree & used; fix = fix | m; val[m, 0] = v if np.isscalar(v) else v[m]
nose = U[:, 1] > LM[2, 1] - 0.002
hold(nose & fru & (np.abs(U[:, 0] - XM) < 0.030), 0.0); hold(U[:, 1] > LM[4, 1] + 0.004, 0.0)
hold(above & (U[:, 1] < LM[2, 1]) & (xr < 0.42) & fru, 0.0)
chin = ~above & (U[:, 1] < LM[17, 1]) & (U[:, 1] > LM[152, 1] - 0.002) & (np.abs(U[:, 0] - XM) < 0.022) & (U[:, 2] > LM[152, 2] - 0.012); hold(chin, 1.0)
hold(fru & ~above & (xr < 0.45) & (U[:, 1] <= ylp) & (U[:, 1] > LM[17, 1] - 0.001), 1.0)
# (the jaw's bone along its edge from the chin to under the ear: it all turns with the hinge; near the hinge a turn moves little)
JE = LM[[152, 377, 400, 378, 379, 365, 397, 288]], LM[[152, 148, 176, 149, 150, 136, 172, 58]]; jv = [1, 1, 1, 1, 0.98, 0.9, 0.72, 0.4]
for J_ in JE:
    for a_ in range(len(J_) - 1):
        for f_ in np.linspace(0, 1, 5): hold(np.linalg.norm(U[:, :2] - (J_[a_, :2] * (1 - f_) + J_[a_ + 1, :2] * f_), axis=1) + 0.25 * np.abs(U[:, 2] - (J_[a_, 2] * (1 - f_) + J_[a_ + 1, 2] * f_)) < 0.0028, jv[a_] * (1 - f_) + jv[a_ + 1] * f_)
for i in (61, 291): hold(near_lm(i, 0.0022), 0.46)
hold((U[:, 1] < LM[152, 1] - 0.050), 0.0)
wj = np.clip(solve(fix, val, sel=jfree)[:, 0], 0, 1.05)
TH = np.radians(9.5)                                   # (jaw 1 = a wide open mouth, 9.5 degrees; speech asks 0.1 to 0.55 of it)
def turn(w):
    a = TH * w; c, s_ = np.cos(a), np.sin(a); y, z = U[:, 1] - TMJ[1], U[:, 2] - TMJ[2]; y2 = c * y - s_ * z; z2 = s_ * y + c * z; return np.stack([np.zeros(nu), y2 - y, z2 - z], 1)
MD[:, mi['jaw']] = turn(wj) * (wj > 1e-4)[:, None]
# (as the jaw drops the upper lip lifts a little and shows the edge of the teeth, and the mouth narrows a little: a mouth opened in speech)
ul = above & fru & (U[:, 1] < LM[2, 1]) & (U[:, 1] > ylp - 0.001); k_ = np.clip(1 - (U[:, 1] - ylp) / np.maximum(LM[2, 1] - ylp, 1e-4), 0, 1) * np.clip(1 - (xr / 0.95) ** 2, 0, 1) * ul
MD[:, mi['jaw'], 1] += 1.5 * mm * smo(k_)
# (the corners come in a little as the mouth opens: the cheeks' pull)
fix = ~free; val3 = np.zeros((nu, 3))
def hold3(i, d, sd=0, r=0.0014):
    global fix; m = near_lm(i, r) & free & used & fru
    if sd: m &= above if sd > 0 else ~above
    k = at_lm(i, sd); m[k] = True; fix = fix | m; val3[m] = d
def still(ids, r=0.0014):
    for i in ids: hold3(i, [0, 0, 0], 0, r)
RING = [1, 2, 98, 327, 97, 326, 129, 358, 36, 266, 50, 280, 123, 352, 147, 376, 213, 433, 192, 416, 138, 367, 169, 394, 140, 369, 171, 396, 175, 152, 148, 377, 176, 400]
def lips(name, f, extra=()):                          # f(u, up) -> displacement in mm: u -1..1 along the mouth, for the upper and the lower lip
    global fix, val3
    fix = ~free; val3 = np.zeros((nu, 3)); still(RING)
    OUT_UP = [185, 40, 39, 37, 0, 267, 269, 270, 409]; OUT_LO = [146, 91, 181, 84, 17, 314, 405, 321, 375]; IN = [191, 80, 81, 82, 13, 312, 311, 310, 415]; INL = [95, 88, 178, 87, 14, 317, 402, 318, 324]
    for i in OUT_UP: hold3(i, np.array(f((LM[i, 0] - XM) / HW, 1, 0)) * mm, 1)
    for i in IN: hold3(i, np.array(f((LM[i, 0] - XM) / HW, 1, 1)) * mm, 1, 0.0009)
    for i in OUT_LO: hold3(i, np.array(f((LM[i, 0] - XM) / HW, -1, 0)) * mm, -1)
    for i in INL: hold3(i, np.array(f((LM[i, 0] - XM) / HW, -1, 1)) * mm, -1, 0.0009)
    for i, sg in ((61, -1), (291, 1)): hold3(i, np.array(f(sg, 0, 0)) * mm, 0, 0.002)
    for i, d in extra: hold3(i, np.array(d) * mm, 0, 0.003)
    MD[:, mi[name]] += solve(fix, val3)
g = lambda u, p=1.0: np.sign(u) * abs(u) ** p
lips('wide', lambda u, sd, inn: [4.6 * g(u, 1.3), 0.7 * abs(u) + (-0.5 if sd > 0 else 0.5) * (1 - abs(u)), -2.6 * u * u - 0.6])
lips('round', lambda u, sd, inn: [-6.6 * g(u, 1.1), (0.9 if sd > 0 else -0.7) * (1 - u * u), 3.6 * (1 - 0.35 * u * u)])
lips('press', lambda u, sd, inn: [0.6 * g(u), (-1.1 if sd > 0 else 1.0) * (1 - 0.6 * u * u) * (0.6 if inn else 1.0), -1.3 * (1 - 0.5 * u * u)])
lips('smile', lambda u, sd, inn: [4.0 * g(u, 1.6), 4.2 * abs(u) ** 2.2 - 0.3, -2.4 * u * u], [(50, [-0.4, 1.9, 1.0]), (280, [0.4, 1.9, 1.0]), (205, [-1.4, 1.8, 0.8]), (425, [1.4, 1.8, 0.8])])
# ---- the brows (held by the lids' fold, the nose's bridge, the hairline and the temples)
BR = [70, 63, 105, 66, 107, 55, 65, 52, 53, 46]; BL = [300, 293, 334, 296, 336, 285, 295, 282, 283, 276]
HOLDB = [247, 30, 29, 27, 28, 56, 190, 467, 260, 259, 257, 258, 286, 414, 6, 197, 10, 109, 338, 67, 297, 103, 332, 54, 284, 21, 251, 162, 389, 127, 356]
def brows(name, f):
    global fix, val3
    fix = ~free; val3 = np.zeros((nu, 3)); still(HOLDB)
    for ids, sg in ((BR, -1), (BL, 1)):
        xi, xo = LM[107 if sg < 0 else 336, 0], LM[70 if sg < 0 else 300, 0]
        for i in ids: u = np.clip((LM[i, 0] - xi) / (xo - xi), -0.1, 1.1); d = f(u); hold3(i, np.array([d[0] * sg, d[1], d[2]]) * mm, 0, 0.002)
    MD[:, mi[name]] += solve(fix, val3)
brows('browUp', lambda u: [0.0, 5.0 - 0.8 * abs(u - 0.6), 0.4])
brows('worry', lambda u: [-1.6 * (1 - u) ** 2, 4.4 * (1 - u) ** 1.6 - 1.0 * u, 0.5 * (1 - u)])
# ------------------------------------------------------------------ 6 · the eyes: the skin of the front as a height map, so a lid slides over the ball
from scipy.interpolate import griddata
# (the painted lashes were ridges in the skin too: round each eye, over the lid's edge, the skin is smoothed first, its border held)
_I = np.concatenate([ti[:, 0], ti[:, 1], ti[:, 2], ti[:, 1], ti[:, 2], ti[:, 0]]); _J = np.concatenate([ti[:, 1], ti[:, 2], ti[:, 0], ti[:, 0], ti[:, 1], ti[:, 2]]); _A = sp.csr_matrix((np.ones(len(_I)), (_I, _J)), shape=(nu, nu)); _A.data[:] = 1; _d = np.maximum(np.asarray(_A.sum(1)).ravel(), 1)
_w = np.zeros(nu)
for E in EYES:
    u_ = (U[:, 0] - E['x0']) / E['w']; h_ = U[:, 1] - np.interp(U[:, 0], *E['U']); _w = np.maximum(_w, smo((h_ - 0.0002) / 0.0006) * smo((0.0088 - h_) / 0.0022) * smo((u_ + 0.24) / 0.08) * smo((1.24 - u_) / 0.08))
KEEPREST = os.environ.get('KEEPREST', '0') != '0'      # (F-CAST, as delivered: the skin at rest is nobody's to smooth: its own folds and lines stay; the shut lid has its own shape and its own light)
_w *= fru * (0.0 if KEEPREST else 1.0); U0_ = U.copy()
for _ in range(60): U[:, 2] += _w * 0.6 * ((_A @ U[:, 2]) / _d - U[:, 2])
print('lids smoothed: most', round(float(np.abs(U[:, 2] - U0_[:, 2]).max()) * 1000, 2), 'mm')
for E in EYES:
    x0, x1 = E['x0'] - 0.010, E['x1'] + 0.010; y0, y1 = E['cy'] - 0.016, E['cy'] + 0.022
    m = fru & (U[:, 0] > x0) & (U[:, 0] < x1) & (U[:, 1] > y0) & (U[:, 1] < y1); ids = np.where(m)[0]; Q = U[ids]
    zs = lambda x, y, Q=Q: griddata(Q[:, :2], Q[:, 2], np.stack([x, y], 1), method='linear', fill_value=np.nan)
    x, y, z = Q[:, 0], Q[:, 1], Q[:, 2]; Uy, Ly, Cy = (np.interp(x, *E[k]) for k in ('U', 'L', 'C')); u = (x - E['x0']) / E['w']
    win = smo(np.minimum(u, 1 - u) / 0.055 + 0.15) * (u > -0.02) * (u < 1.02); win = np.where((u <= 0) | (u >= 1), 0, win)
    Cy = np.maximum(np.maximum(Cy, Uy + 0.0016), Uy + 0.0076 * np.clip(np.minimum(u, 1 - u) / 0.22, 0, 1)); My = Ly + 0.10 * (Uy - Ly)                       # where the lids meet
    lid = (y >= Uy) & (y < Cy); ball = (y < Uy) & (y > Ly); lo = (y <= Ly) & (y > Ly - 0.006)
    a = np.clip((Cy - y) / (Cy - Uy), 0, 1)
    # (her lashes are paint on the lid's own skin, up to 4 mm over its edge: stretched with it they smeared over the whole closed lid.
    #  They keep their own height at the edge that comes down, and only the clean skin above them stretches)
    bl_ = np.minimum(0.0043 * np.clip(np.minimum(u, 1 - u) / 0.16, 0.15, 1), 0.62 * (Cy - Uy)); hb_ = np.clip(y - Uy, 0, None)
    lidy = My + hb_ / np.maximum(Cy - Uy, 1e-5) * (Cy - My)            # (since lidpaint.py cleaned the whole lid, it stretches evenly)
    ny = np.where(lid, lidy, np.where(ball, My - 0.0001, np.where(lo, y + (My - Ly) * smo(1 - (Ly - y) / 0.006), y))); ny = y + (ny - y) * win
    nz = zs(x, ny); nz = np.where(np.isnan(nz), z, nz)
    # the closed lid lies over the ball: the ball's own surface (a quadratic through its painted skin), 0.8 mm of lid on it, running into the skin at the fold
    B_ = np.where(ball & (u > 0.12) & (u < 0.88))[0]; qx_, qy_ = x - (E['x0'] + E['x1']) / 2, y - E['cy']; M_ = lambda i, yy: np.stack([np.ones(len(yy)), qx_[i], yy, qx_[i] ** 2, yy ** 2, qx_[i] * yy], 1)
    co_, *_ = np.linalg.lstsq(M_(B_, qy_[B_]), z[B_], rcond=None); al_ = np.arange(len(x)); zb_ = M_(al_, ny - E['cy']) @ co_ + 0.0008 * np.sin(np.pi * np.clip(u, 0.02, 0.98)) ** 0.5; t_ = np.clip((ny - My) / np.maximum(Cy - My, 1e-5), 0, 1)
    k_ = smo((t_ - 0.45) / 0.55); sd_ = smo((0.5 - np.abs(np.clip(u, 0, 1) - 0.5)) / 0.12); lz_ = np.maximum(zb_, zs(x, np.clip(ny, None, None))) if False else zb_ * (1 - k_) + np.where(np.isnan(zs(x, ny)), z, zs(x, ny)) * k_; lz_ = nz * (1 - sd_) + lz_ * sd_
    nz = np.where(lid, lz_, np.where(ball, nz - 0.0016 * win, np.where(lo, nz + 0.2 * mm * win, z))); nz = z + (nz - z) * win
    d = np.zeros((len(ids), 3)); d[:, 1] = ny - y; d[:, 2] = nz - z
    # (the lid's own move made even over it: at a narrow corner the stretch and the ball's surface met in a fold, his right eye's)
    r_ = np.full(nu, -1); r_[ids] = np.arange(len(ids)); sk_ = ~(ball | lo); As = _A[ids][:, ids]; Ws = sp.diags(sk_.astype(float)); As = Ws @ As @ Ws; ds = np.maximum(np.asarray(As.sum(1)).ravel(), 1); edge_ = lid & (y < Uy + 0.0006)
    for _ in range(14): q_ = (As @ d) / ds[:, None]; m_ = lid & ~edge_; d[m_] = 0.45 * d[m_] + 0.55 * q_[m_]
    E['Q'] = Q; E['skinBlink'] = (ids, d)             # (R128: the skin itself no longer stretches into a lid: a lid of its own closes over the eye, lidShell below; the stretch above is laid only on a body with no sheet, skinLid)
    # the upper lid raised (fear): the lid's edge up, its fold folding over it
    dy = 1.5 * mm * a ** 0.8 * lid * win + 0.0 * y; MD[ids, mi['lidUp'], 1] = dy; bl = ball & (y > Uy - 0.0022); MD[ids[bl], mi['lidUp'], 1] = (1.5 * mm * smo(1 - (Uy - y) / 0.0022) * win)[bl]
    # his gaze: the painted eye slides under the lids over its own ball
    ic = LM[E['iris'], :2]; ir = np.mean([np.hypot(*(LM[k, :2] - ic)) for k in E['irisR']]); r = np.hypot(x - ic[0], y - ic[1])
    edge = np.minimum(Uy - y, y - Ly); ge = smo((edge + 0.0003) / 0.0010)
    if EYESHAPE:                                       # (3b: a step stands at the painted edges now: what slides comes to rest a hair before it)
        Rp_, Bp_ = np.interp(x, *E['edge'][:2]), np.minimum(np.interp(x, *E['B']), np.interp(x, *E['edge'][:2]) - 0.0006); edge = np.minimum(Rp_ - y, y - Bp_) - 0.0001; ge = smo(edge / 0.0015); ball = (edge > 0) & (x > E['edge'][2]) & (x < E['edge'][3])
    gx = np.where(x > ic[0], np.clip((E['x1'] - x) / max(E['x1'] - ic[0] - ir, 1e-4), 0, 1), np.clip((x - E['x0']) / max(ic[0] - ir - E['x0'], 1e-4), 0, 1)); gx = np.where(r < ir, 1, gx) ** 0.9
    gw = ball * ge * gx
    for nm, dx, dyy in (('lookX', 3.6 * mm, 0), ('lookY', 0, 2.4 * mm)):
        qx, qy = x + dx * gw, y + dyy * gw; qz = zs(qx, qy); qz = np.where(np.isnan(qz), z, qz); d = np.stack([qx - x, qy - y, (qz - z) * (gw > 0)], 1); MD[ids, mi[nm]] = d
    # (looking up or down takes the lids a little with it: laid by the player of the face, never here)
    print('eye', 'iris radius mm', round(ir * 1000, 2), 'opening', round((np.interp(ic[0], *E['U']) - np.interp(ic[0], *E['L'])) * 1000, 2), 'lid skin', int(lid.sum()), 'ball', int(ball.sum()))
# (the light on the lids: the painted lashes were bumps in the skin's own normals too, and stayed on the closed lid as streaks: round each
#  eye the normals are the smoothed skin's own)
fn = np.cross(U[ti[:, 1]] - U[ti[:, 0]], U[ti[:, 2]] - U[ti[:, 0]]); vn = np.zeros((nu, 3))
for k in range(3): np.add.at(vn, ti[:, k], fn)
I_ = np.concatenate([ti[:, 0], ti[:, 1], ti[:, 2], ti[:, 1], ti[:, 2], ti[:, 0]]); J_ = np.concatenate([ti[:, 1], ti[:, 2], ti[:, 0], ti[:, 0], ti[:, 1], ti[:, 2]]); AD = sp.csr_matrix((np.ones(len(I_)), (I_, J_)), shape=(nu, nu)); AD.data[:] = 1; dg = np.maximum(np.asarray(AD.sum(1)).ravel(), 1)
vn /= np.maximum(np.linalg.norm(vn, axis=1, keepdims=True), 1e-12)
for _ in range(26): vn = 0.35 * vn + 0.65 * (AD @ vn) / dg[:, None]; vn /= np.maximum(np.linalg.norm(vn, axis=1, keepdims=True), 1e-12)
kn_ = np.zeros(nu)
for E in EYES: cx = (E['x0'] + E['x1']) / 2; kn_ = np.maximum(kn_, 1 - smo((np.hypot((U[:, 0] - cx) / 1.35, U[:, 1] - E['cy'] - 0.002) - 0.0125) / 0.006))
kn_ *= fru
if KEEPREST and EYESHAPE:      # (its light too, but where the eye's own shape was moved: there the skin's direction is the moved skin's)
    _mv = np.zeros(nu); np.maximum.at(_mv, inv, np.abs(A['pos'][:, 2] - Z0_ALL)); 
    for _ in range(6): _mv = np.maximum(_mv, (AD @ _mv) / dg)
    kn_ *= smo((_mv - 0.00006) / 0.00030); print('as delivered: the light turned on', int((kn_ > 0.02).sum()), 'places of', nu, '(where the eye was given its shape)')
NN = A['nor'] * (1 - kn_[inv])[:, None] + vn[inv] * kn_[inv][:, None]; A['nor'] = NN / np.maximum(np.linalg.norm(NN, axis=1, keepdims=True), 1e-9)
# ------------------------------------------------------------------ 7 · THE MOUTH BEHIND THE LIPS (one small mesh, its colours in its vertices)
o = np.argsort(U[inv[up_ids], 0]); ring = inv[up_ids][o]; _, k = np.unique(np.round(U[ring, 0] / 0.0006).astype(int), return_index=True); ring = ring[k]
ringL = inv[lo_ids][np.argsort(U[inv[lo_ids], 0])]; tl = cKDTree(U[ringL]); ringL = ringL[tl.query(U[ring])[1]]
import os
MOUTH2 = os.environ.get('MOUTH2', '1') != '0'          # (23 Dec 2026: the mouth closed behind, teeth that fade into it. 0: as it was before, to the last number)
arch = lambda x, back: np.interp(np.abs(x - XM) / HW, [0, 0.5, 1.0], [0, 0.0030, 0.0125]) * 0 + 0
def strip(rows):                                       # rows of points -> a grid of triangles
    n = len(rows[0][0]); V, C, W = [], [], []
    for p, c, w in rows: V.append(p); C.append(np.broadcast_to(np.asarray(c, float), (n, 3)).copy()); W.append(np.broadcast_to(np.asarray(w, float), (n,)).copy())
    T = []; r = len(rows)
    for i in range(r - 1):
        for j in range(n - 1): a, b, c_, d_ = i * n + j, i * n + j + 1, (i + 1) * n + j, (i + 1) * n + j + 1; T += [[a, c_, b], [b, c_, d_]]
    return np.vstack(V), np.vstack(C), np.concatenate(W), np.array(T)
MV, MC, MW, MT = [], [], [], []
def add(q): n = sum(len(v) for v in MV); MV.append(q[0]); MC.append(q[1]); MW.append(q[2]); MT.append(q[3] + n)
pu, pl = U[ring], U[ringL]; wu, wl = wj[ring], wj[ringL]; un = (pu[:, 0] - XM) / HW; edge = np.clip(1 - np.abs(un) ** 4, 0, 1)
off = lambda p, dy, dz: p + np.stack([np.zeros(len(p)), dy * edge, dz * (0.25 + 0.75 * edge)], 1)
LIPIN, GUM, DARK = [0.36, 0.10, 0.09], [0.30, 0.09, 0.09], [0.012, 0.004, 0.004]
# THE MOUTH IS CLOSED BEHIND (23 Dec 2026, FRAMES' finding 11: "her teeth stop at a hard edge with the rest of the mouth black"). The two linings, the upper lip's and the lower's, ran 40 mm back and
# ENDED there, 10 mm apart and more with the jaw open: from a lens at the mouth's height one looked straight through her head, between her teeth and her lower lip, at the inside of
# the back of her neck, skin in full light, as far as where her hair begins: a white block with an upright edge. On the two men what stood there was their hair's dark inside, so nobody saw it;
# from the side there was a wedge of the cheek's inside at each corner too. Now a throat joins the two linings and each side is shut by a cheek (nothing of the linings' own points moved).
# And it is painted as an open mouth is seen: wet red just inside the lips, falling to a dark warm red a few millimetres in (never black: a black mouth is a hole).
if MOUTH2: DARK = [0.040, 0.011, 0.010]
# (the upper lip's inside lies in FRONT of the teeth: its third and fourth rows ran through them, so where the lips stood forward a torn edge of gum showed across the teeth)
UPR = [(0.0006, -0.0028), (0.0040, -0.0043), (0.0105, -0.0052), (0.0125, -0.0200), (0.0050, -0.0400)] if MOUTH2 else [(0.0006, -0.0028), (0.0042, -0.0062), (0.0105, -0.0085), (0.0125, -0.0200), (0.0050, -0.0400)]
add(strip([(pu, LIPIN, wu), (off(pu, *UPR[0]), LIPIN, wu), (off(pu, *UPR[1]), GUM, wu * 0.5), (off(pu, *UPR[2]), GUM, 0), (off(pu, *UPR[3]), DARK, 0), (off(pu, *UPR[4]), DARK, 0.2)]))
add(strip([(off(pl, -0.0050, -0.0400), DARK, 0.4), (off(pl, -0.0130, -0.0200), DARK, 0.9), (off(pl, -0.0105, -0.0090), GUM, 1), (off(pl, -0.0046, -0.0066), GUM, np.maximum(wl, 0.8 * edge)), (off(pl, -0.0006, -0.0028), LIPIN, wl), (pl, LIPIN, wl)]))
if MOUTH2:
    DEEP = [0.020, 0.006, 0.006]; add(strip([(off(pu, 0.0050, -0.0400), DARK, 0.2), ((off(pu, 0.0050, -0.0400) + off(pl, -0.0050, -0.0400)) / 2 - np.array([0, 0, 0.004]), DEEP, 0.3), (off(pl, -0.0050, -0.0400), DARK, 0.4)]))      # the throat
    UP_ = [(pu, LIPIN, wu), (off(pu, *UPR[0]), LIPIN, wu), (off(pu, *UPR[1]), GUM, wu * 0.5), (off(pu, *UPR[2]), GUM, 0 * wu), (off(pu, *UPR[3]), DARK, 0 * wu), (off(pu, *UPR[4]), DARK, 0 * wu + 0.2)]
    LO_ = [(off(pl, -0.0050, -0.0400), DARK, 0 * wl + 0.4), (off(pl, -0.0130, -0.0200), DARK, 0 * wl + 0.9), (off(pl, -0.0105, -0.0090), GUM, 0 * wl + 1), (off(pl, -0.0046, -0.0066), GUM, np.maximum(wl, 0.8 * edge)), (off(pl, -0.0006, -0.0028), LIPIN, wl), (pl, LIPIN, wl)]
    for j_ in (0, len(pu) - 1):                        # a cheek at each corner: the end of every row of both linings, fanned about their middle
        q_ = np.array([p_[j_] for p_, _, _ in UP_ + LO_]); w_ = np.array([v_[j_] for _, _, v_ in UP_ + LO_]); c_ = np.array([k_ for _, k_, _ in UP_ + LO_], float) * 0.6; n_ = len(q_); f_ = [[i, (i + 1) % n_, n_] for i in range(n_)]; f_ = f_ if j_ else [[b, a, c] for a, b, c in f_]
        add((np.vstack([q_, q_.mean(0)]), np.vstack([c_, np.array(DARK) * 0.8]), np.append(w_, w_.mean()), np.array(f_)))
def teeth(up):                                         # a row along the arch: each tooth its own width, a darker line between
    wd = [8.4, 6.6, 7.6, 6.8, 6.6] if up else [5.3, 5.8, 6.7, 6.9, 7.0]; xs, col = [], []; x = 0.0
    for w_ in wd:
        for f, c in ((0.0, 0.35), (0.10, 0.86), (0.5, 1.0), (0.90, 0.86), (1.0, 0.35)): xs.append(x + w_ * f); col.append(c)
        x += w_
    xs = np.array(xs) * mm; col = np.array(col); X = np.concatenate([-xs[::-1], xs[1:]]); K = np.concatenate([col[::-1], col[1:]])
    R = 0.0235; z = -np.abs(X) ** 2 / (2 * R) * 1.02; keep = np.abs(X) < HW * 0.98; X, K, z = X[keep], K[keep], z[keep]; dim = 1 - 0.62 * (np.abs(X) / HW) ** 1.4
    y0 = float(lipY(XM)); zf = ZLIP - (0.0052 if up else 0.0070); n = len(X); base_ = np.stack([XM + X, np.full(n, y0), zf + z], 1); c = lambda k: np.stack([0.66 * K * dim * k, 0.61 * K * dim * k, 0.52 * K * dim * k], 1)
    r = lambda dy, dz: base_ + np.array([0, dy, dz])
    if up: return strip([(r(0.0100, -0.0010), GUM, 0), (r(0.0074, 0.0), c(0.55), 0), (r(0.0030, 0.0004), c(0.95), 0), (r(-0.0012, 0.0), c(1.0), 0), (r(-0.0016, -0.0012), c(0.7), 0), (r(0.0060, -0.0040), DARK, 0)])
    return strip([(r(-0.0010, -0.0040), DARK, 1), (r(-0.0012, -0.0012), c(0.6), 1), (r(-0.0014, 0.0), c(0.82), 1), (r(-0.0050, 0.0003), c(0.80), 1), (r(-0.0085, 0.0), c(0.5), 1), (r(-0.0110, -0.0008), GUM, 1)])
def teeth2(up):
    # A ROW OF TEETH THAT READS AS TEETH (the same day). What was one ruled white bar with a dark line at every seven millimetres, as bright at the corner as in the middle: each tooth is now its own
    # (a little rounded at its lower corners, the side ones shorter than the two in front), the line between two a soft one, and the row goes into the mouth's own shade: lit in front, less
    # under the lip that hangs over it, and falling into the dark toward the corners, as the row turns away behind the cheeks. It stops inside the corners: run out to them it came through
    # the skin beside the mouth whenever the lips drew together for an "oo"
    # (26 Dec 2026: the side ones go into the shade later and never wholly, the row a seventh darker: before, three teeth stood in the middle of an open mouth and black on both sides. The heads made until then were given it by teethback.mjs)
    wd, dl = ([8.4, 6.6, 7.6, 6.8, 6.6], [0.0, 0.75, 0.15, 0.5, 0.9]) if up else ([5.3, 5.8, 6.7, 6.9, 7.0], [0.1, 0.0, 0.2, 0.3, 0.5]); xs, col, rag = [], [], []; x = 0.0
    for w_, d_ in zip(wd, dl):
        for f, c, r_ in ((0.0, 0.66, 0.46), (0.08, 0.92, 0.14), (0.30, 1.0, 0.02), (0.70, 1.0, 0.0), (0.92, 0.92, 0.18), (1.0, 0.66, 0.52)): xs.append(x + w_ * f); col.append(c); rag.append(d_ + r_)
        x += w_ + 1e-4
    xs = np.array(xs) * mm; X = np.concatenate([-xs[:0:-1], xs]); K = np.concatenate([np.array(col)[:0:-1], col]); G_ = np.concatenate([np.array(rag)[:0:-1], rag]) * mm; keep = np.abs(X) < HW * 0.80; X, K, G_ = X[keep], K[keep], G_[keep]
    # (the row keeps BEHIND the lips all the way along: on one arch of its own it stood level with the mouth's corners, and came through the cheek when they drew in)
    zl = np.interp(XM + X, pu[:, 0], pu[:, 2]) if pu[0, 0] < pu[-1, 0] else np.interp(XM + X, pu[::-1, 0], pu[::-1, 2]); z = np.minimum(-X ** 2 / (2 * 0.0235) * 1.02, zl - ZLIP - 0.0035 * (np.abs(X) / HW) ** 2); dim = 0.86 * (0.20 + 0.80 * (1 - smo((np.abs(X) / HW - 0.32) / 0.62))); y0 = float(lipY(XM)); zf = ZLIP - (0.0052 if up else 0.0070); n = len(X); base_ = np.stack([XM + X, np.full(n, y0), zf + z], 1); c = lambda k: np.stack([0.66 * K * dim * k, 0.60 * K * dim * k, 0.51 * K * dim * k], 1); sg = 1 if up else -1
    r = lambda dy, dz, g=0.0: base_ + np.stack([np.zeros(n), dy + sg * g * G_, np.full(n, dz)], 1); gum_ = np.array(GUM) * dim[:, None] * 0.55; back = np.array(DARK) * 0.8
    if up: return strip([(r(0.0100, -0.0010), gum_, 0), (r(0.0074, 0.0), c(0.18), 0), (r(0.0032, 0.0004), c(0.34), 0), (r(0.0012, 0.0004), c(0.62), 0), (r(-0.0004, 0.0002, 0.35), c(0.90), 0), (r(-0.0013, -0.0001, 0.9), c(1.0), 0), (r(-0.0017, -0.0009, 1.0), c(0.72), 0), (r(-0.0012, -0.0021, 1.0), c(0.30), 0), (r(0.0060, -0.0045), back, 0)])
    return strip([(r(-0.0016, -0.0045), back, 1), (r(-0.0014, -0.0021, 1.0), c(0.22), 1), (r(-0.0012, -0.0009, 1.0), c(0.42), 1), (r(-0.0016, 0.0, 0.8), c(0.50), 1), (r(-0.0050, 0.0003), c(0.42), 1), (r(-0.0085, 0.0), c(0.22), 1), (r(-0.0110, -0.0008), gum_, 1)])
if MOUTH2: add(teeth2(True)); add(teeth2(False))
else: add(teeth(True)); add(teeth(False))
def tongue():
    a = np.linspace(-1, 1, 15); rows = []
    for v, (dy, dz, w_, k) in enumerate([(-0.0068, -0.0100, 0.0095, 0.8), (-0.0050, -0.0125, 0.0125, 1.0), (-0.0036, -0.0190, 0.0150, 0.85), (-0.0040, -0.0280, 0.0155, 0.45), (-0.0060, -0.0380, 0.0150, 0.12)]):
        X = a * w_; rows.append((np.stack([XM + X, np.full(15, float(lipY(XM)) + dy) - 0.0032 * a ** 2 - 0.0008 * np.exp(-(a / 0.12) ** 2), np.full(15, ZLIP + dz) - 0.003 * a ** 2], 1), np.array([0.42, 0.16, 0.15]) * k, 0.92))
    return strip(rows)
def tongue2():
    # THE TONGUE: a soft dark hump at the foot of the opening, seen between the rows when the mouth opens and never pink: it lies behind the lower teeth, a millimetre and a half higher than
    # the first one did, and does not drop all the way with the jaw (0.6 of it, less at its root), as a tongue in speech does not; a shallow line down its middle; dark toward its sides
    a = np.linspace(-1, 1, 17); rows = []
    for dy, dz, w_, k, wj_ in ((-0.0066, -0.0102, 0.0090, 0.30, 0.72), (-0.0040, -0.0116, 0.0118, 0.52, 0.66), (-0.0025, -0.0150, 0.0142, 0.58, 0.60), (-0.0024, -0.0205, 0.0152, 0.42, 0.55), (-0.0034, -0.0285, 0.0155, 0.20, 0.48), (-0.0056, -0.0385, 0.0150, 0.07, 0.42)):
        X = a * w_; rows.append((np.stack([XM + X, np.full(17, float(lipY(XM)) + dy) - 0.0030 * a ** 2 - 0.0006 * np.exp(-(a / 0.14) ** 2), np.full(17, ZLIP + dz) - 0.003 * a ** 2], 1), np.array([0.46, 0.15, 0.13]) * k * (1 - 0.62 * np.abs(a) ** 1.6)[:, None], wj_))
    return strip(rows)
add(tongue2() if MOUTH2 else tongue())
LASHK = float(os.environ.get('LASH', '1')); nMouth = sum(len(v) for v in MV); LASH = []                # (LASH=0.5: a man's, short)
# (R138, 23 Dec 2026, of Master Zavier: "He also looks like he dont have eyelashes. Add eyelashes but make sure they look softened". A man's lashes at half length, 0.2 mm
#  across and thirty to an eye, are under a pixel at every distance the game shows a face from: nothing is seen of them. Lashes that are SEEN and soft are many soft hairs lying
#  over one another, darkest at their roots: LASHN times as many, each LASHW times as wide, its paint LASHA as strong; the line of their roots LASHLINE as deep, LASHLA as strong.
#  Each 1 unless told: the faces made before these were are made as they were, to the last number)
LASHN, LASHW, LASHA, LASHLINE, LASHLA = (float(os.environ.get(k_, '1')) for k_ in ('LASHN', 'LASHW', 'LASHA', 'LASHLINE', 'LASHLA'))
# (R147, 23 Dec 2026, of Master Zavier's: "the eyelashes can be slightly longer, cover more of his eye area (now it cuts off abruptly) ,but all of it made softer". The hairs stood
#  from 8 % of the eye's found width to 94 % of it at nearly their full length and stopped: a fringe cut off short of both corners. LASHSPAN=<from>,<to>: where the hairs stand
#  along the lid, from the nose's side to the ear's, as shares of the eye's found width (it may run a little past 1: the painted corner's tip lies past the found one);
#  LASHTAPER: how much shorter and finer a hair is at the span's very ends (0.75: a quarter of its length), growing to its full length a seventh of the way in, so the fringe
#  runs out to nothing instead of stopping; LASHFADE: how soon a hair pales toward its tip (0.7 as it was; more: sooner, a softer tip). Unset, every face is made as it was.)
LASHSPAN = [float(v_) for v_ in os.environ['LASHSPAN'].split(',')] if os.environ.get('LASHSPAN') else None; LASHTAPER = float(os.environ.get('LASHTAPER', '0')); LASHFADE = float(os.environ.get('LASHFADE', '0.7'))
LASHF, LASHSIDE = float(os.environ.get('LASHF', '6.8')), int(os.environ.get('LASHSIDE', '2'))      # (EYESHAPE: how far the longest lash stands out of the lid, mm; and which hairs have a second blade, seen from the side: one in so many)
LASHENDS = float(os.environ.get('LASHENDS', '0.03'))      # (how far in from each painted corner the line of the roots begins, as a share of the eye's width: at 0.03 it runs out to both corners as a hair's line, a drawn flick where the edge falls steeply)
rs = np.random.RandomState(7)
# THE LIDS CLOSE AS PAINT ON THE FACE'S OWN SKIN (22 Dec 2026, Chad, R128 to R135 of docs/V33.0-E5C5-PLAN.md; the method and where it comes from: docs/research/V33.0-EYELIDS.md).
# A blink was first the skin over the eye pulled down over it (4 mm of paint drawn out to 13, a generated sheet's small charts torn along their seams: "crumpled", R128), then a
# lid of its own laid over the eye (seen as a piece however it was blended: its edge, its ends, the painted fold standing over it: R130, R131, R133). Neither is how it is done
# where the eye is paint. NOTHING MOVES AND NOTHING IS LAID OVER THE FACE: the skin's own shader repaints the skin, from two small sheets made here by lidatlas.py (which says how).
#   lashRoot(E): where the lashes' roots stand, along the eye's painted upper edge (eyeEdge), and what the skin there does in every shape.
#   lidSheets:   the two sheets (LIDSHEET the paint, LIDDATA the numbers), and at the paint's foot the lashes' own cards' swatches.
#   lashes(E):   the lashes, cards on a piece of their own (`l`) with the paint sheet as their own: a soft line along the lid's edge and soft tapering hairs, brown,
#                lit as the skin is. One set, riding the lid's edge from open to shut (R165).
from scipy.ndimage import gaussian_filter, gaussian_filter1d, maximum_filter, map_coordinates
from scipy.interpolate import LinearNDInterpolator, NearestNDInterpolator
import lidatlas as LA
NU_ = 28
def lashRoot(E):
    if E.get('cloud') is None: return None
    ex, ey, xa, xb = E['edge']; Q = E['Q']; li = LinearNDInterpolator(Q[:, :2], Q[:, 2]); ne = NearestNDInterpolator(Q[:, :2], Q[:, 2])
    def surf(x, y):                                    # the skin's own height at a place
        x, y = np.broadcast_arrays(np.asarray(x, float), np.asarray(y, float)); z = li(x, y); bad = np.isnan(z)
        return np.where(bad, ne(x, y), z) if bad.any() else z
    xg = np.linspace(xa - 0.0022, xb + 0.0022, NU_ + 1); xc = np.clip(xg, xa, xb); top = np.interp(xc, ex, ey) + 0.00005; z0 = surf(xg, top + (0.00030 if EYESHAPE else 0)) + 0.00010      # (3b: the lid's front, over the step)
    d_, i_ = KT.query(np.stack([xg, top + 0.0003, z0], 1), k=3); wi = fidx[i_]; ws = 1 / (d_ + 1e-5); ws /= ws.sum(1, keepdims=True)
    nsk = (A['nor'][uix[wi]] * ws[..., None]).sum(1); nsk /= np.maximum(np.linalg.norm(nsk, axis=1, keepdims=True), 1e-9)
    om = (MD[wi] * ws[..., None, None]).sum(1)         # what the skin at the lid's edge does in every shape: the lashes go with it
    return dict(rest=True, xg=xg, top=top, zr=z0 + 0.00010, xa=xa, xb=xb, nsk=nsk, om=om, jo=A['jo'][uix[wi[:, 0]]], we=A['we'][uix[wi[:, 0]]])
def skinLid(E):                                        # (a body with no sheet: the skin itself stretches into the lid as it did; it has no lashes of its own)
    ids, d = E['skinBlink']; MD[ids, mi['blink']] = d; return dict(rest=None)
def lidLift(ES):
    # THE EYE'S HOLLOW COMES FORWARD AS THE LID CLOSES (measured 22 Dec 2026 along a line up through the middle of each eye: a generated face's eye is a flat plate set 2 to 3 mm
    # BACK behind a ledge under the brow and another over the cheek, the eye painted on the plate; and the upper ledge is a WALL, two and a half millimetres of skin standing
    # straight up at one place on the face. Painted shut and left there it was a closed eye at the bottom of a window, the wall over it a dark arc: his R133). A closed lid lies
    # ON the eye and runs into the skin over and under it. So the blink shape moves the hollow's skin STRAIGHT FORWARD, never across the face (no paint is drawn out, no chart
    # torn), onto ONE SMOOTH SURFACE GIVEN BY PLACE, straight on (a height for each place on the face: the skin's own foremost height all round the hollow, carried in over it
    # as smoothly as can be, a little fuller over the ball). Every point goes to that surface's height at its own place, so the wall's points, one above another at one place,
    # all come to one height and the wall is gone. (A first cut made the surface smooth along the SKIN, point to its neighbour: the wall is 2.5 mm of skin with no width on the
    # face, and stayed a wall 1.3 mm high.) And the shape carries that surface's NORMALS, so the closed lid is lit as one smooth skin.
    K = 5000.0; X0, X1, Y0, Y1 = RECT; W, H = int(round((X1 - X0) * K)), int(round((Y1 - Y0) * K)); _, H0 = LA.flat(dict(pos=A['pos'], uv=A['uv'], ix=ix, front=fru[inv], rect=RECT), None, W, H)
    bad = H0 < -8
    if bad.any(): from scipy.ndimage import distance_transform_edt as _edt; ii = _edt(bad, return_distances=False, return_indices=True); H0 = H0[tuple(ii)]
    H0 = H0.astype(float); xs = X0 + (np.arange(W) + 0.5) / K; ys = Y1 - (np.arange(H) + 0.5) / K; Yg = np.broadcast_to(ys[:, None], (H, W)); mid = float(np.mean([(E['x0'] + E['x1']) / 2 for E in ES])); Hc = H0.copy(); wz = np.zeros((H, W)); dome = np.zeros((H, W))
    for E in ES:
        ex, ey, xa, xb = E['edge']; bx, by = E['B']; own = (xs < mid) == ((xa + xb) / 2 < mid); xc = np.clip(xs, xa, xb); R = np.interp(xc, ex, ey); B = np.minimum(np.interp(xc, bx, by), R - 0.0006); uc = np.clip((xs - xa) / (xb - xa), 0, 1)
        hi = R + 0.0030 + 0.0032 * np.sin(np.pi * uc) ** 0.5; lo = B + (-0.0002 if EYESHAPE else 0.0002); zone = own[None] & (xs[None] > xa - 0.0022) & (xs[None] < xb + 0.0022) & (Yg > lo[None]) & (Yg < hi[None])
        f3 = LA.membrane(np.repeat(np.where(zone, 0, H0)[..., None], 3, 2), zone)[..., 0]
        if EYESHAPE:                                   # (3b: a ball stands in the opening now: the shut lid lies ON it, a lid's thickness over it, as the skin over a real eye shows the clear front's own swell)
            opn_ = own[None] & (xs[None] > xa) & (xs[None] < xb) & (Yg < R[None]) & (Yg > B[None]); tk_ = 0.0013 * (np.sin(np.pi * uc) ** 0.5)[None]; fl_ = gaussian_filter(np.where(opn_, H0 + tk_, np.where(zone, H0 - 0.0004, H0)), 0.0007 * K); f3 = EF.smax(f3, fl_, 0.0010)
        Hc = np.where(zone, f3, Hc); wz = np.maximum(wz, zone.astype(float))
        dome = np.maximum(dome, (0.0002 if EYESHAPE else 0.0007) * np.sin(np.pi * np.clip((hi[None] - Yg) / np.maximum(hi - lo, 1e-4)[None], 0, 1)) * (np.sin(np.pi * uc) ** 0.7)[None] * zone)
    sg = 0.0009 * K; wz = np.clip(gaussian_filter(wz, sg) * 1.5 - 0.1, 0, 1); Hs = H0 * (1 - wz) + (gaussian_filter(Hc, sg) + gaussian_filter(dome, 0.6 * sg)) * wz      # (run into the skin round it over a millimetre: no kink where the hollow's rim was)
    gy, gx = np.gradient(gaussian_filter(Hs, 0.5 * sg), 1 / K); nf = np.dstack([-gx, gy, np.ones((H, W))]); nf /= np.linalg.norm(nf, axis=2, keepdims=True)          # (rows run DOWN the face: a height that grows with the row grows downward)
    def at(F_, x, y):                                  # a field read at places on the face
        c = np.stack([(Y1 - y) * K - 0.5, (x - X0) * K - 0.5]); return map_coordinates(F_, c, order=1, mode='nearest')
    global HSHUT, HOPEN; HSHUT, HOPEN = (lambda x, y: at(Hs, np.asarray(x, float), np.asarray(y, float))), (lambda x, y: at(H0, np.asarray(x, float), np.asarray(y, float)))      # (the height of the shut lid at a place, and of the open eye: the lashes ride between them)
    zw = np.zeros(nu); zw[inv] = A['pos'][:, 2]; x, y = U[:, 0], U[:, 1]; inr = fru & (x > X0) & (x < X1) & (y > Y0) & (y < Y1) & (free & used); w = np.where(inr, at(wz, x, y), 0.0)
    un0_ = 0.0
    if 'fold=2' in os.environ.get('EYEOPT', '') or 'two=1' in os.environ.get('EYEOPT', ''):           # (R166: a fold laid on its lid is two skins at one place. Both brought to the one height they came through each other, a broken dark line over a shut eye: what lies behind the foremost skin stays half a millimetre behind the shut lid)
        from scipy.ndimage import maximum_filter; un0_ = 0.0005 * smo((at(maximum_filter(H0, 3), x, y) - zw - 0.00025) / 0.00035)
    dz = np.where(w > 0.02, np.clip(at(Hs, x, y) - un0_ - zw, -0.0025 if KEEP0 else 0, 0.0060), 0.0); MD[:, mi['blink'], 2] = dz
    ncl = np.stack([at(nf[..., c], x, y) for c in range(3)], 1)
    if BANDMIX is not None: ncl = BANDMIX(ncl, x, y)
    dn = (ncl[inv] - A['nor']) * w[inv][:, None]
    for E in ES: k = (dz > 1e-6) & ((x < mid) == ((E['edge'][2] + E['edge'][3]) / 2 < mid)); print('lid lift: the eye\'s hollow comes forward by', round(float(dz[k].max()) * 1000, 2), 'mm at the most,', round(float(dz[k].mean()) * 1000, 2), 'on average, over', int(k.sum()), 'points')
    print('lid lift: the light\'s normals turned on', int((np.linalg.norm(dn, axis=1) > 0.02).sum()), 'points, by', round(float(np.degrees(2 * np.arcsin(np.clip(np.linalg.norm(dn, axis=1).max() / 2, 0, 1)))), 0), 'degrees at the most')
    return dn
LB = dict(BW=LA.PW, H=LA.TH, y0=LA.PH + 8 + LA.SR)       # where the lashes' cards' swatches lie in the paint sheet: its last LA.CB rows, a hair's from the left edge, the line's beside it
def lidSheets(ES):
    from PIL import Image as _I3
    outP, outD = os.environ.get('LIDSHEET'), os.environ.get('LIDDATA')
    if not outP or not outD: sys.exit('facerig: LIDSHEET=<the lids\' paint, to write> and LIDDATA=<their numbers, to write> are needed')
    TL = np.asarray(_I3.open(os.environ['LASHTEX']).convert('RGB'), np.float32) / 255 if os.environ.get('LASHTEX') else TEXIM.astype(np.float32)      # (the sheet as it ships)
    Dd = dict(pos=A['pos'], uv=A['uv'], ix=ix, front=fru[inv], rect=RECT, eyes=[dict(x0=E['x0'], x1=E['x1'], cy=E['cy'], s=E['s'], ex=E['edge'][0], ey=E['edge'][1], xa=E['edge'][2], xb=E['edge'][3], bx=E['B'][0], by=E['B'][1], band=E.get('band')) for E in ES])
    # (R148, R149: the closed lid is filled from the sheet WITHOUT a shade painted on the lid's own skin, where there is one, EDGETEX; lidatlas.py build says why. The lashes'
    #  own colour is the clean skin's too. With no such sheet both are the sheet as it ships, as they were)
    TLc = np.asarray(_I3.open(os.environ['EDGETEX']).convert('RGB'), np.float32) / 255 if os.environ.get('EDGETEX') else None
    S = LA.build(Dd, TL if TLc is None else TLc, None if TLc is None else TL); tone = S['TSC'][S['TSC'].sum(1) > 0].mean(0)
    # THE CARDS' PAINT: left, a hair (dark brown at its root, paler and fading out to its tip, soft at both sides); beside it, the line of their roots (soft at both edges).
    # Brown, never black: the skin's own dark, a third of the lid's tone
    dark = tone * np.array([0.30, 0.27, 0.26]); pale = tone * np.array([0.62, 0.56, 0.52]); hh, hw = 24, 56; a_ = np.linspace(0, 1, hh)[:, None]; b_ = np.linspace(0, 1, hw)[None]
    hair = np.dstack([np.broadcast_to((dark[None, None] * (1 - a_[..., None]) + pale[None, None] * a_[..., None]), (hh, hw, 3)), np.broadcast_to(0.92 * LASHA * (1 - a_) ** LASHFADE * smo(np.minimum(b_, 1 - b_) / 0.42), (hh, hw))])
    line = np.dstack([np.broadcast_to(dark[None, None], (hh, hw, 3)), np.broadcast_to(0.85 * LASHLA * smo(np.minimum(a_, 1 - a_) / 0.45) * np.ones((1, hw)), (hh, hw))])
    band = np.zeros((LA.CB, 128, 4)); band[:, :64] = np.pad(hair, ((4, 4), (4, 4), (0, 0)), mode='edge'); band[:, 64:] = np.pad(line, ((4, 4), (4, 4), (0, 0)), mode='edge'); band[:4, :, 3] = 0; band[28:, :, 3] = 0
    P8, D8 = LA.sheets(S, band); _I3.fromarray(P8, 'RGBA').save(outP); _I3.fromarray(D8, 'RGB').save(outD); print('the lids as paint:', outP, P8.shape[1], 'x', P8.shape[0], 'and', outD, D8.shape[1], 'x', D8.shape[0])
    if os.environ.get('LIDPREVIEW'): _I3.fromarray((np.clip(np.vstack([LA.composite(P8, D8, S['base'], b) for b in (0.0, 0.14, 0.4, 0.7, 1.0)]), 0, 1) * 255 + 0.5).astype(np.uint8)).save(os.environ['LIDPREVIEW']); print('   seen straight on, without light (open, 14 %, 40 %, 70 %, shut):', os.environ['LIDPREVIEW'])
def lashes(E):                                         # the open eye's: the soft line of their roots along the lid's edge, and each hair a blade of three triangles, up and out, longer to the outer corner
    S_ = E['shell']; xg, yr, zr, xa, xb = S_['xg'], S_['top'], S_['zr'], S_['xa'], S_['xb']; wE = xb - xa; V, UVl, T, RX, EL, ES_, EX_ = [], [], [], [], [], [], []; re_ = np.random.RandomState(31); BW, Hh, y0 = LB['BW'], LB['H'], LB['y0']
    hu = lambda a: (4 + a * 56 + 0.5) / BW; hv = lambda b: (y0 + 4 + b * 23 + 0.5) / Hh; lu = lambda a: (64 + 4 + a * 56 + 0.5) / BW
    # the line first (it is drawn under the hairs): half a millimetre deep with its soft edges, thinning to nothing at both corners
    xs = np.linspace(xa + LASHENDS * wE, xb - LASHENDS * wE, 34)
    for i, x in enumerate(xs):
        y, z = float(np.interp(x, xg, yr)), float(np.interp(x, xg, zr)); tk = 0.5 * 0.00052 * LASHLINE * float(np.clip((min(x - xa, xb - x) - (LASHENDS - 0.03) * wE) / (0.16 * wE), 0, 1)) ** 0.7
        V += [np.array([x, y - tk, z + 0.00008]), np.array([x, y + tk, z + 0.00020])]; UVl += [[lu(i / 33), hv(0)], [lu(i / 33), hv(1)]]; RX += [x] * 2; EL += [np.nan] * 2; ES_ += [0.0] * 2; EX_ += [0.0] * 2
    for i in range(len(xs) - 1): a, b, c_, d_ = 2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 3; T += [[a, c_, b], [b, c_, d_]]
    n = int(40 * min(1.0, 0.45 + 0.55 * LASHK) * LASHN); outer = E['s']; nrm = lambda d: np.asarray(d, float) / np.linalg.norm(d)
    for i in range(n):
        u = (i + 0.5 + rs.uniform(-0.35, 0.35)) / n; tp = 1.0
        if LASHSPAN is None: u = 0.08 + 0.86 * u; o_ = u if outer > 0 else 1 - u      # 0 at the nose's side, 1 at the ear's
        else: o_ = LASHSPAN[0] + (LASHSPAN[1] - LASHSPAN[0]) * u; u = o_ if outer > 0 else 1 - o_; tp = (1 - LASHTAPER) + LASHTAPER * float(smo(min(o_ - LASHSPAN[0], LASHSPAN[1] - o_) / 0.14))
        x = xa + wE * u
        root = np.array([x, float(np.interp(x, xg, yr)), float(np.interp(x, xg, zr)) + 0.00024])
        L = LASHK * (3.2 + 2.9 * o_ ** 0.8 - 1.0 * np.clip((o_ - 0.92) / 0.08, 0, 1)) * mm * rs.uniform(0.78, 1.08) * (0.6 + 0.4 * np.clip(o_ / 0.12, 0, 1)) * (0.55 + 0.45 * np.clip(min(u, 1 - u) / 0.14, 0, 1)) * tp; fan = outer * (o_ - 0.42) * 0.95 + rs.uniform(-0.12, 0.12)
        d0, d1 = nrm([fan * 0.8, 0.10, 1.0]), nrm([fan, 0.95, 0.55]); sx = np.array([0.00021 * LASHW * (0.55 + 0.45 * tp), 0, 0])      # (a hair is 0.4 mm of paint across, soft at both sides: about 0.2 mm seen)
        mid = d0 * L * 0.42; tip = mid + d1 * L * 0.60          # (from its root)
        if EYESHAPE:                                   # (3b, R162: real lashes stand 7 to 9 mm out of the lid. From in front each hair is where it was, its root, its middle and its tip; what it gains is all toward the lens: out of the lid's edge, a little under its line, and turning up)
            f_ = L / (LASHK * 5.6 * mm); zt = LASHF * mm * float(np.clip(f_, 0.25, 1.15)); q_ = [np.zeros(3), np.array([tip[0] * 0.30, tip[1] * 0.10, zt * 0.42]), np.array([tip[0] * 0.66, tip[1] * 0.42, zt * 0.80]), np.array([tip[0], tip[1], zt])]; hw_ = [1.0, 0.86, 0.60, 0.10]; vv_ = [0.0, 0.34, 0.70, 1.0]; e_ = np.arctan2(tip[1], zt)
            for side_ in ((0, 1) if i % LASHSIDE == 0 else (0,)):
                k = len(V)
                for j_, (c_, h_, v_) in enumerate(zip(q_, hw_, vv_)):
                    t_ = q_[min(j_ + 1, 3)] - q_[max(j_ - 1, 0)]; w_ = sx * h_ if side_ == 0 else np.array([0, t_[2], -t_[1]]) / max(np.hypot(t_[1], t_[2]), 1e-9) * sx[0] * h_ * 0.8; V += [root + c_ - w_, root + c_ + w_]; EL += [e_] * 2; UVl += [[hu(0.5 - 0.5 * h_), hv(v_)], [hu(0.5 + 0.5 * h_), hv(v_)]]; RX += [x] * 2
                for j_ in range(3): a_, b_, c_, d_ = k + 2 * j_, k + 2 * j_ + 1, k + 2 * j_ + 2, k + 2 * j_ + 3; T += [[a_, b_, c_], [b_, d_, c_]]
            ES_ += [re_.uniform(-8.0, 8.0)] * (len(V) - len(ES_)); EX_ += [re_.uniform(-0.8, 0.8) * mm] * (len(V) - len(EX_)); continue
        k = len(V); V += [root - sx, root + sx, root + mid - sx * 0.7, root + mid + sx * 0.7, root + tip]; EL += [np.arctan2(tip[1], tip[2])] * 5; ES_ += [re_.uniform(-8.0, 8.0)] * 5; EX_ += [re_.uniform(-0.8, 0.8) * mm] * 5
        UVl += [[hu(0), hv(0)], [hu(1), hv(0)], [hu(0.15), hv(0.42)], [hu(0.85), hv(0.42)], [hu(0.5), hv(1)]]; T += [[k, k + 1, k + 2], [k + 1, k + 3, k + 2], [k + 2, k + 3, k + 4]]; RX += [x] * 5
    RX = np.array(RX); at = lambda a: np.stack([np.interp(RX, xg, a[:, c]) for c in range(a.shape[1])], 1); M = np.zeros((len(V), len(MORPHS), 3))
    for nm in ('lidUp', 'browUp', 'worry', 'smile'): M[:, mi[nm]] = at(S_['om'][:, mi[nm]])
    # ONE SET OF LASHES, FROM OPEN TO SHUT (23 Dec 2026, Chad, R165 of docs/V33.0-E5C5-PLAN.md: "Why as he blinks the lashes go missing?"). These were the OPEN lid's alone: let go as the
    # lid came down, while the shader drew a second set, flat lines of paint, on the closing lid. Now every hair and the line of their roots ride the lid's real edge: the edge comes
    # straight down the eye from its painted line to where the lids meet (lidatlas.py: a place v of the way down is under the lid at a blink of v), lying on the lid's own surface there, and each
    # hair turns about its root as it goes: up and forward open, straight forward half way, forward and a little down shut (25 degrees, each hair its own by up to 8 either way,
    # its tip a little aside: all alike they were a comb), its length and its curve its own all the way. Two shapes
    # carry it, for a turn is no straight line: `blink`, from open to shut; and in the slot of `press` (a lip's shape, nothing of a lid's) what is to be added half way, which the
    # game's shader lays by 4 b (1 - b) (c_cast.js lashHook): three moments exact, and all between them within a tenth of a millimetre
    RX_, EL_, ES_ = np.array(RX), np.array(EL), np.radians(25.0 + np.array(ES_)); V0 = np.array(V); ro = np.stack([RX_, np.interp(RX_, xg, yr), np.interp(RX_, xg, zr)], 1); of = V0 - ro; ys_ = np.minimum(np.interp(np.clip(RX_, xa, xb), *E['B']), np.interp(np.clip(RX_, xa, xb), *E['edge'][:2]) - 0.0006) - 0.00010
    mh_ = smo((ro[:, 1] - ys_ - 0.0030) / 0.0032); kz = 0.0; EX_ = np.array(EX_) * np.clip(of[:, 2] / max(float(of[:, 2].max()), 1e-6), 0, 1) ** 1.5      # (half way the lid's edge is round, and the roots stand on the middle of it: 0.55 of the way from the eye to the lid; at the corners the lid lies on the eye until late, and so do they)
    def lashAt(b):
        r_ = ro.copy(); r_[:, 1] = ro[:, 1] + (ys_ - ro[:, 1]) * b; r_[:, 2] = (lambda s_, o_: o_ + (s_ - o_) * (1 - (0.45 + 0.50 * (1 - mh_)) * 4 * b * (1 - b)) + 0.00020)(HSHUT(r_[:, 0], r_[:, 1]), HOPEN(r_[:, 0], r_[:, 1])) if b > 0 else ro[:, 2]; a_ = np.where(np.isnan(EL_), 0.0, (np.nan_to_num(EL_) + ES_) * b); o_ = of.copy(); o_[:, 1] = of[:, 1] * np.cos(a_) - of[:, 2] * np.sin(a_); o_[:, 2] = (of[:, 1] * np.sin(a_) + of[:, 2] * np.cos(a_)) * (1 - kz * 4 * b * (1 - b)); o_[:, 0] = of[:, 0] + EX_ * b; return r_ + o_
    # (THE BRIDGE OF THE NOSE: his is low, and his left eye stands 1.6 mm further out than his right: half way down, level with the bridge's deepest place, the far eye's tips showed past it from
    #  the side, brown wisps on the air 3 mm long. How far a hair stands toward the lens is no part of the picture from in front. So an eye whose hairs would stand more than 2 mm past the
    #  bridge half way (his right's own; approved as it stands, R165) has them all a little shorter that way; and half way each hair is drawn in by a seventh at the most)
    mid_ = float(np.mean([(e_['x0'] + e_['x1']) / 2 for e_ in EYES])); xn_ = np.linspace(mid_ - 0.006, mid_ + 0.006, 13); hair_ = ~np.isnan(EL_); nose = lambda y: np.max([HSHUT(np.full(len(y), q_), y) for q_ in xn_], 0); past = lambda p_: float((p_[:, 2] - nose(p_[:, 1]))[hair_].max()); fz, kz = 1.0, 0.0
    while past(lashAt(0.5)) > 0.00200 and fz > 0.6: of[:, 2] *= 0.98; fz *= 0.98
    while past(lashAt(0.5)) > 0.00030 and kz < 0.14: kz += 0.01
    V = list(ro + of); V0 = np.array(V); print('the lashes: they stand', round(float(of[:, 2].max()) * 1000, 1), 'mm toward the lens at the most (', round(fz, 2), 'of the maker\'s ); past the bridge of the nose open', round(past(lashAt(0.0)) * 1000, 2), ', half way', round(past(lashAt(0.5)) * 1000, 2), ', shut', round(past(lashAt(1.0)) * 1000, 2), 'mm; drawn in half way by', round(kz, 2))
    P1, PH_ = lashAt(1.0), lashAt(0.5); M[:, mi['blink']] = P1 - V0; M[:, mi['press']] = PH_ - (V0 + P1) / 2
    nn = at(S_['nsk']); nn /= np.maximum(np.linalg.norm(nn, axis=1, keepdims=True), 1e-9); jc = np.clip(np.round((RX - xg[0]) / (xg[-1] - xg[0]) * NU_).astype(int), 0, NU_)
    return dict(pos=np.array(V), uv=np.array(UVl), tri=np.array(T), nor=nn, m=M, jo=S_['jo'][jc], we=S_['we'][jc])
RECT = np.array([min(E['x0'] for E in EYES) - 0.014, max(E['x1'] for E in EYES) + 0.014, float(np.mean([E['cy'] for E in EYES])) - 0.014, float(np.mean([E['cy'] for E in EYES])) + 0.020])      # the flat rectangle of the face the lids' sheets cover (x0, x1, y0, y1)
def bandFlat(s):
    # THE HOLLOWS OF THE EYES LIT AS A SOFTER SURFACE (22 Dec 2026, R132, of Master Zavier: "He looks like his entire eye area is punched by someone"). Measured in the game, in
    # the corridor's light: the skin under his brow faces 40 degrees down, so the light from above and beside the lens gives it 0.58 of what his cheek gets, on paint already
    # half as light (tools/face/delight.py), and the picture's dark grade does the rest: a band at a fifth of his cheek from temple to temple. A deep-set eye under a top light
    # is that dark in life too; a film crew fills it. Here the fill is in the skin's own NORMALS, which are what the light reads: over the band of the eyes each normal is turned
    # by the share `s` toward the normal of the same face smoothed over `sig` metres (its brow's ridge and its hollows shallower to the light, the skin itself not moved),
    # running out over 6 mm all round so no edge is lit. In the file, so every light, every device and every chapter's shader reads it alike, and nothing is worked out as the
    # game runs. How far to smooth is read, not guessed: the tool prints how far down the normals point before and after (his: 25 to 47 degrees down from his eyes to his brow,
    # hers 10 to 35). Two tries taught it: turned straight to the front, the skin over his eyes got darker (a flat front takes less of a light from above than his own brow
    # does); and smoothed over 5 mm nothing changed at all (his brow's overhang is one slope 15 mm long, not a hollow: over 5 mm it is still that slope).
    sig = float(os.environ.get('BANDSIG', '0.014')); K = 2500.0; m_ = max(0.026, 2.6 * sig); X0, X1, Y0, Y1 = RECT[0] - m_, RECT[1] + m_, RECT[2] - m_, RECT[3] + m_; W, H = int(round((X1 - X0) * K)), int(round((Y1 - Y0) * K))
    _, H0 = LA.flat(dict(pos=A['pos'], uv=A['uv'], ix=ix, front=fru[inv], rect=np.array([X0, X1, Y0, Y1])), None, W, H); bad = H0 < -8
    if bad.any(): from scipy.ndimage import distance_transform_edt as _edt; H0 = H0[tuple(_edt(bad, return_distances=False, return_indices=True))]
    Hs = gaussian_filter(H0.astype(float), sig * K); gy, gx = np.gradient(Hs, 1 / K); nf = np.dstack([-gx, gy, np.ones((H, W))]); nf /= np.linalg.norm(nf, axis=2, keepdims=True)      # (rows run DOWN the face)
    xs = X0 + (np.arange(W) + 0.5) / K; ys = Y1 - (np.arange(H) + 0.5) / K; wz = gaussian_filter((((xs > RECT[0] - 0.004) & (xs < RECT[1] + 0.004))[None] & ((ys > RECT[2] - (0.008 if LOW else 0.002)) & (ys < RECT[3] + 0.004))[:, None]).astype(float), 0.006 * K)
    if LOW: cy0 = float(np.mean([E['cy'] for E in EYES])); mx0 = float(np.mean([(E['x0'] + E['x1']) / 2 for E in EYES])); wz = gaussian_filter(wz * smo((cy0 - 0.0050 - ys) / 0.0050)[:, None] * smo((np.abs(xs - mx0) - 0.0095) / 0.0085)[None], 0.0012 * K)          # (BANDLOW: under the eyes alone, from the lower lids down: a hollow beside the nose that a side light drew as a dark panel under her eye, R165; over them not a point turned, nor on the nose: its bridge took a line of light across it)
    at = lambda F_, x, y: map_coordinates(F_, np.stack([(Y1 - y) * K - 0.5, (x - X0) * K - 0.5]), order=1, mode='nearest')
    x, y = A['pos'][:, 0], A['pos'][:, 1]; inr = fru[inv] & (x > X0) & (x < X1) & (y > Y0) & (y < Y1); w = np.where(inr, at(wz, x, y), 0.0) * s
    n = A['nor'] * (1 - w[:, None]) + np.stack([at(nf[..., c], x, y) for c in range(3)], 1) * w[:, None]; n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
    print('the eyes\' band lit softer: the normals of', int((w > 0.02).sum()), 'points turned toward the face\'s smoothed over', round(sig * 1000, 1), 'mm, by', round(float(np.degrees(np.arccos(np.clip((n * A['nor']).sum(1), -1, 1))).max()), 0), 'degrees at the most (share', s, ')')
    mx_ = float(np.mean([(E['x0'] + E['x1']) / 2 for E in EYES])); ex_ = float(np.mean([abs((E['x0'] + E['x1']) / 2 - mx_) for E in EYES])); cy_ = float(np.mean([E['cy'] for E in EYES])); hs = np.arange(2, 16, 2)
    for nm, xo in (('through the eyes', ex_), ('halfway to the middle', ex_ / 2), ('down the middle', 0.0)):
        col = inr & (np.abs(np.abs(x - mx_) - xo) < 0.003); el = lambda q, h: (lambda v: float(np.degrees(np.arcsin(np.clip(v[1] / max(np.linalg.norm(v), 1e-9), -1, 1)))))(q[col & (np.abs(y - cy_ - h / 1000.0) < 0.0012)].mean(0)) if (col & (np.abs(y - cy_ - h / 1000.0) < 0.0012)).any() else float('nan')
        print('   %-22s 2 to 14 mm over the eyes, degrees up (+) or down (-): before' % nm, ' '.join('%4.0f' % el(A['nor'], h) for h in hs), '| after', ' '.join('%4.0f' % el(n, h) for h in hs))
    A['nor'] = n
    # (and the CLOSED lid is lit by the same softened face: its own normals, the closed surface's, are turned by the same share at the same places (lidLift). Left as the
    #  shape's own, a closed lid kept his brow's steep slope while the skin round it had lost it, and stood out as a dark patch: seen in the game, 22 Dec 2026)
    def mix(nrm, xx, yy):
        ok = (xx > X0) & (xx < X1) & (yy > Y0) & (yy < Y1); w_ = np.where(ok, at(wz, xx, yy), 0.0) * s; r = nrm * (1 - w_[:, None]) + np.stack([at(nf[..., c], xx, yy) for c in range(3)], 1) * w_[:, None]; return r / np.maximum(np.linalg.norm(r, axis=1, keepdims=True), 1e-9)
    return mix
BANDMIX = None; LOW = bool(int(os.environ.get('BANDLOW', '0') or 0))
FLAT = float(os.environ.get('BANDFLAT', '0'))
if FLAT > 0: BANDMIX = bandFlat(FLAT); BANDMIX = None if LOW else BANDMIX
for E in EYES: E['edge'] = eyeEdge(E); E['R'] = E['edge'][:2]; E['shell'] = lashRoot(E) or skinLid(E)
LIDS = [E for E in EYES if E['shell'].get('rest') is not None]
if os.environ.get('LIDDUMP'):                         # (what a study of the lids' paint needs, without running the rig again: the face's own triangles, their places in the sheet, each eye's lines)
    np.savez_compressed(os.environ['LIDDUMP'], pos=A['pos'], uv=A['uv'], nor=A['nor'], ix=ix, front=fru[inv], sc=SC, lm=LM, rect=RECT,
        eyes=np.array([dict(x0=E['x0'], x1=E['x1'], cy=E['cy'], w=E['w'], s=E['s'], U=np.array(E['U']), L=np.array(E['L']), C=np.array(E['C']), ex=E['edge'][0], ey=E['edge'][1], xa=E['edge'][2], xb=E['edge'][3], bx=E['B'][0], by=E['B'][1], iris=LM[E['iris']], irisR=float(np.mean([np.hypot(*(LM[k, :2] - LM[E['iris'], :2])) for k in E['irisR']]))) for E in EYES], dtype=object))
    print('lid study dump:', os.environ['LIDDUMP'])
MNB = lidLift(LIDS) if LIDS else None
if LIDS: lidSheets(LIDS)
for E in LIDS: E['lash'] = lashes(E)
MV, MC, MW, MT = np.vstack(MV), np.vstack(MC), np.concatenate(MW), np.vstack(MT)
def turnP(Pp, w):
    a = TH * w; c, s_ = np.cos(a), np.sin(a); y, z = Pp[:, 1] - TMJ[1], Pp[:, 2] - TMJ[2]; return np.stack([np.zeros(len(Pp)), c * y - s_ * z - y, s_ * y + c * z - z], 1)
if os.environ.get('MOUTHTUCK') and MOUTH2:
    # (R166, a face the recipe had never seen: where a lip's skin runs back above its own edge, a thin upper lip, the lining sewn to that edge came out through it, a purple fleck three millimetres long on her shut
    #  mouth. At rest, straight on, no place of the inside may stand before the skin: what does goes back, all but the edge that is sewn to the lips)
    import facedraw as FD_; nl_ = len(ring); sewn = np.zeros(len(MV), bool); sewn[:nl_] = True; sewn[nl_ * 11:nl_ * 12] = True; cq = A['pos'][ix]; k_ = (np.abs(cq[:, :, 0] - XM).min(1) < HW * 1.3) & (np.abs(cq[:, :, 1] - LM[13, 1]).min(1) < 0.018) & (cq[:, :, 2].max(1) > ZLIP - 0.030); ts_ = np.ascontiguousarray(ix[k_].astype(np.int32)); tm_ = np.ascontiguousarray(np.array([t for t in MT if max(t) < nMouth], np.int32)); Kp = 12.0; Wp, Hp = int(HW * 2.7 * 1000 * Kp), int(44 * Kp); used = np.zeros(len(MV))
    def pic(V, t): Z = np.full(Wp * Hp, -1e9, np.float32); T = np.full(Wp * Hp, -1, np.int32); a_, b_ = np.zeros(Wp * Hp, np.float32), np.zeros(Wp * Hp, np.float32); FD_.L_.ras(Wp, Hp, len(t), t, ((V[:, 0] - XM) * 1000 * Kp + Wp / 2).astype(np.float32), (Hp / 2 - (V[:, 1] - LM[13, 1]) * 1000 * Kp).astype(np.float32), np.ascontiguousarray((V[:, 2] * 1000).astype(np.float32)), Z, T, a_, b_, 0); return Z, T, a_, b_
    Zs_ = pic(A['pos'], ts_)[0]
    for it_ in range(14):
        Zm_, Tm_, a_, b_ = pic(MV, tm_); bad_ = (Tm_ >= 0) & (Zs_ > -1e8) & (Zm_ > Zs_ - 0.05); n_ = int(bad_.sum())
        if it_ == 0: first_ = n_
        if not n_: break
        t_ = tm_[Tm_[bad_]]; w_ = np.stack([a_[bad_], b_[bad_], 1 - a_[bad_] - b_[bad_]], 1); free_ = ~sewn[t_]; g_ = np.maximum((w_ * free_).sum(1), 0.12); need_ = (Zm_ - Zs_)[bad_] + 0.20; go_ = np.zeros(len(MV))
        for c_ in range(3): np.maximum.at(go_, t_[:, c_], np.where(free_[:, c_], need_ / g_, 0))
        go_ = np.minimum(go_, 0.9); go_ = np.minimum(go_, 2.5 - used); used += go_; MV[:, 2] -= go_ / 1000
    print('the inside of the mouth tucked behind the lips at rest: it showed on', round(first_ / Kp ** 2, 2), 'sq mm, now', round(n_ / Kp ** 2, 2), '; set back at most', round(float(used.max()), 1), 'mm')
MM = np.zeros((len(MV), len(MORPHS), 3)); MM[:, mi['jaw']] = turnP(MV, MW)
# (what is sewn to the lips goes with the lips in every shape; what stands behind them by how near them it is)
tr = cKDTree(np.vstack([pu, pl])); allr = np.concatenate([ring, ringL]); d, i = tr.query(MV); f = np.exp(-(d / 0.0035) ** 2)
nl = len(ring)
for nm in ('wide', 'round', 'press', 'smile'): MM[:, mi[nm]] = MD[allr[i], mi[nm]] * f[:, None]
if MOUTH2:
    # (the inside of a lip goes with ITS OWN lip, row by row and the same column: each point had taken the shape of whichever lip point lay nearest, a different one from column to column, and
    #  drawn together the lips showed a torn edge of gum over the teeth. The teeth and the tongue are bone and muscle of their own: no lip moves them)
    LSH = [1.0, 0.96, 0.60, 0.15, 0.0, 0.0]; k5 = np.array([1, 2, 3, 2, 1]) / 9.0
    for nm in ('wide', 'round', 'press', 'smile'):
        MM[:nMouth, mi[nm]] = 0
        for r0, src_, sh_ in ((0, ring, LSH), (nl * 6, ringL, LSH[::-1])):
            q_ = MD[src_, mi[nm]]; q2 = np.stack([np.convolve(np.pad(q_[:, c_], 2, mode='edge'), k5, 'valid') for c_ in range(3)], 1)
            for r_, w_ in enumerate(sh_): MM[r0 + r_ * nl:r0 + (r_ + 1) * nl, mi[nm]] = q2 * w_
        for e_, j_ in enumerate((0, nl - 1)):          # the cheeks at the corners: the ends of the same rows, and their middle
            a_ = nl * 15 + e_ * 13; up_, lo_ = MD[ring[j_], mi[nm]], MD[ringL[j_], mi[nm]]; MM[a_:a_ + 13, mi[nm]] = np.vstack([np.outer(LSH, up_), np.outer(LSH[::-1], lo_), (up_ + lo_)[None] * 0.15])
for r0, src_ in ((0, ring), (nl * 6 + nl * 5, ringL)): MM[r0:r0 + nl] = MD[src_]              # the very edge: the lips' own, exactly
MM[nMouth:] = 0
# ------------------------------------------------------------------ 8 · out: the pieces that move, the rest, the mouth
F = MD[inv]
# (a strand left between the parted lips, a sliver the cut went round: any triangle in the mouth whose corners the jaw takes more than 2.5 mm apart is a bridge, and goes)
jd = F[:, mi['jaw']][ix]; far = np.max([np.linalg.norm(jd[:, a] - jd[:, b], axis=1) for a, b in ((0, 1), (1, 2), (2, 0))], axis=0); cp = A['pos'][ix].mean(1)
# (and it lies ACROSS the lips' line: a plain triangle of the cheek under the corner, large on a lighter body, is no bridge; taken away it was a black speck by the night clerk's mouth)
ty_ = A['pos'][ix][:, :, 1] - lipY(np.clip(A['pos'][ix][:, :, 0], XL, XR)); across = (ty_.min(1) < 0.0006) & (ty_.max(1) > -0.0006)
br_ = across & (far > 0.0025) & (np.abs(cp[:, 0] - XM) < HW * 1.05) & (np.abs(cp[:, 1] - lipY(np.clip(cp[:, 0], XL, XR))) < 0.007) & (cp[:, 2] > ZLIP - 0.02); print('bridges between the lips taken away:', int(br_.sum()))
if os.environ.get('MOUTHTUCK') and br_.any():
    # (R166: taken away they left a hole in a shut mouth, three square millimetres of its lining on her lips. Each stays, on the lip most of it lies on: its odd corner is given a point of its own that goes with the other two)
    jn_ = np.linalg.norm(jd, axis=2); T_ = np.where(br_)[0]; new_ = []; fn_ = []
    for t_ in T_:
        lo_ = jn_[t_] > (jn_[t_].max() + jn_[t_].min()) / 2; odd = np.where(lo_ != (lo_.sum() >= 2))[0]; same = [c_ for c_ in range(3) if c_ not in odd]
        for c_ in odd: new_.append((t_, c_, ix[t_, c_])); fn_.append(F[ix[t_, same]].mean(0))
    n0_ = len(F); src_ = np.array([q_[2] for q_ in new_]); F = np.concatenate([F, np.array(fn_)])
    for i_, (t_, c_, _) in enumerate(new_): ix[t_, c_] = n0_ + i_
    for k_ in ('pos', 'nor', 'uv', 'jo', 'we'): A[k_] = np.concatenate([A[k_], A[k_][src_]])
    inv = np.concatenate([inv, inv[src_]]); N = len(F); MNB = np.concatenate([MNB, MNB[src_]]) if LIDS else MNB
    print('   kept, each on its own lip:', len(T_), 'triangles,', len(new_), 'points')
else: ix = ix[~br_]
mv = (np.abs(F).max(2) > 2e-6).any(1); tm = mv[ix].any(1)
if LIDS: cq_ = A['pos'][ix].mean(1); tm |= fru[inv[ix]].all(1) & (cq_[:, 0] > RECT[0]) & (cq_[:, 0] < RECT[1]) & (cq_[:, 1] > RECT[2]) & (cq_[:, 1] < RECT[3])      # (all the skin the lids' sheets cover is the face's own piece: its shader is the one that reads them)
def piece(sel):
    f = ix[sel]; v = np.unique(f); r = np.full(N, -1, np.int64); r[v] = np.arange(len(v)); return v, r[f]
vf, tf = piece(tm); vb, tb = piece(~tm); un_ = lambda p: p / SC - np.array([0, 1, 0])
print('face', len(vf), 'verts', len(tf), 'tris; the rest', len(vb), 'verts', len(tb), 'tris; mouth and lashes', len(MV), 'verts', len(MT), 'tris')
for k, m in enumerate(MORPHS): print('  ', m, 'moves', int((np.abs(F[:, k]).max(1) > 2e-6).sum()), 'points, at most', round(float(np.linalg.norm(F[:, k], axis=1).max()) * 1000, 2), 'mm')
LP = {}                                                 # the open eye's lashes: a piece of their own (`l`), their paint the lids' paint sheet; and where each point of the face lies in the lids' sheets (f_uv1)
if LIDS:
    pp, nn_, uu_, tt, mm_, jj, ww = [], [], [], [], [], [], []; n0 = 0
    for E in LIDS:
        q = E['lash']; pp.append(q['pos']); nn_.append(q['nor']); uu_.append(q['uv']); tt.append(q['tri'] + n0); mm_.append(q['m']); jj.append(q['jo']); ww.append(q['we']); n0 += len(q['pos'])
    LP = dict(l_pos=un_(np.vstack(pp)), l_nor=np.vstack(nn_), l_uv=np.vstack(uu_), l_ix=np.vstack(tt), l_m=np.vstack(mm_) / SC, l_jo=np.vstack(jj), l_we=np.vstack(ww), lid_layout=np.array(LA.LAYOUT),      # (the paint sheet's rows)
        f_mn=MNB[vf],
        f_uv1=np.clip(np.stack([(A['pos'][vf][:, 0] - RECT[0]) / (RECT[1] - RECT[0]), (RECT[3] - A['pos'][vf][:, 1]) / (RECT[3] - RECT[2])], 1), 0, 1))      # (held to 0..1 for the file; the game takes the line through the points inside)
    print('the lashes:', len(LP['l_pos']), 'verts', len(LP['l_ix']), 'tris')
np.savez_compressed(out, morphs=np.array(MORPHS), names=D['names'], ibm=D['ibm'], sc=SC, **LP,
    f_pos=un_(A['pos'][vf]), f_nor=A['nor'][vf], f_uv=A['uv'][vf], f_jo=A['jo'][vf], f_we=A['we'][vf], f_ix=tf, f_m=F[vf] / SC,
    b_pos=un_(A['pos'][vb]), b_nor=A['nor'][vb], b_uv=A['uv'][vb], b_jo=A['jo'][vb], b_we=A['we'][vb], b_ix=tb,
    m_pos=un_(MV), m_col=MC, m_ix=MT, m_m=MM / SC, head=H)
