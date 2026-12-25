# tools/face/eyeform.py · THE EYE AS A SHAPE (23 Dec 2026, Chad, R162 of docs/V33.0-E5C5-PLAN.md, of Master Zavier from the side: "His eyes looks so bad from side view"; the
#   measures and where they come from: docs/research/V33.0-EYELIDS.md section 6).
#   A generated face's eye is a flat plate with an eye painted on it, set back in the face (his: level within 1.5 mm from its inner corner to 8 mm outside the pupil, 11 mm behind his
#   brow). From in front it is an eye; from the side it is a hollow, its iris cut off by the skin in front of it. A real eye is a ball of 12 mm with a clear front of its own
#   standing 2.8 mm out of it, and is the foremost thing there: its front 10 mm before the outer corner, the lids two thin walls lying over it.
#   So the skin's own points are moved STRAIGHT FORWARD OR BACK, never across the face: from straight in front not a point of the paint moves, and the eye he picked (R136 to R152)
#   stays as it is. Where the eye's paint ends (facerig.py's eyeEdge: the painted eye's own upper and lower edge) the skin is cut along that line, a tenth of a millimetre to
#   either side, and between the two cuts stands the lid's thickness:
#     inside the opening   the ball: the clear front (radius 7.8 mm, over the iris) and the white (radius 12 mm) round it, running into the corners where the ball has gone back
#     the lids             whichever stands further forward, the face as it was or the ball with the lid's thickness on it: so a lid follows the ball near its edge and is the old face
#                          by the brow and the cheek, with no ridge between
#     the corners          set back a little, the outer one most
#   The lids' own skin is first made smooth by place (its height straight on, over a millimetre): a generated lid is ridges of painted lashes and a wall 2.5 mm high at its fold, and
#   seen from the side both are crumpled paper; and it is cut along two more lines beside its edge, so the edge is a row of points and never a saw.
#   Everything a face does (the blink, the look, the raised lid) is made afterwards on this surface (facerig.py).
import numpy as np
from scipy.ndimage import gaussian_filter
RC, RS = 0.0078, 0.0120                                # the clear front's radius and the white's
OPT = dict(fwd=0.0038, tu=0.0017, tl=0.0011, thin=0.45, back_out=0.0010, back_in=0.0010, rim=0.0006, cut=0.0001, soft=0.0010, fold=0, lcap=0, lslope=0.10, lsoft=0.0026, fcap=0.0006, fat=0.0035, bkr=0, bkl=0, own=0)      # (thin: how much thinner the upper lid is 10 mm to the side of the pupil: over the ball's side it lies closer, and its edge bows. fold=1: an upper lid that goes up BEHIND a fold hanging over it, hers: two skins one before the other at one place, and smoothed by place they were pressed into one and tore through each other: her upper lid is left its own, and lies under its fold. fold=2: a fold that hangs, below; fcap: how far its lower edge stands before the lid, fat: how far up the lid it lies; bkr, bkl: how far the right eye's outer corner and the left's go back, where a generated face has the two unlike; own=1: a place with no skin about it to be smoothed with keeps its own height: on a coarse body one point under an eye was drawn 29 mm in)
OWN = 0
smo = lambda u: (lambda c: c * c * (3 - 2 * c))(np.clip(u, 0, 1))
smax = lambda a, b, k: np.where(np.abs(a - b) < k, (a + b) / 2 + (a - b) ** 2 / (4 * k) + k / 4, np.maximum(a, b))      # the greater of two heights, rounded over k
def ball(d, ir):                                       # the eye's own surface, metres behind its foremost point, at a distance from the iris's middle
    d = np.asarray(d, float); lim = RC - np.sqrt(RC ** 2 - ir ** 2); r0 = np.sqrt(RS ** 2 - ir ** 2); c = RC - np.sqrt(np.maximum(RC ** 2 - np.minimum(d, ir) ** 2, 0)); w = lim + r0 - np.sqrt(np.maximum(RS ** 2 - np.minimum(d, 0.0118) ** 2, 0)); w = w + np.maximum(d - 0.0118, 0) * 5.0
    return -np.where(d <= ir, c, w)
def cutline(A, ix, s, okx, blend, long=0.0):
    # THE SKIN CUT ALONG A LINE (s = 0, given at every point): each edge it crosses gets a point there, its place, paint, light and bones read off the edge; an edge is cut by its own two
    # ends alone, so the two triangles that share it are cut alike and no crack opens, and where the line ends (okx: which places it runs through) it ends in a corner. (`long`: only edges
    # longer than this: where the skin is fine enough already nothing is gained by a point more)
    P = A['pos']; e = np.stack([ix[:, [0, 1]], ix[:, [1, 2]], ix[:, [2, 0]]], 1); lo, hi = e.min(2), e.max(2); sa, sb = s[lo], s[hi]; x = (sa * sb < 0); t = np.where(x, sa / np.where(x, sa - sb, 1), 0); px = P[lo] + (P[hi] - P[lo]) * t[..., None]; x &= np.linalg.norm(P[hi] - P[lo], axis=2) > long; x &= okx(px[..., 0], px[..., 1], px[..., 2])
    if not x.any(): return A, ix, s, 0
    key = lo.astype(np.int64) * len(P) + hi; uk, first, inv = np.unique(key[x], return_index=True, return_inverse=True); a, b = uk // len(P), uk % len(P); f = t[x][first]; n0 = len(P); B = {k: np.vstack([A[k], A[k][a] * (1 - f)[:, None] + A[k][b] * f[:, None]]) for k in ('pos', 'nor', 'uv')}
    j, w = blend(A['jo'][a], A['we'][a], A['jo'][b], A['we'][b], f); B['jo'] = np.vstack([A['jo'], j]); B['we'] = np.vstack([A['we'], w]); mid = np.full(x.shape, -1, np.int64); mid[x] = n0 + inv.reshape(-1); c = x.sum(1); out = [ix[c == 0]]
    for r in range(3):
        k = (c == 1) & x[:, r]; q, m = ix[k], mid[k, r]; p, u, o = q[:, r], q[:, (r + 1) % 3], q[:, (r + 2) % 3]; out += [np.stack([p, m, o], 1), np.stack([m, u, o], 1)]
        k = (c == 2) & x[:, r] & x[:, (r + 1) % 3]; q = ix[k]; m, n = mid[k, r], mid[k, (r + 1) % 3]; p, u, o = q[:, r], q[:, (r + 1) % 3], q[:, (r + 2) % 3]; out += [np.stack([m, u, n], 1), np.stack([p, m, n], 1), np.stack([p, n, o], 1)]
    return B, np.vstack(out), np.concatenate([s, np.zeros(len(uk))]), len(uk)
def smoothed(P, ix, sel, fr, soft, K=4000.0, top=False):       # the foremost height of these points' skin, by place, straight on, smoothed over `soft` among themselves alone: a function of place
    T = ix[sel[ix].all(1) & fr[ix].all(1)]; x0, y0 = P[sel, 0].min() - 0.002, P[sel, 1].min() - 0.002; W, H = int((P[sel, 0].max() + 0.002 - x0) * K) + 2, int((P[sel, 1].max() + 0.002 - y0) * K) + 2; Z = np.full((H, W), -9.0)
    for t in T:
        p = P[t]; q = (p[:, :2] - [x0, y0]) * K; lo = np.maximum(np.floor(q.min(0)).astype(int), 0); hi = np.minimum(np.ceil(q.max(0)).astype(int) + 1, [W, H]); d = (q[1, 0] - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (q[1, 1] - q[0, 1])
        if abs(d) < 1e-9 or (hi <= lo).any(): continue
        gx, gy = np.meshgrid(np.arange(lo[0], hi[0]) + 0.5, np.arange(lo[1], hi[1]) + 0.5); u = ((gx - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (gy - q[0, 1])) / d; v = ((q[1, 0] - q[0, 0]) * (gy - q[0, 1]) - (gx - q[0, 0]) * (q[1, 1] - q[0, 1])) / d; k = (u >= -1e-3) & (v >= -1e-3) & (u + v <= 1.001); sl = (slice(lo[1], hi[1]), slice(lo[0], hi[0])); Z[sl] = np.where(k, np.maximum(Z[sl], p[0, 2] + u * (p[1, 2] - p[0, 2]) + v * (p[2, 2] - p[0, 2])), Z[sl])
    if top: from scipy.ndimage import maximum_filter; Z = maximum_filter(Z, 3); return Z[np.clip(((P[:, 1] - y0) * K).astype(int), 0, H - 1), np.clip(((P[:, 0] - x0) * K).astype(int), 0, W - 1)]      # (the foremost skin at each point's place, to the quarter millimetre, not smoothed)
    m = Z > -8; w = gaussian_filter(m.astype(float), soft * K); G = gaussian_filter(np.where(m, Z, 0.0), soft * K) / np.maximum(w, 1e-6); i = np.clip((P[:, 0] - x0) * K - 0.5, 0, W - 1.001); j = np.clip((P[:, 1] - y0) * K - 0.5, 0, H - 1.001); i0, j0 = i.astype(int), j.astype(int); a, b = i - i0, j - j0
    at_ = lambda F_: (F_[j0, i0] * (1 - a) + F_[j0, i0 + 1] * a) * (1 - b) + (F_[j0 + 1, i0] * (1 - a) + F_[j0 + 1, i0 + 1] * a) * b
    return np.where(at_(w) < 0.05, P[:, 2], at_(G)) if OWN else at_(G)
def form(A, ix, eyes, front, blend=None, opt=None):      # (blend None: a body drawn from further off, too coarse for a lid's edge: its points are moved, nothing is cut)
    # eyes: dict(xi, yi, ir: the painted iris; ex, ey, xa, xb: the painted upper edge and its two ends; bx, by: the painted lower edge; s: +1 where the ear is toward +x)
    global OWN; O = dict(OPT, **(opt or {})); eps = 2e-5; rep = []; OWN = O['own']
    for E in (eyes if blend else []):
        R = lambda x, E=E: np.interp(x, E['ex'], E['ey']); Bo = lambda x, E=E: np.minimum(np.interp(x, E['bx'], E['by']), R(x) - 0.0006); xa, xb = E['xa'], E['xb']; n = 0
        for L_, off in ((R, O['cut']), (R, -O['cut']), (Bo, O['cut']), (Bo, -O['cut']), (R, 0.00045), (R, 0.0010), (Bo, -0.00045), (Bo, -0.0010)):
            P = A['pos']; fr = front(P); s = P[:, 1] - L_(P[:, 0]) - off; s[np.abs(s) < eps] = 0.0; s = np.where(fr, s, 1.0); A, ix, s, k = cutline(A, ix, s, lambda x, y, z: (x > xa) & (x < xb), blend, 0.0 if abs(off) <= O['cut'] else 0.00040); n += k
        rep.append(n)
    P = A['pos']; fr = front(P); Z0 = P[:, 2].copy(); Z = Z0.copy(); moved = np.zeros(len(P), bool)
    for E in eyes:
        R = np.interp(P[:, 0], E['ex'], E['ey']); B = np.minimum(np.interp(P[:, 0], E['bx'], E['by']), R - 0.0006); xa, xb, xi, yi, ir, sg = (E[k] for k in ('xa', 'xb', 'xi', 'yi', 'ir', 's')); u = (P[:, 0] - xa) / (xb - xa); near = fr & (np.abs(P[:, 0] - xi) < 0.026) & (np.abs(P[:, 1] - yi) < 0.022)
        k0 = near & (np.hypot(P[:, 0] - xi, P[:, 1] - yi) < 0.0022); zp = float(np.median(Z0[k0])) if k0.sum() > 2 else float((lambda i: (Z0[i] / (np.hypot(P[i, 0] - xi, P[i, 1] - yi) + 1e-3)).sum() / (1 / (np.hypot(P[i, 0] - xi, P[i, 1] - yi) + 1e-3)).sum())(np.where(near)[0][np.argsort(np.hypot(P[near, 0] - xi, P[near, 1] - yi))[:4]])); d = np.hypot(P[:, 0] - xi, P[:, 1] - yi); zb = zp + O['fwd'] + ball(d, ir)
        xo, xn = (xb, xa) if sg > 0 else (xa, xb); yc = lambda x: (np.interp(x, E['ex'], E['ey']) + np.interp(x, E['bx'], E['by'])) / 2
        bo = (O['bkl'] if sg > 0 else O['bkr']) or O['back_out']; back = bo * np.exp(-((P[:, 0] - xo) ** 2 + (P[:, 1] - yc(xo)) ** 2) / 0.0045 ** 2) + O['back_in'] * np.exp(-((P[:, 0] - xn) ** 2 + (P[:, 1] - yc(xn)) ** 2) / 0.0040 ** 2); tp = np.clip(np.sin(np.pi * np.clip(u, 0, 1)), 0, 1) ** 0.5
        inside = near & (u > 0) & (u < 1) & (P[:, 1] <= R - O['cut'] + eps) & (P[:, 1] >= B + O['cut'] - eps); up = near & ~inside & (P[:, 1] > (R + B) / 2); lo = near & ~inside & ~up
        edge = np.clip(np.where(up, P[:, 1] - R, B - P[:, 1]) - O['cut'], 0, None); Zs = Z0.copy()
        ga_ = smoothed(P, ix, up | lo, fr, O['soft']); cn_ = smo((np.abs(u - 0.5) - 0.42) / 0.075)      # (at the corners and past them the two lids are one skin: smoothed together there, or a crack stands where they meet)
        for k_, a_, b_ in ((up, 0.0050, 0.0085), (lo, 0.0050, 0.0100)): g_ = smoothed(P, ix, k_, fr, O['soft']) * (1 - cn_) + ga_ * cn_; w_ = (1 - smo((edge - a_) / (b_ - a_))) * (1 - smo((np.abs(u - 0.5) - 0.56) / 0.16)); w_ = w_ * 0 if (O['fold'] and k_ is up) else w_; Zs = np.where(k_, Z0 * (1 - w_) + g_ * w_, Zs)
        if O['lcap']:                                          # (a pouch under the lower lid stands out as a ledge once the lid is on the ball: it is brought back to a soft roll, never more than `lcap` in front of the lid's own edge and falling back `lslope` of what it goes down; a millimetre at the most, running out toward the corners)
            zE = zp + O['fwd'] + ball(np.hypot(P[:, 0] - xi, B - yi), ir) + O['tl'] * tp + O['lcap'] - O['lslope'] * edge; Zs = np.where(lo, Zs - np.clip(Zs - zE, 0, 0.0010) * (1 - smo((np.abs(u - 0.5) - 0.24) / 0.20)) * (1 - smo((edge - 0.0055) / 0.0055)), Zs)
            w_ = smo(edge / 0.0015) * (1 - smo((edge - 0.0105) / 0.0060)) * (1 - smo((np.abs(u - 0.5) - 0.62) / 0.20)); Zs = np.where(lo, Zs * (1 - w_) + smoothed(np.column_stack([P[:, :2], Zs]), ix, lo, fr, O['lsoft']) * w_, Zs)          # (and its end by the nose, a wall, let out into the cheek: it drew a dark upright crease under her eye)
        if O['fold'] == 2:                                     # (R166, a face the recipe had never seen: a generated fold that stands over the eye like the peak of a cap, a thin flap 4 mm and more before the lid under it, ragged at its ends. A real one LIES on its lid. The whole of the skin over the eye becomes one smooth height by place, the foremost skin's own; that height is brought back to the line from the lid to the skin under the brow, 11.5 mm up, with a soft roll on it; and what lay behind the flap, its underside and the lid's top, stays behind it by half a millimetre and a sixth of what it did: a crease, where there was a pocket. The two skins never cross)
            sk_ = near & ~inside & ~lo; g_ = smoothed(P, ix, sk_, fr, 0.0013); d_ = np.clip(smoothed(P, ix, sk_, fr, 0, top=True) - Z0, 0, 0.012); zF = zp + O['fwd'] + ball(np.minimum(np.hypot(P[:, 0] - xi, R + O['fat'] - yi), 0.0100), ir) + O['tu'] * tp + O['fcap']
            tb = up & (edge > 0.0105) & (edge < 0.0135) & fr; xe_ = np.arange(xi - 0.026, xi + 0.0261, 0.002); zt_ = np.array([np.median(Z0[tb & (np.abs(P[:, 0] - x_) < 0.0016)]) if (tb & (np.abs(P[:, 0] - x_) < 0.0016)).sum() > 3 else np.nan for x_ in xe_]); q_ = ~np.isnan(zt_); zT = np.interp(P[:, 0], xe_[q_], np.convolve(np.pad(zt_[q_], 1, mode='edge'), [0.25, 0.5, 0.25], mode='valid')) if q_.sum() > 3 else zF + 0.004
            s_ = (edge - O['fat']) / (0.0115 - O['fat']); zE = np.where(s_ < 0, zF + 0.12 * (edge - O['fat']), np.where(s_ < 1, zF + (np.maximum(zT, zF - 0.002) - zF) * s_ + 0.0007 * 4 * s_ * (1 - s_), 9.0)); ov = g_ - zE; k_ = 0.0010; ov = np.where(ov > k_, ov, np.where(ov > -k_, (ov + k_) ** 2 / (4 * k_), 0.0)) * (1 - smo((np.abs(u - 0.5) - 0.54) / 0.30))
            w_ = (1 - smo((edge - 0.0085) / 0.0055)) * (1 - smo((np.abs(P[:, 0] - xi) - 0.0215) / 0.0040)); Zs = np.where(up, Z0 * (1 - w_) + (g_ - ov - 0.0006 * smo((d_ - 0.0002) / 0.0006) - 0.16 * d_) * w_, Zs)
        base = np.where(inside, Z0, Zs) - back; tuv = O['tu'] * (1 - O['thin'] * np.clip(np.abs(P[:, 0] - xi) / 0.010, 0, 1) ** 2)
        rd = O['rim'] * (1 - smo(edge / 0.0011)) ** 1.5       # (the lid's own front edge is round)
        Z = np.where(inside, smax(zb, base - 0.0011 * tp, 0.0012), Z); Z = np.where(up, smax(base, zb + tuv * tp - rd * tp, 0.0012), Z); Z = np.where(lo, smax(base, zb + O['tl'] * tp - rd * tp * 0.8, 0.0012), Z)
        moved |= near & (np.abs(Z - Z0) > 1e-6)
    A = dict(A); A['pos'] = P.copy(); A['pos'][:, 2] = Z; return A, ix, dict(cut=rep, moved=int(moved.sum()), most=float((Z - Z0).max()), least=float((Z - Z0).min()), z0=Z0)
