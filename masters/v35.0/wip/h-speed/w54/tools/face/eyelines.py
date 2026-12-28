# tools/face/eyelines.py · THE PAINTED EYE'S OWN EDGES, READ ON THE PAINT AS IT WAS DELIVERED (F-CAST, 24 Dec 2026, for the "as delivered" way of the face recipe).
#   The standard recipe looks for the upper edge on a copy of the sheet whose lids were painted clean down to 1.1 mm under the face tool's line, so on everybody the edge came out at that line less 1.1 mm: right
#   for an eye the recipe then raises, wrong for an eye that stays as it is: on Uncle Benny, Auntie Rose and Jason, whose eyes a smile narrows, the lid's edge and its lashes stood across the middle of the iris.
#   Here nothing is painted first. Beside the iris the white tells the truth: where it begins under the lid and where it ends on the lower one, column by column, against the face tool's own two curves; the
#   difference, a straight line across the eye, is carried over the iris, where lash line and iris are one dark and nothing can be read. Over the edge the painted lash line's own height is measured (`band`): it is
#   the shade that goes down with the lid.   edges(paint straight on, its rect, the eye) -> xs, R, B, xa, xb, band, words
import numpy as np
from scipy.ndimage import gaussian_filter, median_filter, gaussian_filter1d
def curve(q, x):                                       # the tool's nine points as one even line
    a = q[0]; t = lambda v: 2 * (v - a[0]) / (a[-1] - a[0]) - 1; w = np.ones(len(a)); w[[0, -1]] = 3; c = np.polyfit(t(a), q[1], 4, w=w); return np.polyval(c, np.clip(t(np.asarray(x, float)), -1.0, 1.0))
smo_ = lambda u: u * u * (3 - 2 * u)
def line(x, d, hw, lo, hi, dflt, ridge=6.0):           # a robust straight line through what was read (few readings, or on one side only: nearly level)
    if len(x) < 6: return lambda v: np.full(np.shape(v), dflt), 0
    u = x / hw; w = np.ones(len(x)); c = np.array([np.median(d), 0.0])
    for _ in range(40): A = np.stack([np.ones(len(u)), u], 1); M = (A * w[:, None]).T @ A + np.diag([0, ridge]); c = np.linalg.solve(M, (A * w[:, None]).T @ d); r = np.abs(d - A @ c); w = 1 / np.maximum(r / 0.0002, 1)
    return lambda v: np.clip(c[0] + c[1] * np.asarray(v, float) / hw, lo, hi), len(x)
def edges(im, rect, E):
    H, W = im.shape[:2]; K = W / (rect[1] - rect[0]); I = gaussian_filter(im, (0.00008 * K, 0.00008 * K, 0)); X = rect[0] + (np.arange(W) + 0.5) / K; Y = rect[3] - (np.arange(H) + 0.5) / K; mm = 0.001; x0, x1 = E['x0'], E['x1']; xc, hw = (x0 + x1) / 2, (x1 - x0) / 2; xi, yi, ir = E['xi'], E['yi'], E['ir']
    U, L = curve(E['U'], X), curve(E['L'], X); mx = I.max(2); sat = (mx - I.min(2)) / np.maximum(mx, 1e-4); Yg = Y[:, None]; inx = (X > x0) & (X < x1)
    ref = (Yg < (L - 4 * mm)[None]) & (Yg > (L - 7 * mm)[None]) & inx[None]; m0, s0 = float(np.median(mx[ref])), float(np.median(sat[ref]))      # the person's own skin under the eye
    pale = (sat < 0.72 * s0) & (mx > 0.55 * m0); dark = mx < 0.60 * m0; eye = pale | dark
    zone = (Yg > (L - 1.0 * mm)[None]) & (Yg < (U + 3.0 * mm)[None]); white = median_filter((pale & zone).astype(np.uint8), 5) > 0
    ux, ud, lx, ld = [], [], [], []; step = max(1, int(0.00015 * K))
    for i in np.where(inx)[0][::step]:
        x = X[i]
        if abs(x - xi) > 0.95 * ir and x0 + 1.2 * mm < x < x1 - 1.2 * mm:          # beside the iris: the longest run of white in this column
            r = np.flatnonzero(np.diff(np.r_[0, white[:, i].astype(int), 0])); a, b = r[::2], r[1::2]
            if len(a):
                k = int(np.argmax(b - a)); n = (b[k] - a[k]) / K
                if n > 0.8 * mm and Y[a[k]] > yi - 0.0045: ux.append(x - xc); ud.append(Y[a[k]] - U[i]); lx.append(x - xc); ld.append(Y[b[k] - 1] - L[i])
        elif abs(x - xi) < 0.75 * ir:                  # under the iris: down from its middle while it is still eye
            j = int((rect[3] - yi) * K); e = median_filter(eye[:, i].astype(np.uint8), 5); q = np.flatnonzero(e[j:] == 0)
            if len(q): lx.append(x - xc); ld.append(Y[min(j + q[0], H - 1)] - L[i])
    ux, ud, lx, ld = (np.array(v) for v in (ux, ud, lx, ld)); k = (ud > -1.4 * mm) & (ud < 3.0 * mm) if len(ud) else []; ux, ud = (ux[k], ud[k]) if len(ud) else (ux, ud); k = (ld > -1.4 * mm) & (ld < 2.6 * mm) if len(ld) else []; lx, ld = (lx[k], ld[k]) if len(ld) else (lx, ld)
    fu, nu = line(ux, ud, hw, -1.2 * mm, 2.6 * mm, 0.0); fl, nl = line(lx, ld, hw, -0.25 * mm, 2.2 * mm, 0.0002)
    # the dark over the edge: up from inside the eye while it is not skin; and never an edge above that
    T = np.full(W, np.nan); T2 = np.full(W, np.nan)
    for i in np.where((X > x0 + 0.4 * mm) & (X < x1 - 0.4 * mm))[0]:
        y0 = U[i] + float(fu(X[i] - xc)) - 0.5 * mm; j = int(np.clip((rect[3] - y0) * K, 0, H - 1)); d = (mx[:j, i] < 0.66 * m0) | pale[:j, i]; q = np.flatnonzero(~(median_filter(d.astype(np.uint8), 5) > 0)); T[i] = Y[q[-1]] if len(q) else np.nan; q = np.flatnonzero(~(median_filter((mx[:j, i] < 0.42 * m0).astype(np.uint8), 5) > 0)); T2[i] = Y[q[-1]] if len(q) else np.nan
    ok = ~np.isnan(T); T = np.interp(X, X[ok], T[ok]) if ok.sum() > 20 else U + 0.6 * mm; T = median_filter(T, max(3, int(0.0016 * K) | 1), mode='nearest'); T2 = np.where(np.isnan(T2), T, T2); T2 = median_filter(T2, max(3, int(0.0016 * K) | 1), mode='nearest')
    xa, xb = x0 + 0.3 * mm, x1 - 0.3 * mm; xs = np.linspace(xa, xb, 61); R = curve(E['U'], xs) + fu(xs - xc); B = curve(E['L'], xs) + fl(xs - xc); T_ = np.interp(xs, X, T); mid = np.abs(xs - xi) < 1.1 * ir
    over = np.maximum(R - (T_ - 0.25 * mm), 0); R = R - gaussian_filter1d(np.where(mid, over, 0), 4) * (over[mid].mean() > 0.1 * mm if mid.any() else 0)
    # over the iris the edge was carried across; the dark over it there is the iris's own top and the lash line together: the lash line is as high as beside it, the rest is eye
    raw = np.clip(T_ - R, 0, 3.0 * mm); sd = (np.abs(xs - xi) > 1.15 * ir) & (np.abs(xs - xi) < 1.15 * ir + 4.0 * mm); hs_ = float(np.median(raw[sd])) if sd.any() else 0.9 * mm; more = gaussian_filter1d(np.where(np.abs(xs - xi) < 1.15 * ir, np.clip(np.minimum(raw - hs_, np.interp(xs, X, T2) - R - 0.3 * mm), 0, 1.0 * mm), 0), 2.5); R = R + more      # (and only through what is as dark as an iris all the way: Lily has a strip of brown skin between her iris and her lash line, and there the edge stays where it was carried)
    g = np.minimum(np.minimum(xs - xa, xb - xs) / (3.0 * mm), 1); need = (0.5 + 1.0 * g) * mm; c_ = (R + B) / 2; thin = R - B < need; R = np.where(thin, c_ + need / 2, R); B = np.where(thin, c_ - need / 2, B); R, B = gaussian_filter1d(R, 1.2, mode='nearest'), gaussian_filter1d(B, 1.2, mode='nearest')
    band = np.clip(T_ - R, 0, 2.6 * mm); band = np.where(np.abs(xs - xi) < 1.15 * ir, np.minimum(band, hs_ + 0.1 * mm), band); band = gaussian_filter1d(median_filter(band, 7, mode='nearest'), 2, mode='nearest') * np.clip(np.minimum(xs - xa, xb - xs) / (1.5 * mm), 0, 1)
    say = 'the eye read on its own paint: the upper edge %+.2f mm from the tool\'s line at its middle (%d readings of the white), the lower %+.2f (%d); %.1f mm high, %.1f wide; the painted lash line over it %.1f mm' % (float(np.interp(xi, xs, R) - curve(E['U'], [xi])[0]) * 1000, nu, float(np.interp(xi, xs, B) - curve(E['L'], [xi])[0]) * 1000, nl, float((R - B).max()) * 1000, (xb - xa) * 1000, float(np.median(band[8:-8])) * 1000)
    return xs, R, B, xa, xb, band, say
