# tables.py <who> <out.npz> · A FINISHED HEAD (shapes.py) AS THE TABLES THE GAME DRAWS IT FROM (R170): every movement's way AND the turn of the skin's light at every point it touches, in the head file's own units; the lips that
#   meet as five small shapes across the mouth, with how much each movement parts or closes the lips there (so the phone can tell crossing lips by arithmetic and part them); the inner mouth's own movements and its pairs'
#   corrections; and where each new point of the finer skin stands among the shipped file's points (for its bones). Read by toglb.mjs. FACERIG: the folder of shapes.py
import os, sys, numpy as np
F = os.environ.get('FACERIG') or os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, F)
from shapes import *; from scipy.spatial import cKDTree
who, out = sys.argv[1], sys.argv[2]; r = Full(who); f = r.f; SC = r.SC; V = f.V; n = len(V); N0 = f.N / np.maximum(np.linalg.norm(f.N, axis=1, keepdims=True), 1e-9); O = dict(who=who, SC=SC, pos=(V / SC).astype(np.float32), nor=N0.astype(np.float32), ix=f.T.astype(np.uint32), uv=f.uv.astype(np.float32), uv1=f.uv1.astype(np.float32))
names = [k for k in r.names2 if not k.startswith(('eyeLook', 'eyeBlink'))]
# THE TURN OF THE LIGHT ADDS UP ONLY IF IT IS SAID IN THE SKIN'S OWN AREA (24 Dec 2026). It was each movement's finished direction less the rest's: a brow all the way down folds the skin right over, and that finished direction, at
#   two thirds of the strength and with the brow's inner end raised against it, painted a hard grey band over each eye, a second eyebrow, where the skin itself had hardly turned (a third of a feeling's points round the eyes up to 119
#   degrees wrong, seen in the game on her fear; the sheets drawn here, by the true skin, could not show it). The area direction of a skin (the sum of its triangles' cross products) is a plain sum of what each movement does to it, so
#   movements that undo one another undo their light too: taken at six tenths of the strength, against the area at rest, four of it at most. The phone puts it on the skin's rest direction (`g0`), makes it one long, and takes the rest
#   direction off again (src/faces/skin.mjs): 5 degrees off at the 99th of a hundred points in fear, grief, anger, surprise and joy, on both faces, where it had been up to 82
T_ = f.T; nk_ = r.nk
def area(P): q = np.cross(P[T_[:, 1]] - P[T_[:, 0]], P[T_[:, 2]] - P[T_[:, 0]]); A = np.zeros((nk_, 3)); [np.add.at(A, f.K[T_[:, j]], q) for j in range(3)]; return A[f.K]
A0 = area(V); a0 = np.maximum(np.linalg.norm(A0, axis=1, keepdims=True), 1e-15); O['g0'] = r.g0.astype(np.float32)
def turned(d, s=0.6, most=4.0): q = (area(V + s * d) - A0) / a0 / s; return q * np.minimum(1, most / np.maximum(np.linalg.norm(q, axis=1, keepdims=True), 1e-9))
def put(k, d, nd):                                     # only the points a movement touches: where it goes (file units) and how its light turns
    i = np.where((np.linalg.norm(d, axis=1) > 4e-5) | (np.linalg.norm(nd, axis=1) > 0.03))[0]; O['fi_' + k] = i.astype(np.uint32); O['fd_' + k] = (d[i] / SC).astype(np.float32); O['fn_' + k] = nd[i].astype(np.float32); return len(i)
old = list(r.old); z = np.zeros((n, 3)); tot = 0
for k in ('blink', 'lookX', 'lookY'): d = f.M[:, old.index(k)].astype(float); tot += put(k, d, (f.mn if k == 'blink' and f.mn is not None else z).astype(float))
if os.environ.get('WORN') and os.path.exists(os.environ['WORN']):      # (F-CAST, Desmond's glasses: they never move with a brow or a lid; so the skin they are joined to, and the skin the scan painted their arm on (worn.py `stain`), stands still too, coming free over nine millimetres, or a dark crack opened under the glasses' arm as he frowned)
    zq_ = np.load(os.environ['WORN']); wq = zq_['pos'].astype(float); wq = np.vstack([wq, zq_['stain'].astype(float)]) if 'stain' in zq_.files and len(zq_['stain']) else wq; fq = V / SC; dj = cKDTree(wq).query(fq)[0] * SC; j_ = dj < 4e-5
    if not j_.any(): sys.exit('tables: nothing of the skin touches what is worn (%s)' % os.environ['WORN'])
    hold = (lambda u: u * u * (3 - 2 * u))(np.clip(cKDTree(V[j_]).query(V)[0] / 0.009, 0, 1)); print('what is worn: %d points of the skin joined to it; %d held to it' % (int(j_.sum()), int((hold < 0.99).sum())))
    for k in names: r.X[r.new[k]] = r.X[r.new[k]] * hold[:, None]
# LIPS FOLDED ONE BEHIND THE OTHER (F-CAST, 25 Dec 2026, Ravi: under his moustache the upper lip goes on down behind the lower one, some five millimetres, a wall that nobody sees). Carried from the nearest place of the shared face that wall lay on its lower lip, and went down
#   with the jaw: a plank of flesh in his open mouth. Where the lips really meet is known (tools/face/lipline.py): what stands behind the lower lip's edge goes as the upper lip just over it goes, the lower lip's own edge and its inside as its front goes, and a triangle that still joins the two is let go
if os.environ.get('LIPFOLD'):
    LF_ = np.load(os.environ['LIPFOLD']); at_ = (f.L[13] - np.load(os.path.join(os.path.dirname(os.environ['LIPFOLD']), 'lm3d.npy'))[13]) * 1000; x_, y_, z_ = (V * 1000 - at_).T; ly_, zu_, zd_ = [np.interp(x_, LF_['x'], LF_[k_]) for k_ in ('y', 'up', 'low')]; dy_, cut_ = y_ - ly_, 0.5 * (zu_ + zd_); in_ = (x_ > LF_['x'][0] - 3) & (x_ < LF_['x'][-1] + 3); from scipy.spatial import cKDTree as KF_
    wall_ = in_ & (N0[:, 2] > 0) & (dy_ > -7.5) & (dy_ < 4.5) & (z_ < cut_ + np.clip(dy_, 0, None) * 0.55); lowl_ = in_ & ~wall_ & (dy_ > -6) & (dy_ < 1.2) & (z_ > zu_ - 6)
    jaw_ = r.X[r.new['jawOpen']][:, 1]; goes_ = jaw_ < 0.4 * np.percentile(jaw_[in_ & (np.abs(dy_) < 8)], 3); cu_ = in_ & (N0[:, 2] > 0) & (dy_ > 0.2) & (dy_ < 8) & (z_ > zu_ - 1.5); bx_ = np.arange(LF_['x'][0] - 3, LF_['x'][-1] + 3.1, 1.0)      # (the last of the upper lip that stays when the jaw goes, just over where the nearest place turned into the lower one)
    top_ = np.array([max([0.2] + list(dy_[cu_ & goes_ & (np.abs(x_ - q_) < 1.0)])) for q_ in bx_]); top_ = np.convolve(np.pad(np.array([np.median(top_[max(0, i_ - 2):i_ + 3]) for i_ in range(len(top_))]), 2, mode='edge'), np.ones(5) / 5, mode='valid'); bo_ = np.interp(x_, bx_, top_)
    refU_ = np.where(cu_ & ~goes_ & (dy_ > bo_) & (dy_ < bo_ + 1.5))[0]; refL_ = np.where(in_ & (N0[:, 2] > 0.2) & goes_ & (dy_ < -0.5) & (dy_ > -2.4) & (z_ > zd_ - 1.0))[0]
    ta_ = np.clip(np.minimum(x_ - (LF_['x'][0] - 3), LF_['x'][-1] + 3 - x_) / 7.0, 0, 1); ta_ = ta_ * ta_ * (3 - 2 * ta_)      # (toward the corners the two lips go as one again: cut off there they tore)
    for who_, ref_, fade_ in ((np.where(wall_)[0], refU_, lambda i_: np.clip((bo_[i_] + 1.5 - dy_[i_]) / 1.2, 0, 1)), (np.where(lowl_)[0], refL_, lambda i_: np.where((N0[i_, 2] > 0.3) & (z_[i_] > zd_[i_] - 0.5), np.clip((dy_[i_] + 2.4) / 1.4, 0, 1), 1.0))):
        d_, j_ = KF_(x_[ref_][:, None]).query(x_[who_][:, None], k=16); w_ = np.exp(-(d_ / 1.2) ** 2) + 1e-9; w_ /= w_.sum(1, keepdims=True); f_ = (fade_(who_) * ta_[who_])[:, None]
        for k in names: d = r.X[r.new[k]]; d[who_] = (d[who_] * (1 - f_) + (d[ref_][j_] * w_[:, :, None]).sum(1) * f_).astype(d.dtype)
    join_ = wall_[f.T].any(1) & lowl_[f.T].any(1) & (ta_[f.T].min(1) > 0.25)
    if wall_.sum() < 100 or lowl_.sum() < 100 or len(refU_) < 30 or len(refL_) < 30: sys.exit('tables: the fold of the lips was not found on the finer skin (%d, %d, %d, %d)' % (wall_.sum(), lowl_.sum(), len(refU_), len(refL_)))
    # (from here on the lips are measured, and brought together, where they really meet: how far a movement parts them is what the voice's shut lips are worked out with)
    gx_ = np.linspace(LF_['x'][0] + 0.5, LF_['x'][-1] - 0.5, 61); side_ = [np.where(q_ & (np.abs(dy_) < 1.5) & (np.abs(z_ - e_) < 1.5))[0] for q_, e_ in ((wall_, zu_), (lowl_, zd_))]; f.pairs = np.stack([i_[KF_(np.c_[x_[i_], dy_[i_]]).query(np.c_[gx_, gx_ * 0])[1]] for i_ in side_], 1); f.hv = dy_ / 1000; f.tw = wall_ | lowl_; f.lowtw = lowl_.copy(); far_ = np.abs(x_[f.pairs] - gx_[:, None]).max()
    if far_ > 2.5: sys.exit('tables: no edge of the lips within %.1f mm of where one was looked for' % far_)      # (a place across the mouth with nobody's edge near it would read as lips that never part)
    f.T = f.T[~join_]; O['ix'] = f.T.astype(np.uint32); print('   lips folded one behind the other: %d points of the wall go with the upper lip, %d with the lower, %d triangles that joined them let go' % (wall_.sum(), lowl_.sum(), join_.sum()))
# TWO SKINS WHERE ONE SHOULD BE, OVER THE BROWS (F-CAST, 25 Dec 2026, Ravi: his maker laid a second skin behind the first; most of it is let go before anything else, tools/face/shell.py, but over the brows scraps of the one stand out through the other and are seen: raised, they stood still or went another
#   way, and came apart in flakes). Over the eyes each point goes as everything within some three millimetres of it goes, whichever skin it is of (SECONDK, SECONDW: how many round it at the most, how wide: a skin made much finer over the brows, Grandmaster Pho's, needs 400 and 0.0035, or its two layers still come through one another): a brow's movement is the same to a tenth, and what lies together stays together. SECOND=1 only (newhead.sh says when)
if os.environ.get('SECOND') == '1':
    from scipy.spatial import cKDTree as KT_; from scipy.sparse import csr_matrix as csr_; ey_ = max(f.L[159][1], f.L[386][1]) + 0.005; zn_ = np.where(V[:, 1] > ey_ - 0.002)[0]; kn_ = int(os.environ.get('SECONDK', 60)); wd_ = float(os.environ.get('SECONDW', 0.0022)); ds_, jj_ = KT_(V[zn_]).query(V[zn_], k=kn_, distance_upper_bound=wd_ * 2.05); ok_ = np.isfinite(ds_); ro_ = np.repeat(np.arange(len(zn_)), kn_).reshape(-1, kn_)[ok_]; Sm_ = csr_((np.exp(-(ds_[ok_] / wd_) ** 2), (ro_, jj_[ok_])), shape=(len(zn_), len(zn_))); Sm_ = csr_(Sm_.multiply(1 / np.asarray(Sm_.sum(1)))); fade_ = np.clip((V[zn_, 1] - ey_) / 0.003, 0, 1)[:, None]; still_ = np.all([np.abs(r.X[r.new[k]][zn_]).max(1) < 1e-7 for k in names], 0); fade_ = fade_ * (np.clip(KT_(V[zn_][still_]).query(V[zn_])[0] / 0.006, 0, 1)[:, None] if still_.any() else 1)      # (the face's own rim, which nothing moves, stays where the body holds it)
    for k in names: d = r.X[r.new[k]]; q_ = d[zn_]; sm_ = Sm_ @ (Sm_ @ q_); d[zn_] = (q_ + (sm_ - q_) * fade_).astype(d.dtype)
    print('   two skins over the brows: %d points go as their neighbours go' % len(zn_))
for k in names: d = r.X[r.new[k]]; tot += put(k, d, turned(d))
# THE LIPS THAT MEET (shapes.py lipmeet), as five shapes across the mouth, each a millimetre of parting there
pr = f.pairs; x = V[pr[:, 0], 0]; XL, XR = f.ends; cx = np.linspace(XL, XR, 7)[1:-1]; w = cx[1] - cx[0]; hat = lambda q: np.stack([np.clip(1 - np.abs(q - c) / w, 0, 1) for c in cx]); o_ = np.argsort(x)
near = np.where((np.abs(f.hv) < 0.014) & (np.abs(V[:, 2] - np.interp(V[:, 0], f.line[0], f.line[2])) < 0.012) & (V[:, 0] > XL - 0.003) & (V[:, 0] < XR + 0.003))[0]; sd = np.where(f.tw[near], np.where(f.lowtw[near], -1, 1), np.where(f.hv[near] >= 0, 1, -1)); H = hat(V[near, 0]); meet = []
for j in range(5): d = np.zeros((n, 3)); d[near, 1] = 0.5 * 0.001 * sd * H[j] * np.exp(-(np.abs(f.hv[near]) / 0.006) ** 2); meet.append(d); tot += put('lipMeet%d' % j, d, turned(d))
h = hat(x); h = h / np.maximum(h.sum(1, keepdims=True), 1e-9); G = {k: (h @ (r.X[r.new[k]][pr[:, 0], 1] - r.X[r.new[k]][pr[:, 1], 1])) * 1000 for k in names}; O['gap0'] = (h @ (V[pr[:, 0], 1] - V[pr[:, 1], 1])) * 1000; O['gapNames'] = np.array(names); O['gap'] = np.stack([G[k] for k in names]).astype(np.float32); O['gapX'] = cx
# (and how far the lower lip comes to stand BEHIND the upper there: a lip rolled in passes behind the other, and is not two lips crossing)
E = {k: (h @ (r.X[r.new[k]][pr[:, 0], 2] - r.X[r.new[k]][pr[:, 1], 2])) * 1000 for k in names}; O['dep0'] = (h @ (V[pr[:, 0], 2] - V[pr[:, 1], 2])) * 1000; O['dep'] = np.stack([E[k] for k in names]).astype(np.float32)
# THE INNER MOUTH: worked out on the processor (it is small): each movement's own, the linings that go with lips that meet, the pairs' corrections (depth only)
nm = len(r.P['mouth']['pos']); Q_ = r.P['mouth']
if 'part' in Q_: O['mpos'] = Q_['pos'].astype(np.float32); O['mnor'] = Q_['nor'].astype(np.float32); O['mcol'] = Q_['col'].astype(np.float32); O['mix'] = Q_['ix'].astype(np.uint32)      # (teeth.py: a mouth of its own, not the shipped one's points)
for k in names: d = r.Xm[r.new[k]] if r.new[k] < len(r.Xm) else np.zeros((nm, 3)); i = np.where(np.linalg.norm(d, axis=1) > 4e-5)[0]; O['mi_' + k] = i.astype(np.uint16); O['md_' + k] = (d[i] / SC).astype(np.float32)
for j in range(5): d = r.mlink[1][:, None] * meet[j][r.mlink[0]]; i = np.where(np.linalg.norm(d, axis=1) > 1e-6)[0]; O['mi_lipMeet%d' % j] = i.astype(np.uint16); O['md_lipMeet%d' % j] = (d[i] / SC).astype(np.float32)
for (a, b), c in r.cm.items(): i = np.where(c < -3e-5)[0]; O['ci_%s+%s' % (a, b)] = i.astype(np.uint16); O['cd_%s+%s' % (a, b)] = (c[i] / SC).astype(np.float32)
# WHERE EACH POINT STANDS AMONG THE SHIPPED FILE'S: its own point, or the two or three round it
P0 = f.h.P['face']['pos'].astype(float); D, I = cKDTree(P0).query(V / SC, k=3); W = 1 / np.maximum(D, 1e-7); W[D[:, 0] < 2e-6] = [1, 0, 0]; W /= W.sum(1, keepdims=True); O['src'] = I.astype(np.uint32); O['srcw'] = W.astype(np.float32); O['shipped'] = P0.astype(np.float32)

if getattr(r, 'lashup', None) is not None: O['lashUp'] = r.lashup.astype(np.float32)
# HOW FAR A WIDE EYE RAISES THE LID'S EDGE, as a share of the whole way it has down: the lid has one place, not two (src/faces/head.mjs)
q_ = r.P['lid']; P_ = q_['pos'].astype(float); ub, uu = q_['m'][:, old.index('blink'), 1].astype(float), (r.lashup if getattr(r, 'lashup', None) is not None else q_['m'][:, old.index('lidUp')])[:, 1].astype(float); O['rise'] = np.zeros(2, np.float32)
for e_, sd_ in enumerate((1, -1)): me_ = (P_[:, 0] > 0) == (sd_ > 0); a_, b_ = np.percentile(P_[me_][:, 0], [35, 65]); k_ = me_ & (P_[:, 0] > a_) & (P_[:, 0] < b_); O['rise'][e_] = np.median(uu[k_]) / max(-np.median(ub[k_]), 1e-9)
print('   a wide eye raises the lid by', np.round(O['rise'], 3), 'of its whole way down')
O['names'] = np.array(['blink', 'lookX', 'lookY'] + names + ['lipMeet%d' % j for j in range(5)]); np.savez_compressed(out, **O); print('%s: %d points, %d triangles, %d shapes, %.1f entries a point, %d corrections; %.2f MB' % (who, n, len(f.T), len(O['names']), tot / n, len(r.cm), os.path.getsize(out) / 1e6))
