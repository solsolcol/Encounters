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
_w *= fru; U0_ = U.copy()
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
kn_ *= fru; NN = A['nor'] * (1 - kn_[inv])[:, None] + vn[inv] * kn_[inv][:, None]; A['nor'] = NN / np.maximum(np.linalg.norm(NN, axis=1, keepdims=True), 1e-9)
# ------------------------------------------------------------------ 7 · THE MOUTH BEHIND THE LIPS (one small mesh, its colours in its vertices)
o = np.argsort(U[inv[up_ids], 0]); ring = inv[up_ids][o]; _, k = np.unique(np.round(U[ring, 0] / 0.0006).astype(int), return_index=True); ring = ring[k]
ringL = inv[lo_ids][np.argsort(U[inv[lo_ids], 0])]; tl = cKDTree(U[ringL]); ringL = ringL[tl.query(U[ring])[1]]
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
add(strip([(pu, LIPIN, wu), (off(pu, 0.0006, -0.0028), LIPIN, wu), (off(pu, 0.0042, -0.0062), GUM, wu * 0.5), (off(pu, 0.0105, -0.0085), GUM, 0), (off(pu, 0.0125, -0.0200), DARK, 0), (off(pu, 0.0050, -0.0400), DARK, 0.2)]))
add(strip([(off(pl, -0.0050, -0.0400), DARK, 0.4), (off(pl, -0.0130, -0.0200), DARK, 0.9), (off(pl, -0.0105, -0.0090), GUM, 1), (off(pl, -0.0046, -0.0066), GUM, np.maximum(wl, 0.8 * edge)), (off(pl, -0.0006, -0.0028), LIPIN, wl), (pl, LIPIN, wl)]))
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
add(teeth(True)); add(teeth(False))
def tongue():
    a = np.linspace(-1, 1, 15); rows = []
    for v, (dy, dz, w_, k) in enumerate([(-0.0068, -0.0100, 0.0095, 0.8), (-0.0050, -0.0125, 0.0125, 1.0), (-0.0036, -0.0190, 0.0150, 0.85), (-0.0040, -0.0280, 0.0155, 0.45), (-0.0060, -0.0380, 0.0150, 0.12)]):
        X = a * w_; rows.append((np.stack([XM + X, np.full(15, float(lipY(XM)) + dy) - 0.0032 * a ** 2 - 0.0008 * np.exp(-(a / 0.12) ** 2), np.full(15, ZLIP + dz) - 0.003 * a ** 2], 1), np.array([0.42, 0.16, 0.15]) * k, 0.92))
    return strip(rows)
add(tongue())
import os
LASHK = float(os.environ.get('LASH', '1')); nMouth = sum(len(v) for v in MV); LASH = []                # (LASH=0.5: a man's, short)
rs = np.random.RandomState(7)
# THE LASHES SIT ON THE PAINTED EDGE OF THE EYE, AND ARE SOFT (22 Dec 2026, Chad, R123 of docs/V33.0-E5C5-PLAN.md: "his eyelashes is not mounted at the right spot, its too high and
# too low, and you need to soften the look of the lashes"). They were rooted on the line the face tool finds for the upper lid (E['U']). On a generated face that line is not where the
# eye is PAINTED: lidpaint.py cleans the lid's skin down to 1.1 mm under it, so a strip of bare skin showed between the lashes and the eye over its middle ("too high"), and the line
# runs on past the painted eye's outer corner and down ("too low"). And they were drawn hard: a black band half a millimetre deep with black spikes on it, a comb.
#   eyeEdge(E): where the eye's own paint begins under the lid, by the paint itself: every triangle of the eye's window sampled on a grid, each sample skin or not (the rule above),
#     and for each 0.3 mm across the eye the highest of them with eye under it. Smoothed, never above the tool's line, and only from the painted eye's one corner to the other.
#   soft: the root line a third of a millimetre deep, dark brown, thinning to nothing at both corners; the lashes thinner, fewer and shorter, each going paler to its tip.
def eyeEdge(E):
    xs = np.linspace(E['x0'], E['x1'], 41); Uy = np.interp(xs, *E['U']); Ly = np.interp(xs, *E['L'])
    if TEXIM is None: E['B'] = (xs, Ly); E['cloud'] = None; return xs, Uy, xs[0], xs[-1]
    TL = TEXIM
    if os.environ.get('LASHTEX'):                        # (the sheet as it ships, its lids cleaned by lidpaint.py: the edge is read on the paint the game draws)
        from PIL import Image as _I2; TL = np.asarray(_I2.open(os.environ['LASHTEX']).convert('RGB'), float) / 255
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
    okb = ~np.isnan(Bt); B = np.interp(xs, xs[okb], Bt[okb]) if okb.sum() >= 12 else Ly - 0.0003; B = np.convolve(np.pad(B, 3, mode='edge'), np.ones(7) / 7, mode='valid'); B = np.minimum(B, R - 0.0008); E['B'] = (xs, B)
    print('   its lower edge by the paint: under the tool\'s lower line by', round(float((Ly - B)[ok].mean()) * 1000, 2), 'mm; the painted eye is', round(float((R - B)[ok].max()) * 1000, 1), 'mm high')
    return xs, R, xa, xb
# THE LIDS CLOSE AS A PIECE OF THEIR OWN, BLENDED INTO THE FACE (22 Dec 2026, Chad, R128 of docs/V33.0-E5C5-PLAN.md: "The closed eyes are so crumpled looking its so bad. And the
# eyelashes are still bad.."; R130: "Why cant u blend the eyelids seamlessly into the face without that black outline"; R131 and R133, his arrows and rings on my own pictures of
# the first cuts: the dark edge round the closed lid, its two ends, the painted fold left standing in an arc over it). A blink was the skin over the eye pulled down over it: 4 mm
# of paint drawn out to 13, a generated sheet's hundreds of small charts torn along their seams, lit by the normals of the fold it came from: crumpled. Now the skin stays where
# it is and a lid of its own comes down:
#   lidShell(E): a grid of NU_ by NV_. OPEN, all its rows lie on the eye's painted upper edge (eyeEdge), no area: nothing is drawn. SHUT (the blink shape) they spread DOWN to the
#     eye's painted lower edge, a lid's thickness over the eye's own surface made smooth, and UP over the painted fold above the eye (`UP`), lying on the skin there; and a little
#     past both corners. Its normals are the SKIN'S OWN at each place it covers, made even over a millimetre and a half: it is lit as the skin under it, and the light runs
#     evenly from the lid into the hollow over it (with normals of its own it stood lit like the cheek in a socket the game's light leaves in shade: a pale cap with a dark edge).
#     In every other shape it goes with the skin at its edge.
#   lidSwatches: its paint, on a small sheet of its own WITH AN ALPHA (LIDSHEET; a generated body's sheet is packed full): over the fold, the skin's own paint under it made
#     smooth (the fold's dark line is not skin by the paint's rule, and is left out); over the eye, from the paint at the lid's edge through a lid's own light tone to the skin
#     under the eye, a little darker at the lashes. It FADES OUT over its upper two millimetres and toward both ends: there is no place where the lid starts.
#   lashes(E): on the same piece and sheet: a soft line along the lid's lower edge and soft tapering hairs, brown, lit as the skin is (as vertex colours on the mouth's piece
#     they took no light and were hard black). Rooted on the shell's lower row: on the painted edge with the eye open, along the closed line with it shut, hanging down.
from scipy.ndimage import gaussian_filter, gaussian_filter1d, maximum_filter, map_coordinates
from scipy.interpolate import LinearNDInterpolator, NearestNDInterpolator
NU_, NV_ = 28, 18
def lidShell(E):
    if E.get('cloud') is None: return None
    ex, ey, xa, xb = E['edge']; bx, by = E['B']; Q = E['Q']; li = LinearNDInterpolator(Q[:, :2], Q[:, 2]); ne = NearestNDInterpolator(Q[:, :2], Q[:, 2])
    def surf(x, y):                                    # the skin's own height at a place
        x, y = np.broadcast_arrays(np.asarray(x, float), np.asarray(y, float)); z = li(x, y); bad = np.isnan(z)
        return np.where(bad, ne(x, y), z) if bad.any() else z
    ext, TE, T0, BG, RIM = 0.0022, 0.00010, 0.00050, 0.00020, 0.00006            # past each corner; the open lid's line over the skin; a lid's thickness over the ball, a little more over its middle; its rim over the skin
    xg = np.linspace(xa - ext, xb + ext, NU_ + 1); xc = np.clip(xg, xa, xb); top = np.interp(xc, ex, ey) + 0.00005; bot = np.minimum(np.interp(xc, bx, by) - 0.00030, top - 0.0008)
    mid = (top + bot) / 2; f = np.clip(np.maximum(xa - xg, xg - xb) / ext, 0, 1); r = np.sqrt(np.clip(1 - f * f, 0, 1)); top = mid + (top - mid) * r; bot = mid + (bot - mid) * r      # (rounded shut past each corner)
    # how far UP it reaches, shut: two and a half millimetres past the fold the face tool finds over the eye, 3.5 to 7.5 mm in all, falling to nothing at both ends
    uq = np.linspace(0, 1, NU_ + 1); UP = np.clip(np.interp(xc, *E['C']) - top + 0.0025, 0.0035, 0.0075) * np.sin(np.pi * uq) ** 0.6 * float(os.environ.get('LIDUP', '1'))
    tsh = top + UP; v = np.linspace(0, 1, NV_ + 1); X = np.broadcast_to(xg, (NV_ + 1, NU_ + 1)).copy(); Y = tsh[None] + v[:, None] * (bot - tsh)[None]
    low = np.clip((tsh[None] - Y - UP[None]) / np.maximum(top - bot, 1e-6)[None], 0, 1)      # 0 over the fold and at the lid's own edge, 1 at the eye's lower edge
    # (the skin under each point of it: the HIGHEST of the skin round that point, read four times as fine as the lid's own grid. Read at the grid's points alone, the lower lid's
    #  edge, a ridge between two of its rows, came through the shut lid along the lashes: seen with the lid tinted red in the game)
    FN = 4; vf_ = np.linspace(0, 1, NV_ * FN + 1); xf_ = np.linspace(xg[0], xg[-1], NU_ * FN + 1); tf_ = np.interp(xf_, xg, tsh); bf_ = np.interp(xf_, xg, bot)
    Zr = maximum_filter(surf(np.broadcast_to(xf_, (len(vf_), len(xf_))), tf_[None] + vf_[:, None] * (bf_ - tf_)[None]), size=FN + 1, mode='nearest')[::FN, ::FN]
    su = np.sin(np.pi * uq) ** 0.5; sw = smo(np.minimum(uq, 1 - uq) / 0.10)
    t = RIM + (T0 - RIM) * smo(low / 0.22) * sw[None] + BG * np.sin(np.pi * low) ** 0.8 * su[None] ** 2 * sw[None]; over = t > 0.00012
    Z = np.maximum(gaussian_filter(Zr, (0.9, 1.4), mode='nearest') + t, Zr + np.where(over, 0.00008, 0.00004))      # (over the ball and the skin, never in them)
    # (a shape moves each point in a straight line, and a ball is round: half way down, the lid's edge would be inside it. The open lid's line stands a little off the skin, at
    #  most 0.3 mm (the lashes' roots are on it), and the painted ball goes BACK under the lid as it comes down, by `PB` at the most: the skin's own blink shape, laid below)
    pbw = lambda x, y: smo(np.minimum(np.interp(x, ex, ey) - y, y - np.interp(x, bx, by)) / 0.0015) * smo(np.minimum(x - xa, xb - x) / (0.08 * (xb - xa)))
    def worstOf(lift, PB):
        zr = z0 + lift; w = 9.0
        for k in np.linspace(0.05, 0.95, 19): Yk = top[None] + k * (Y - top[None]); w = min(w, float(((zr[None] + k * (Z - zr[None])) - (surf(X, Yk) - k * PB * pbw(X, Yk)))[over].min()))
        return w
    z0 = surf(xg, top) + TE; lift, PB = 0.0, 0.0
    while worstOf(lift, PB) < 0.00005 and (lift < 0.00030 or PB < 0.0024):
        if lift < 0.00030: lift += 0.00005
        else: PB += 0.0002
    worst = worstOf(lift, PB); zr = z0 + lift
    P = np.stack([X, Y, Z], 2); d2_, i2_ = KT.query(np.stack([X.ravel(), Y.ravel(), Zr.ravel()], 1), k=4); w2_ = 1 / (d2_ + 1e-5); w2_ /= w2_.sum(1, keepdims=True)
    n = (A['nor'][uix[fidx[i2_]]] * w2_[..., None]).sum(1).reshape(NV_ + 1, NU_ + 1, 3); n = gaussian_filter(n, (2.0, 2.0, 0), mode='nearest'); n /= np.maximum(np.linalg.norm(n, axis=2, keepdims=True), 1e-9)
    d_, i_ = KT.query(np.stack([xg, top + 0.0003, z0], 1), k=3); wi = fidx[i_]; ws = 1 / (d_ + 1e-5); ws /= ws.sum(1, keepdims=True)
    nsk = (A['nor'][uix[wi]] * ws[..., None]).sum(1); nsk /= np.maximum(np.linalg.norm(nsk, axis=1, keepdims=True), 1e-9)
    om = (MD[wi] * ws[..., None, None]).sum(1)         # what the skin at the lid's edge does in every other shape: the lid goes with it
    rest = np.stack([X, np.broadcast_to(top, X.shape), np.broadcast_to(zr, X.shape)], 2); T = []
    for i in range(NV_):
        for j in range(NU_): a, b, c_, d2 = i * (NU_ + 1) + j, i * (NU_ + 1) + j + 1, (i + 1) * (NU_ + 1) + j, (i + 1) * (NU_ + 1) + j + 1; T += [[a, c_, b], [b, c_, d2]]
    print('lid:', round((xg[-1] - xg[0]) * 1000, 1), 'mm wide; shut,', round(float((top - bot).max()) * 1000, 1), 'mm down over the eye and', round(float(UP.max()) * 1000, 1), 'mm up over the fold; open, its line', round((TE + lift) * 1000, 2), 'mm off the skin, the ball going back under it by', round(PB * 1000, 1), 'mm; over the ball all the way down by', round(worst * 1000, 3), 'mm at the least; shut,', round(float((Z - Zr).min()) * 1000, 2), 'to', round(float((Z - Zr).max()) * 1000, 2), 'mm over the skin')
    return dict(xg=xg, top=top, bot=bot, zr=zr, xa=xa, xb=xb, rest=rest, shut=P, nor=n, nsk=nsk, om=om, dbot=P[-1] - rest[-1], tri=np.array(T), jo=A['jo'][uix[wi[:, 0]]], we=A['we'][uix[wi[:, 0]]], v=v, tsh=tsh, UP=UP, low=low, PB=PB, pbw=pbw)
def skinLid(E):                                        # (a body with no sheet: the skin itself stretches into the lid as it did; it has no lashes of its own)
    ids, d = E['skinBlink']; MD[ids, mi['blink']] = d; return dict(rest=None)
LB = dict(BW=128, BH=64, MG=8)                         # the lids' sheet: 128 wide, 64 high an eye, 8 of margin; under the eyes' blocks, 32 rows for the lashes and their line
def lidSwatches(ES):
    from PIL import Image as _I3
    out_ = os.environ.get('LIDSHEET')
    if not out_: sys.exit('facerig: LIDSHEET=<the lids\' own small sheet, to write> is needed')
    BW, BH, MG = LB['BW'], LB['BH'], LB['MG']; SW, SHh = BW - 2 * MG, BH - 2 * MG; Hh = 1
    while Hh < BH * len(ES) + 32: Hh *= 2
    LB['H'] = Hh; sheet = np.zeros((Hh, BW, 4)); rg = np.random.RandomState(11); uu = np.linspace(0, 1, SW); vv = np.linspace(0, 1, SHh); ug = np.linspace(0, 1, NU_ + 1); tones = []
    for e, E in enumerate(ES):
        S_ = E['shell']; P3, col, eye = E['cloud']; ex, ey, xa, xb = E['edge']; sk = ~eye; ps = P3[sk]; cs = col[sk]; tr = cKDTree(ps[:, :2]); Ps = S_['shut']; low = S_['low']
        h = ps[:, 1] - np.interp(ps[:, 0], ex, ey); lum = cs @ [0.3, 0.6, 0.1]; m2 = (h > 0.0020) & (h < 0.0065) & (ps[:, 0] > xa + 0.05 * (xb - xa)) & (ps[:, 0] < xb - 0.05 * (xb - xa))
        clid = np.median(cs[m2], 0) if m2.sum() > 20 else np.median(cs, 0); ctone = clid
        if m2.sum() > 40: lo_, hi_ = np.percentile(lum[m2], [55, 88]); ctone = cs[m2 & (lum >= lo_) & (lum <= hi_)].mean(0)
        def paint(x, y, r0):                           # the skin's paint at a place: the middle value of what is skin within r0 (the fold's dark line, a lash, the eye are not)
            for rad in (r0, 2 * r0, 4 * r0):
                k = tr.query_ball_point([x, y], rad)
                if len(k) >= 6: return np.median(cs[k], 0)
            return clid
        G = np.zeros((NV_ + 1, NU_ + 1, 3))            # the paint, at the lid's own points: over the fold the skin's under it; over the eye the lid's own
        for j in range(NU_ + 1):
            cb = paint(S_['xg'][j], S_['bot'][j] - 0.0009, 0.0006); iu = [i for i in range(NV_ + 1) if low[i, j] <= 0]
            for i in iu: G[i, j] = paint(Ps[i, j, 0], Ps[i, j, 1], 0.0007)
            ce = G[iu[-1], j] if iu else clid
            for i in range(NV_ + 1):
                if low[i, j] > 0: q = low[i, j]; wt = 1 - smo(q / 0.34); wb = smo((q - 0.60) / 0.40); G[i, j] = ce * wt + cb * wb + ctone * (1 - wt - wb)
        G = gaussian_filter(G, (1.2, 1.6, 0), mode='nearest'); G *= (1 - 0.16 * smo((low - 0.86) / 0.14))[..., None]
        gi, gj = np.meshgrid(vv * NV_, uu * NU_, indexing='ij'); img = np.stack([map_coordinates(G[..., c], [gi, gj], order=1, mode='nearest') for c in range(3)], 2)
        img = np.clip(img * (1 + gaussian_filter(rg.normal(0, 0.014, (SHh, SW)), 0.6)[..., None]), 0, 1)
        Ht = np.interp(uu, ug, S_['tsh'] - S_['bot']); al = smo(vv[:, None] * Ht[None] / 0.0022) * smo(np.minimum(uu, 1 - uu) / 0.09)[None]      # it fades out over its upper 2.2 mm and toward both ends
        by_ = e * BH; sheet[by_:by_ + BH] = np.pad(np.dstack([img, al]), ((MG, MG), (MG, MG), (0, 0)), mode='edge'); tones.append(ctone)
        S_['uv'] = np.stack([np.broadcast_to((MG + ug * (SW - 1) + 0.5) / BW, (NV_ + 1, NU_ + 1)), np.broadcast_to(((by_ + MG + S_['v'] * (SHh - 1) + 0.5) / Hh)[:, None], (NV_ + 1, NU_ + 1))], 2)
        print('   its paint: a lid\'s tone', (ctone * 255).round().astype(int), 'the skin over the fold', (G[0].mean(0) * 255).round().astype(int), 'at the lid\'s edge', (G[np.argmax(low[:, NU_ // 2] > 0) - 1, NU_ // 2] * 255).round().astype(int), 'under the eye', (G[-1].mean(0) * 255).round().astype(int))
    # THE LASHES' PAINT, under the eyes' blocks: left, a hair (dark brown at its root, paler and fading out to its tip, soft at both sides); right, the line of their roots (soft
    # at both edges). Brown, never black: the skin's own dark, a third of the lid's tone
    y0 = BH * len(ES); tone = np.mean(tones, 0); dark = tone * np.array([0.30, 0.27, 0.26]); pale = tone * np.array([0.62, 0.56, 0.52]); hh, hw = 24, 56; a_ = np.linspace(0, 1, hh)[:, None]; b_ = np.linspace(0, 1, hw)[None]
    hair = np.dstack([np.broadcast_to((dark[None, None] * (1 - a_[..., None]) + pale[None, None] * a_[..., None]), (hh, hw, 3)), np.broadcast_to(0.92 * (1 - a_) ** 0.7 * smo(np.minimum(b_, 1 - b_) / 0.42), (hh, hw))])
    line = np.dstack([np.broadcast_to(dark[None, None], (hh, hw, 3)), np.broadcast_to(0.85 * smo(np.minimum(a_, 1 - a_) / 0.45) * np.ones((1, hw)), (hh, hw))])
    sheet[y0:y0 + 32, :BW // 2] = np.pad(hair, ((4, 4), (4, 4), (0, 0)), mode='edge'); sheet[y0:y0 + 32, BW // 2:] = np.pad(line, ((4, 4), (4, 4), (0, 0)), mode='edge'); sheet[y0:y0 + 32, :, 3] *= 1.0
    sheet[y0:y0 + 4, :, 3] = 0; sheet[y0 + 28:y0 + 32, :, 3] = 0; sheet[y0 + 32:, :, :3] = tone; LB['y0'] = y0
    _I3.fromarray((np.clip(sheet, 0, 1) * 255 + 0.5).astype(np.uint8), 'RGBA').save(out_); print('the lids\' own sheet:', out_, BW, 'x', Hh, 'with an alpha')
def lashes(E):                                         # on the lid's own piece: the soft line of their roots along the lid's edge (the shell's lower row), and each hair a blade of three triangles, up and out, longer to the outer corner
    S_ = E['shell']; xg, yr, zr, xa, xb = S_['xg'], S_['top'], S_['zr'], S_['xa'], S_['xb']; wE = xb - xa; V, UVl, T, RX, BD = [], [], [], [], []; BW, Hh, y0 = LB['BW'], LB['H'], LB['y0']
    hu = lambda a: (4 + a * 56 + 0.5) / BW; hv = lambda b: (y0 + 4 + b * 23 + 0.5) / Hh; lu = lambda a: (BW // 2 + 4 + a * 56 + 0.5) / BW
    # the line first (it is drawn under the hairs): half a millimetre deep with its soft edges, thinning to nothing at both corners
    xs = np.linspace(xa + 0.03 * wE, xb - 0.03 * wE, 34)
    for i, x in enumerate(xs):
        y, z = float(np.interp(x, xg, yr)), float(np.interp(x, xg, zr)); tk = 0.5 * 0.00052 * float(np.clip(min(x - xa, xb - x) / (0.16 * wE), 0, 1)) ** 0.7
        V += [np.array([x, y - tk, z + 0.00008]), np.array([x, y + tk, z + 0.00020])]; UVl += [[lu(i / 33), hv(0)], [lu(i / 33), hv(1)]]; RX += [x] * 2; BD += [np.zeros(3)] * 2
    for i in range(len(xs) - 1): a, b, c_, d_ = 2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 3; T += [[a, c_, b], [b, c_, d_]]
    n = int(40 * min(1.0, 0.45 + 0.55 * LASHK)); outer = E['s']; nrm = lambda d: np.asarray(d, float) / np.linalg.norm(d)
    for i in range(n):
        u = (i + 0.5 + rs.uniform(-0.35, 0.35)) / n; u = 0.08 + 0.86 * u; x = xa + wE * u; o_ = u if outer > 0 else 1 - u      # 0 at the nose's side, 1 at the ear's
        root = np.array([x, float(np.interp(x, xg, yr)), float(np.interp(x, xg, zr)) + 0.00024])
        L = LASHK * (3.2 + 2.9 * o_ ** 0.8 - 1.0 * np.clip((o_ - 0.92) / 0.08, 0, 1)) * mm * rs.uniform(0.78, 1.08) * (0.6 + 0.4 * np.clip(o_ / 0.12, 0, 1)) * (0.55 + 0.45 * np.clip(min(u, 1 - u) / 0.14, 0, 1)); fan = outer * (o_ - 0.42) * 0.95 + rs.uniform(-0.12, 0.12)
        d0, d1 = nrm([fan * 0.8, 0.10, 1.0]), nrm([fan, 0.95, 0.55]); e0, e1 = nrm([fan * 0.8, -0.70, 0.66]), nrm([fan, -0.93, 0.34]); sx = np.array([0.00021, 0, 0])      # (a hair is 0.4 mm of paint across, soft at both sides: about 0.2 mm seen)
        mid = d0 * L * 0.42; tip = mid + d1 * L * 0.60; mids = e0 * L * 0.42; tips = mids + e1 * L * 0.60          # (from its root: with the eye open; and as it hangs with the lid shut)
        k = len(V); V += [root - sx, root + sx, root + mid - sx * 0.7, root + mid + sx * 0.7, root + tip]; BD += [np.zeros(3), np.zeros(3), mids - mid, mids - mid, tips - tip]
        UVl += [[hu(0), hv(0)], [hu(1), hv(0)], [hu(0.15), hv(0.42)], [hu(0.85), hv(0.42)], [hu(0.5), hv(1)]]; T += [[k, k + 1, k + 2], [k + 1, k + 3, k + 2], [k + 2, k + 3, k + 4]]; RX += [x] * 5
    RX = np.array(RX); at = lambda a: np.stack([np.interp(RX, xg, a[:, c]) for c in range(a.shape[1])], 1); M = np.zeros((len(V), len(MORPHS), 3))
    for nm in ('lidUp', 'browUp', 'worry', 'smile'): M[:, mi[nm]] = at(S_['om'][:, mi[nm]])
    M[:, mi['blink']] = at(S_['dbot']) + np.array(BD)   # a lash goes where the lid's own edge goes, and hangs down as the lid closes
    nn = at(S_['nsk']); nn /= np.maximum(np.linalg.norm(nn, axis=1, keepdims=True), 1e-9); jc = np.clip(np.round((RX - xg[0]) / (xg[-1] - xg[0]) * NU_).astype(int), 0, NU_)
    return dict(pos=np.array(V), uv=np.array(UVl), tri=np.array(T), nor=nn, m=M, jo=S_['jo'][jc], we=S_['we'][jc])
for E in EYES: E['edge'] = eyeEdge(E); E['R'] = E['edge'][:2]; E['shell'] = lidShell(E) or skinLid(E)
LIDS = [E for E in EYES if E['shell'].get('rest') is not None]
for E in LIDS:                                         # (the painted ball goes back under the closing lid: lidShell's PB; nothing of it moves across the face)
    S_ = E['shell']
    if S_['PB'] > 0: ids = np.where(fru & (np.abs(U[:, 0] - (E['x0'] + E['x1']) / 2) < E['w'] * 0.7) & (np.abs(U[:, 1] - E['cy']) < 0.02))[0]; MD[ids, mi['blink'], 2] = -S_['PB'] * S_['pbw'](U[ids, 0], U[ids, 1])
if LIDS: lidSwatches(LIDS)
for E in LIDS: E['lash'] = lashes(E)
MV, MC, MW, MT = np.vstack(MV), np.vstack(MC), np.concatenate(MW), np.vstack(MT)
def turnP(Pp, w):
    a = TH * w; c, s_ = np.cos(a), np.sin(a); y, z = Pp[:, 1] - TMJ[1], Pp[:, 2] - TMJ[2]; return np.stack([np.zeros(len(Pp)), c * y - s_ * z - y, s_ * y + c * z - z], 1)
MM = np.zeros((len(MV), len(MORPHS), 3)); MM[:, mi['jaw']] = turnP(MV, MW)
# (what is sewn to the lips goes with the lips in every shape; what stands behind them by how near them it is)
tr = cKDTree(np.vstack([pu, pl])); allr = np.concatenate([ring, ringL]); d, i = tr.query(MV); f = np.exp(-(d / 0.0035) ** 2)
nl = len(ring)
for nm in ('wide', 'round', 'press', 'smile'): MM[:, mi[nm]] = MD[allr[i], mi[nm]] * f[:, None]
for r0, src_ in ((0, ring), (nl * 6 + nl * 5, ringL)): MM[r0:r0 + nl] = MD[src_]              # the very edge: the lips' own, exactly
MM[nMouth:] = 0
# ------------------------------------------------------------------ 8 · out: the pieces that move, the rest, the mouth
F = MD[inv]
# (a strand left between the parted lips, a sliver the cut went round: any triangle in the mouth whose corners the jaw takes more than 2.5 mm apart is a bridge, and goes)
jd = F[:, mi['jaw']][ix]; far = np.max([np.linalg.norm(jd[:, a] - jd[:, b], axis=1) for a, b in ((0, 1), (1, 2), (2, 0))], axis=0); cp = A['pos'][ix].mean(1)
# (and it lies ACROSS the lips' line: a plain triangle of the cheek under the corner, large on a lighter body, is no bridge; taken away it was a black speck by the night clerk's mouth)
ty_ = A['pos'][ix][:, :, 1] - lipY(np.clip(A['pos'][ix][:, :, 0], XL, XR)); across = (ty_.min(1) < 0.0006) & (ty_.max(1) > -0.0006)
br_ = across & (far > 0.0025) & (np.abs(cp[:, 0] - XM) < HW * 1.05) & (np.abs(cp[:, 1] - lipY(np.clip(cp[:, 0], XL, XR))) < 0.007) & (cp[:, 2] > ZLIP - 0.02); print('bridges between the lips taken away:', int(br_.sum())); ix = ix[~br_]
mv = (np.abs(F).max(2) > 2e-6).any(1); tm = mv[ix].any(1)
def piece(sel):
    f = ix[sel]; v = np.unique(f); r = np.full(N, -1, np.int64); r[v] = np.arange(len(v)); return v, r[f]
vf, tf = piece(tm); vb, tb = piece(~tm); un_ = lambda p: p / SC - np.array([0, 1, 0])
print('face', len(vf), 'verts', len(tf), 'tris; the rest', len(vb), 'verts', len(tb), 'tris; mouth and lashes', len(MV), 'verts', len(MT), 'tris')
for k, m in enumerate(MORPHS): print('  ', m, 'moves', int((np.abs(F[:, k]).max(1) > 2e-6).sum()), 'points, at most', round(float(np.linalg.norm(F[:, k], axis=1).max()) * 1000, 2), 'mm')
LP = {}                                                 # the lids: a piece of their own (`l`), the skin's material with their own small sheet, their own shapes: the shells first, then the lashes on them
if LIDS:
    g = (NV_ + 1) * (NU_ + 1); pp, nn_, uu_, tt, mm_, jj, ww = [], [], [], [], [], [], []; n0 = 0
    for E in LIDS:
        S_ = E['shell']; sm_ = np.broadcast_to(S_['om'][None], (NV_ + 1, NU_ + 1, len(MORPHS), 3)).copy(); sm_[:, :, mi['blink']] += S_['shut'] - S_['rest']
        pp.append(S_['rest'].reshape(-1, 3)); nn_.append(S_['nor'].reshape(-1, 3)); uu_.append(S_['uv'].reshape(-1, 2)); tt.append(S_['tri'] + n0); mm_.append(sm_.reshape(g, len(MORPHS), 3)); n0 += g
        jj.append(np.broadcast_to(S_['jo'][None], (NV_ + 1, NU_ + 1, S_['jo'].shape[1])).reshape(g, -1)); ww.append(np.broadcast_to(S_['we'][None], (NV_ + 1, NU_ + 1, S_['we'].shape[1])).reshape(g, -1))
    for E in LIDS:
        q = E['lash']; pp.append(q['pos']); nn_.append(q['nor']); uu_.append(q['uv']); tt.append(q['tri'] + n0); mm_.append(q['m']); jj.append(q['jo']); ww.append(q['we']); n0 += len(q['pos'])
    LP = dict(l_pos=un_(np.vstack(pp)), l_nor=np.vstack(nn_), l_uv=np.vstack(uu_), l_ix=np.vstack(tt), l_m=np.vstack(mm_) / SC, l_jo=np.vstack(jj), l_we=np.vstack(ww))
    print('the lids and their lashes:', len(LP['l_pos']), 'verts', len(LP['l_ix']), 'tris')
np.savez_compressed(out, morphs=np.array(MORPHS), names=D['names'], ibm=D['ibm'], sc=SC, **LP,
    f_pos=un_(A['pos'][vf]), f_nor=A['nor'][vf], f_uv=A['uv'][vf], f_jo=A['jo'][vf], f_we=A['we'][vf], f_ix=tf, f_m=F[vf] / SC,
    b_pos=un_(A['pos'][vb]), b_nor=A['nor'][vb], b_uv=A['uv'][vb], b_jo=A['jo'][vb], b_we=A['we'][vb], b_ix=tb,
    m_pos=un_(MV), m_col=MC, m_ix=MT, m_m=MM / SC, head=H)
