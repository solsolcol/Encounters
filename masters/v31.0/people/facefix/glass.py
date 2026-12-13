# R71-R76 scratch: the skin round Desmond's frame made again, from the ORIGINAL paint, in every view:
#  LM  the lens openings (holes in the frame's silhouette): every skin pixel re-made (a robust smooth of its own paint, the
#      generator's pale lens streaks and dark rim marks rejected as outliers, plus real skin detail from his own cheek)
#  NM  the top of the nose under the bridge (3D: the pads' place): re-made from the skin round it plus nose skin detail
#  BM  a 2.4 mm band round the frame: only what is not skin (dark rim marks, grey or pale streaks) re-made
#  DM  the earlier regions (polys, darker than their ring), never on hair
# His eyes are found by their whites in every view and never touched (their triangles, in 3D). Each texel is painted from
# the view that sees it most squarely. Writes {out}-tex.png, {out}-changed.npy and per-view pictures for checking.
import numpy as np, json, sys, os
EX, EUP, EDN = 8, 12, 7
from PIL import Image, ImageDraw
from scipy import ndimage as nd
from scipy.sparse import lil_matrix
from scipy.sparse.linalg import spsolve
from numpy.lib.stride_tricks import sliding_window_view as swv

W, m, texin, out, polyp = sys.argv[1:6]
RES = 0.0002
P = np.fromfile(f'{W}/{m}-p0-P.f32', np.float32).reshape(-1, 3).astype(np.float64)
U = np.fromfile(f'{W}/{m}-p0-U.f32', np.float32).reshape(-1, 2).astype(np.float64)
I = np.fromfile(f'{W}/{m}-p0-I.u32', np.uint32).reshape(-1, 3).astype(np.int64)
frameF = np.load(f'{W}/{m}-frameF.npy'); sel = np.load(f'{W}/{m}-headsel.npy')
insel = np.zeros(len(I), bool); insel[sel] = True
tex0 = np.asarray(Image.open(texin).convert('RGB')).astype(np.float32); TH, TW = tex0.shape[:2]
POLYS = json.load(open(polyp)) if os.path.exists(polyp) else {}
A0, B0, C0 = P[I[:, 0]], P[I[:, 1]], P[I[:, 2]]; Cc = (A0 + B0 + C0) / 3
N = np.cross(B0 - A0, C0 - A0); N /= (np.linalg.norm(N, axis=1, keepdims=True) + 1e-30)
VIEWS = ['front', 'qleft', 'qright', 'left', 'right', 'down', 'downl', 'downr']
LW = np.array([0.299, 0.587, 0.114], np.float32)
rng = np.random.default_rng(53071)

def load(v, texs=None):
    texs = tex0 if texs is None else texs
    M = np.load(f'{W}/{m}-v-{v}-all.npz'); W_, H_ = int(M['W']), int(M['H'])
    T = np.full(H_ * W_, -1, np.int64); T[M['p']] = M['t']
    Z = np.full(H_ * W_, -9.0); Z[M['p']] = M['z']
    tx = np.clip((M['uv'][:, 0] * TW).astype(np.int64), 0, TW - 1); ty = np.clip((M['uv'][:, 1] * TH).astype(np.int64), 0, TH - 1)
    img = np.zeros((H_ * W_, 3), np.float32); img[M['p']] = texs[ty, tx]
    TX = np.full(H_ * W_, -1, np.int64); TX[M['p']] = ty * TW + tx
    return M, W_, H_, T.reshape(H_, W_), Z.reshape(H_, W_), img.reshape(H_, W_, 3), TX.reshape(H_, W_)

def chroma(im): return im.max(2) - im.min(2)

def robust_smooth(im, valid, k=4, win=7, rej_L=9.0, rej_C=14.0, sig=2.0):
    """a smooth estimate of im from its valid pixels, outliers rejected: a nan-median on a k-times smaller grid, again on
    the inliers, holes filled from the nearest, then back to full size"""
    H_, W_ = valid.shape; h, w = (H_ + k - 1) // k, (W_ + k - 1) // k
    pad = np.zeros((h * k, w * k, 3), np.float32); pv = np.zeros((h * k, w * k), bool); pad[:H_, :W_] = im; pv[:H_, :W_] = valid
    blk = pad.reshape(h, k, w, k, 3).transpose(0, 2, 1, 3, 4).reshape(h, w, k * k, 3); bv = pv.reshape(h, k, w, k).transpose(0, 2, 1, 3).reshape(h, w, k * k)
    blk = np.where(bv[..., None], blk, np.nan)
    with np.errstate(all='ignore'):
        small = np.nanmedian(blk, axis=2)
        def nmed(a, wn):
            r = wn // 2; ap = np.pad(a, ((r, r), (r, r), (0, 0)), constant_values=np.nan)
            return np.nanmedian(swv(ap, (wn, wn), axis=(0, 1)).reshape(a.shape[0], a.shape[1], 3, -1), axis=3)
        med1 = nmed(small, win)
        Ls = small @ LW; Lm = med1 @ LW; Cs = np.nanmax(small, 2) - np.nanmin(small, 2); Cm = np.nanmax(med1, 2) - np.nanmin(med1, 2)
        inl = (np.abs(Ls - Lm) < rej_L) & (np.abs(Cs - Cm) < rej_C)
        small2 = np.where(inl[..., None], small, np.nan)
        med2 = nmed(small2, win + 2)
    bad = np.isnan(med2).any(2)
    if bad.all(): return None
    _, (iy, ix) = nd.distance_transform_edt(bad, return_indices=True); med2 = med2[iy, ix]
    big = nd.zoom(med2, (k, k, 1), order=1)[:H_, :W_]
    return nd.gaussian_filter(big, sigma=(sig, sig, 0))

def laplace(im, unk, block, fallback):
    """membrane fill of unk from its neighbours that are neither unk nor block (a blocked or bg neighbour is no neighbour);
    a piece of unk touching no known pixel takes the fallback picture"""
    H_, W_ = unk.shape; out_ = im.copy()
    known = ~unk & ~block
    touch = unk & nd.binary_dilation(known)
    lab, nl = nd.label(unk)
    if nl:
        ok = np.zeros(nl + 1, bool); ok[np.unique(lab[touch])] = True; ok[0] = False
        orphan = unk & ~ok[lab]
        out_[orphan] = fallback[orphan]
        unk = unk & ok[lab]
    ys, xs = np.nonzero(unk); n = len(ys)
    if not n: return out_
    idx = -np.ones((H_, W_), np.int64); idx[ys, xs] = np.arange(n)
    A = lil_matrix((n, n)); bR = np.zeros((n, 3))
    for k in range(n):
        y, x = ys[k], xs[k]; deg = 0
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            yy, xx = y + dy, x + dx
            if yy < 0 or yy >= H_ or xx < 0 or xx >= W_ or block[yy, xx]: continue
            deg += 1
            if unk[yy, xx]: A[k, idx[yy, xx]] = -1
            else: bR[k] += im[yy, xx]
        if deg == 0: A[k, k] = 1.0; bR[k] = 0
        else: A[k, k] = deg
    A = A.tocsr(); sol = np.stack([spsolve(A, bR[:, c]) for c in range(3)], 1)
    assert np.isfinite(sol).all(), 'laplace: not finite'
    out_[ys, xs] = sol
    return out_

def detail(img, targ, dv, sigma=4.0, tile=24, stride=12):
    """real skin detail for the targ pixels: tiles of the high-pass of donor pixels (dv), each from a random place near it"""
    H_, W_ = targ.shape
    hp = img - nd.gaussian_filter(img, sigma=(sigma, sigma, 0))
    bad = (~dv).astype(np.int32); ii = np.pad(bad.cumsum(0).cumsum(1), ((1, 0), (1, 0)))
    def clean_at(y, x): return 0 <= y and 0 <= x and y + tile <= H_ and x + tile <= W_ and (ii[y + tile, x + tile] - ii[y, x + tile] - ii[y + tile, x] + ii[y, x]) == 0
    wy = np.hanning(tile + 2)[1:-1]; w2 = np.outer(wy, wy).astype(np.float32)
    acc = np.zeros((H_, W_, 3), np.float32); wacc = np.zeros((H_, W_), np.float32)
    ys, xs = np.nonzero(targ)
    if not len(ys): return acc
    y0s = np.arange(max(ys.min() - tile, 0), min(ys.max() + 1, H_ - tile), stride); x0s = np.arange(max(xs.min() - tile, 0), min(xs.max() + 1, W_ - tile), stride)
    miss = 0
    for y0 in y0s:
        for x0 in x0s:
            if not targ[y0:y0 + tile, x0:x0 + tile].any(): continue
            got = None
            for r in (40, 70, 110, 160, 230, 320):
                for _ in range(40):
                    a = rng.uniform(0, 2 * np.pi); rr = rng.uniform(r * 0.5, r)
                    sy, sx = int(y0 + rr * np.sin(a)), int(x0 + rr * np.cos(a))
                    if clean_at(sy, sx): got = (sy, sx); break
                if got: break
            if not got: miss += 1; continue
            sy, sx = got
            acc[y0:y0 + tile, x0:x0 + tile] += hp[sy:sy + tile, sx:sx + tile] * w2[..., None]; wacc[y0:y0 + tile, x0:x0 + tile] += w2
    hf = acc / np.maximum(wacc, 1e-6)[..., None]
    # where few tiles reached (an edge), fade the detail out rather than leave a seam of half-weight
    hf *= np.clip(wacc / 0.25, 0, 1)[..., None]
    return hf, miss

# ---- pass 1: his eyes, from the front view (their whites inside the two lens openings), as ellipses in world space; any
# point whose front projection falls inside one (and lies on the face, z > 3 cm) is his eye and is never painted
M, W_, H_, T, Z, img, _ = load('front'); bg = T < 0; FP = np.zeros_like(bg); FP[~bg] = frameF[T[~bg]]; SK = ~bg & ~FP
L = img @ LW; Ch = chroma(img)
holes = nd.binary_fill_holes(FP) & SK
lab, n = nd.label(holes); sizes = np.array(nd.sum(np.ones_like(lab), lab, index=np.arange(1, n + 1)))
lens = np.isin(lab, [int(i) + 1 for i in np.argsort(-sizes)[:2]])
S = lens & (Ch < 36) & (L > 92)
sl, sn = nd.label(S); boxes = []
for i, obj in enumerate(nd.find_objects(sl)):
    if obj is None or (sl[obj] == i + 1).sum() < 20: continue
    boxes.append([int(obj[1].start), int(obj[0].start), int(obj[1].stop), int(obj[0].stop)])
merged = True
while merged:
    merged = False
    for a in range(len(boxes)):
        for b in range(a + 1, len(boxes)):
            A_, B_ = boxes[a], boxes[b]
            if A_[0] - 60 <= B_[2] and B_[0] - 60 <= A_[2] and A_[1] - 25 <= B_[3] and B_[1] - 25 <= A_[3]:
                boxes[a] = [min(A_[0], B_[0]), min(A_[1], B_[1]), max(A_[2], B_[2]), max(A_[3], B_[3])]; boxes.pop(b); merged = True; break
        if merged: break
X0f, Y1f = float(M['X0']), float(M['Y1'])
if os.environ.get('EYEBOXES'):   # the eye openings measured by hand in the front view (x0,y0,x1,y1;...)
    boxes = [[int(q) for q in b.split(',')] for b in os.environ['EYEBOXES'].split(';')]
EYES = []
for x0, y0, x1, y1 in boxes:
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    EYES.append((X0f + (cx + 0.5) * RES, Y1f - (cy + 0.5) * RES, ((x1 - x0) / 2 + EX) * RES, ((y1 - y0) / 2 + EUP) * RES, ((y1 - y0) / 2 + EDN) * RES))
# his brows (and any hair above the frame): dark pixels within 28 mm above the frame's top in each column, as blobs
topF = np.full(W_, -1)
cols = np.where(FP.any(0))[0]; topF[cols] = np.argmax(FP[:, cols], axis=0)
gyy = np.arange(H_)[:, None]
above = (topF[None, :] >= 0) & (gyy < topF[None, :] - 12) & (gyy > topF[None, :] - 140)
BR = SK & above & (L < 118)
BR = nd.binary_opening(nd.binary_closing(BR, iterations=3), iterations=2)
bl, bn = nd.label(BR); bs = np.array(nd.sum(np.ones_like(bl), bl, index=np.arange(1, bn + 1))) if bn else np.array([])
cen = nd.center_of_mass(np.ones_like(bl), bl, index=np.arange(1, bn + 1)) if bn else []
keepb = [i + 1 for i, s_ in enumerate(bs) if s_ > 800 and abs(X0f + (cen[i][1] + 0.5) * RES) > 0.012]
BROWF = nd.binary_dilation(np.isin(bl, keepb), iterations=5)
Image.fromarray((BROWF * 255).astype(np.uint8)).save(f'{out}-browmask.png')
def brow3d(Xw):
    px = np.round((Xw[:, 0] - X0f) / RES - 0.5).astype(int); py = np.round((Y1f - Xw[:, 1]) / RES - 0.5).astype(int)
    ok = (px >= 0) & (px < W_) & (py >= 0) & (py < H_) & (Xw[:, 2] > 0.03)
    r = np.zeros(len(Xw), bool); r[ok] = BROWF[py[ok], px[ok]]
    return r
def eye3d(Xw):
    e = np.zeros(len(Xw), bool)
    for cx, cy, rx, ru, rd in EYES:
        ry = np.where(Xw[:, 1] >= cy, ru, rd)
        e |= (((Xw[:, 0] - cx) / rx) ** 2 + ((Xw[:, 1] - cy) / ry) ** 2 <= 1.0) & (Xw[:, 2] > 0.03)
    return e
def world(M, W_, H_, T, Z):
    """each pixel's point on the head, in world space"""
    gy, gx = np.mgrid[:H_, :W_]
    Vx = float(M['X0']) + (gx + 0.5) * RES; Vy = float(M['Y1']) - (gy + 0.5) * RES
    V = np.stack([Vx, Vy, Z], -1).reshape(-1, 3)
    return (V @ M['R']).reshape(H_, W_, 3)   # R is orthonormal: world = R^T v, i.e. v @ R
def nose3d(Xw): return (np.abs(Xw[..., 0]) < 0.016) & (Xw[..., 1] > 1.536) & (Xw[..., 1] < 1.574) & (Xw[..., 2] > 0.07)
print(json.dumps(dict(eyes=boxes)), flush=True)

# ---- pass 2: the views in turn. Each re-makes what it sees, paints the texels it sees best of the views still to come, and
# continues from the skin the views before it finished (their texels are known there, never re-made): no seam between them
FAC = np.stack([(N @ np.load(f'{W}/{m}-v-{v}-all.npz')['R'].T)[:, 2] for v in VIEWS], 1)
tex = tex0.copy(); done = np.zeros(TH * TW, bool); report = {}
def stage(SV, fac_cols):
    global fall_i, fall_c, fall_f
    fall_i, fall_c, fall_f = [], [], []
    FACs = FAC[:, fac_cols]
    for k, v in enumerate(SV):
        M, W_, H_, T, Z, img, TX = load(v, tex); bg = T < 0; FP = np.zeros_like(bg); FP[~bg] = frameF[T[~bg]]; SK = ~bg & ~FP
        DONEp = np.zeros_like(bg); DONEp[~bg] = done[TX[~bg]]
        Xw = world(M, W_, H_, T, Z)
        PTp = np.zeros_like(bg); PTp[~bg] = eye3d(Xw[~bg]) | brow3d(Xw[~bg])
        NTp = nose3d(Xw) & ~bg
        L = img @ LW; Ch = chroma(img)
        holes = nd.binary_fill_holes(FP) & SK
        lab, n = nd.label(holes); sizes = np.array(nd.sum(np.ones_like(lab), lab, index=np.arange(1, n + 1))) if n else np.array([])
        order = np.argsort(-sizes) if n else []
        keepn = 2 if v == 'front' else (1 if v in ('qleft', 'qright') else 0)
        lensids = [int(i) + 1 for i in list(order)[:keepn] if sizes[i] > 1500]
        LM = np.isin(lab, lensids) & ~PTp & ~NTp
        NM = NTp & SK & ~PTp
        near25 = nd.binary_dilation(FP, iterations=25)
        clean_anchor = SK & ~PTp & ~LM & ~NM & ~near25
        LFb = robust_smooth(img, clean_anchor, k=4, win=11)
        LFbL = LFb @ LW; LFbC = chroma(LFb)
        skinlike = (LFbL > 108) & (LFbC > 38)
        band = near25 & SK & ~PTp & ~LM & ~NM
        E6 = nd.binary_dilation(FP, iterations=6) & band & skinlike
        dL = L - LFbL; dC = Ch - LFbC
        outl = (dL < -14) | (dC < -16) | ((dL > 8) & (dC < -6))
        BM = (nd.binary_dilation(outl & band & skinlike, iterations=2) & band & skinlike) | E6
        # the earlier regions: darker than their ring, never on hair
        DM = np.zeros_like(bg)
        for name, Rg in POLYS.get(v, {}).items():
            if name.startswith('PAD') or Rg.get('all'): continue
            pm = Image.new('L', (W_, H_), 0); ImageDraw.Draw(pm).polygon([tuple(p) for p in Rg['pts']], fill=1); pm = np.asarray(pm).astype(bool)
            ring = nd.binary_dilation(pm, iterations=7) & ~nd.binary_dilation(pm, iterations=2) & SK
            rl = L[ring]; med = float(np.median(rl[rl > 70])) if (rl > 70).any() else float(np.median(rl))
            core = pm & SK & (L < med - Rg['core']); fr = pm & SK & (L < med - Rg['fringe']); grow = core.copy()
            for _ in range(3): grow = (nd.binary_dilation(grow) & fr) | grow
            DM |= grow & skinlike & ~PTp & ~LM & ~NM
        TGall = LM | NM | BM | DM
        TG = TGall & ~DONEp
        if v.startswith('down'):   # (from above: between the hinges as the level views; out at the temples only PALE marks near the
            # frame (the old printed arm's highlight on the skin), never anything dark, so never his hair: build 41 painted skin into it)
            hairy = nd.uniform_filter((L < 90).astype(np.float32), size=21) > 0.04   # any hair round it: never
            near12 = nd.binary_dilation(FP, iterations=12)
            pale = nd.binary_dilation(((dL > 5) & (dC < -6)) | ((dC < -16) & (dL > -4)), iterations=2) & band & near12 & skinlike & (L > 100) & ~hairy
            TG &= (np.abs(Xw[..., 0]) < 0.045) | pale
        # low frequency: the lens openings from their own paint (outliers out); the rest from the skin round them
        res = img.copy()
        if (LM & TG).any():
            LFl = robust_smooth(img, LM, k=4, win=7, rej_L=8.0, rej_C=12.0, sig=2.5)
            res[LM & TG] = LFl[LM & TG]
        UNK = (NM | BM | DM) & TG
        if UNK.any():
            lap = laplace(res, UNK, bg | FP | PTp, LFb)
            res[UNK] = lap[UNK]
        # detail from clean skin of the same view
        dist = nd.distance_transform_edt(~(FP | bg | PTp | TGall))
        DV = SK & ~PTp & ~TGall & ~DONEp & (dist > 14) & skinlike & (np.abs(L - LFbL) < 18)
        hf, miss = detail(img, TG, DV)
        res[TG] = res[TG] + hf[TG]
        res = np.clip(res, 0, 255)
        o = img.copy()
        for mk, col in ((LM, (0, 255, 255)), (NM, (0, 255, 0)), (BM, (255, 255, 0)), (DM, (255, 128, 0)), (PTp, (255, 0, 0))):
            o[mk] = o[mk] * 0.45 + np.array(col, np.float32) * 0.55
        Image.fromarray(np.clip(o, 0, 255).astype(np.uint8)).save(f'{out}-{v}-masks.png')
        Image.fromarray(res.astype(np.uint8)).save(f'{out}-{v}-res.png')
        # candidates: texels of skin triangles at a TG pixel of this view, visible there, with the triangle's facing
        TGd = TG
        samp = res.copy(); _, (iy, ix) = nd.distance_transform_edt(~TG, return_indices=True); samp[~TG] = res[iy[~TG], ix[~TG]]
        R = M['R']; X0, Y1 = float(M['X0']), float(M['Y1'])
        A3, B3, C3 = A0 @ R.T, B0 @ R.T, C0 @ R.T; fac = N @ R.T
        tris = np.unique(T[TG]); tris = tris[(tris >= 0) & ~frameF[tris] & insel[tris]]
        nt = nv = nf = 0
        for t in tris:
            f = fac[t, 2]
            if f < 0.03: continue
            best = (k == len(SV) - 1) or f >= FACs[t, k + 1:].max() - 0.02
            a, b, c = A3[t], B3[t], C3[t]
            ua, ub, uc = U[I[t, 0]] * [TW, TH], U[I[t, 1]] * [TW, TH], U[I[t, 2]] * [TW, TH]
            us = np.array([ua[0], ub[0], uc[0]]) - 0.5; vs = np.array([ua[1], ub[1], uc[1]]) - 0.5
            i0, i1 = max(int(np.floor(us.min())), 0), min(int(np.ceil(us.max())), TW - 1); j0, j1 = max(int(np.floor(vs.min())), 0), min(int(np.ceil(vs.max())), TH - 1)
            gi, gj = np.meshgrid(np.arange(i0, i1 + 1), np.arange(j0, j1 + 1)); gi = gi.ravel(); gj = gj.ravel()
            d = (vs[1] - vs[2]) * (us[0] - us[2]) + (us[2] - us[1]) * (vs[0] - vs[2])
            if abs(d) < 1e-12: continue
            l0 = ((vs[1] - vs[2]) * (gi - us[2]) + (us[2] - us[1]) * (gj - vs[2])) / d; l1 = ((vs[2] - vs[0]) * (gi - us[2]) + (us[0] - us[2]) * (gj - vs[2])) / d; l2 = 1 - l0 - l1
            ins = (l0 >= -0.05) & (l1 >= -0.05) & (l2 >= -0.05)
            if not ins.any(): continue
            gi, gj, l0, l1, l2 = gi[ins], gj[ins], l0[ins], l1[ins], l2[ins]
            X = l0[:, None] * a + l1[:, None] * b + l2[:, None] * c
            fx = (X[:, 0] - X0) / RES - 0.5; fy = (Y1 - X[:, 1]) / RES - 0.5
            rx = np.clip(np.round(fx).astype(int), 0, W_ - 1); ry = np.clip(np.round(fy).astype(int), 0, H_ - 1)
            on = TGd[ry, rx] & (X[:, 2] >= Z[ry, rx] - 0.0015)
            on &= ~eye3d(l0[:, None] * A0[t] + l1[:, None] * B0[t] + l2[:, None] * C0[t])
            if not on.any(): continue
            x0f = np.clip(np.floor(fx[on]).astype(int), 0, W_ - 2); y0f = np.clip(np.floor(fy[on]).astype(int), 0, H_ - 2)
            ax = np.clip(fx[on] - x0f, 0, 1)[:, None]; ay = np.clip(fy[on] - y0f, 0, 1)[:, None]
            col = samp[y0f, x0f] * (1 - ax) * (1 - ay) + samp[y0f, x0f + 1] * ax * (1 - ay) + samp[y0f + 1, x0f] * (1 - ax) * ay + samp[y0f + 1, x0f + 1] * ax * ay
            ti = gj[on] * TW + gi[on]
            if best:
                tex.reshape(-1, 3)[ti] = col; done[ti] = True; nt += 1; nv += int(on.sum())
            else:
                fall_i.append(ti); fall_c.append(col.astype(np.float32)); fall_f.append(np.full(len(ti), f, np.float32)); nf += int(on.sum())
        report[v] = dict(LM=int(LM.sum()), NM=int(NM.sum()), BM=int(BM.sum()), DM=int(DM.sum()), todo=int(TG.sum()), donor=int(DV.sum()), tilemiss=int(miss), tris=nt, texels=nv, later=nf)
        print(v, json.dumps(report[v]), flush=True)

    # ---- a texel left to a later view that never painted it (hidden there): its best candidate
    nfb = 0
    if fall_i:
        ci = np.concatenate(fall_i); cc = np.concatenate(fall_c); cf = np.concatenate(fall_f)
        keep = ~done[ci]; ci, cc, cf = ci[keep], cc[keep], cf[keep]
        o = np.lexsort((-cf, ci)); ci, cc = ci[o], cc[o]; first = np.r_[True, ci[1:] != ci[:-1]] if len(ci) else np.zeros(0, bool)
        ci, cc = ci[first], cc[first]
        tex.reshape(-1, 3)[ci] = cc; done[ci] = True; nfb = int(len(ci))
    report['fallback ' + SV[0]] = nfb

# (R76) the level views first, their leftovers finished; only then the views from above, for what no level view sees
LEVEL = [v for v in VIEWS if not v.startswith('down')]; ABOVE = [v for v in VIEWS if v.startswith('down')]
stage(LEVEL, [VIEWS.index(v) for v in LEVEL])
if ABOVE: stage(ABOVE, [VIEWS.index(v) for v in ABOVE])
changed = done.reshape(TH, TW)
ci = np.nonzero(done)[0]
# gutters: an uncovered texel whose nearest covered texel was repainted takes its new colour
ys2, xs2 = np.nonzero(changed); bb = (max(ys2.min() - 8, 0), min(ys2.max() + 9, TH), max(xs2.min() - 8, 0), min(xs2.max() + 9, TW))
cov = np.zeros((TH, TW), bool); Ui = U * [TW, TH]
uvmin = np.minimum(np.minimum(Ui[I[:, 0]], Ui[I[:, 1]]), Ui[I[:, 2]]); uvmax = np.maximum(np.maximum(Ui[I[:, 0]], Ui[I[:, 1]]), Ui[I[:, 2]])
near = np.where((uvmax[:, 0] >= bb[2] - 1) & (uvmin[:, 0] <= bb[3] + 1) & (uvmax[:, 1] >= bb[0] - 1) & (uvmin[:, 1] <= bb[1] + 1))[0]
for t in near:
    us = np.array([Ui[I[t, 0], 0], Ui[I[t, 1], 0], Ui[I[t, 2], 0]]) - 0.5; vs = np.array([Ui[I[t, 0], 1], Ui[I[t, 1], 1], Ui[I[t, 2], 1]]) - 0.5
    i0, i1 = max(int(np.floor(us.min())), 0), min(int(np.ceil(us.max())), TW - 1); j0, j1 = max(int(np.floor(vs.min())), 0), min(int(np.ceil(vs.max())), TH - 1)
    gi, gj = np.meshgrid(np.arange(i0, i1 + 1), np.arange(j0, j1 + 1)); gi = gi.ravel(); gj = gj.ravel()
    d = (vs[1] - vs[2]) * (us[0] - us[2]) + (us[2] - us[1]) * (vs[0] - vs[2])
    if abs(d) < 1e-12: continue
    l0 = ((vs[1] - vs[2]) * (gi - us[2]) + (us[2] - us[1]) * (gj - vs[2])) / d; l1 = ((vs[2] - vs[0]) * (gi - us[2]) + (us[0] - us[2]) * (gj - vs[2])) / d; l2 = 1 - l0 - l1
    ins = (l0 >= -0.05) & (l1 >= -0.05) & (l2 >= -0.05); cov[gj[ins], gi[ins]] = True
sub = cov[bb[0]:bb[1], bb[2]:bb[3]]; dist, (iy, ix) = nd.distance_transform_edt(~sub, return_indices=True); ch = changed[bb[0]:bb[1], bb[2]:bb[3]]
gut = (~sub) & (dist <= 4) & ch[iy, ix]; gy, gx = np.nonzero(gut)
tex[bb[0] + gy, bb[2] + gx] = tex[bb[0] + iy[gy, gx], bb[2] + ix[gy, gx]]; changed[bb[0] + gy, bb[2] + gx] = True
new = np.clip(np.round(tex), 0, 255).astype(np.uint8); Image.fromarray(new).save(f'{out}-tex.png'); np.save(f'{out}-changed.npy', changed)
diff = np.abs(new.astype(int) - tex0.astype(int)).max(2)
report['texels'] = int(len(ci)); report['gutter'] = int(len(gy)); report['differing'] = int((diff > 0).sum()); report['all inside'] = bool(((diff > 0) & ~changed).sum() == 0)
print(json.dumps(report))
