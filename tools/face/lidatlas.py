# tools/face/lidatlas.py · THE CLOSED LID AS PAINT ON THE FACE'S OWN SKIN (22 Dec 2026, Chad, R128 to R135 of docs/V33.0-E5C5-PLAN.md;
# the method and its sources: docs/research/V33.0-EYELIDS.md).
#
#   lidatlas.py <dump .npz of facerig.py (LIDDUMP)> <the skin's sheet .png> <out: paint .png> <out: data .png> [<preview .png>]
#
# A generated body's eye is paint on one surface: there is no lid skin to pull down, and a lid laid over it as a piece of its own is
# seen as a piece (its edge, its ends, its own light). So nothing is laid over the face. The skin's own shader repaints the skin:
#
#   the PAINT sheet (colour, sRGB)   rows 0..PH:  the face round both eyes with the eyes closed, seen straight on: the eye's opening and
#                                                 the fold over it filled with the skin's own colours carried in from round them (a
#                                                 membrane: it meets the paint round it exactly, so it has no edge). Alpha: where it is laid.
#                                    then 8 rows: the colour of the lid's own skin just over the lashes, column by column (what first
#                                                 shows as a lid comes down is that skin, still in the brow's shade)
#                                    then SH rows: the lashes: hairs drawn root to tip, inner corner to outer, in the alpha
#   the DATA sheet (numbers, linear) R: how far down the eye a place is (0 on the open lid's edge, 1 where the lids meet; stored v/2 + 1/4)
#                                    G: how far the lid travels at that column (mm / 16)   B: across the eye, 0 at the nose's corner, 1 at the ear's
#                                    A: where the painted shade round the eyes may be lifted: skin, never a brow's hair nor the open eye itself
#
# Both cover ONE flat rectangle of the face (the dump's `rect`, metres in the tool's frame); a place on the skin finds itself in them
# by where it is, straight on. The game's shader (masters/v33.0/parts/c_cast.js lidHook) lays the paint down to the lid's edge for the
# blink it is told, and draws the lashes on that edge. `composite()` below is that shader, line for line: the preview IS what the game draws
# straight on, without its light.
import sys, numpy as np
from PIL import Image, ImageDraw
import scipy.sparse as sp
from scipy.sparse.linalg import spsolve
from scipy.ndimage import gaussian_filter, gaussian_filter1d, median_filter, grey_closing, maximum_filter
PW, PH, SH, DW, DH, CB = 1024, 320, 160, 512, 160, 32   # the paint's rectangle; the lashes' strip; the data's rectangle; a band for the lashes' own cards (facerig.py)
TH = PH + 8 + SH + CB; LAYOUT = [PH / TH, (PH + 4) / TH, (PH + 8) / TH, SH / TH]      # the paint sheet's rows, as the game's shader is told them (the file's own `lid` extras)
LIDSKIN = 0.6                                           # how much of a closed lid's colour is the clean skin's own (the rest drawn in from round the eye)
LIDFADE = 0.0040                                        # over how many metres the lid's paint runs out into the skin over it (at 2.6 mm a lid lighter than his brow's underside showed its outline)
LASH_UP, LASH_DN = 0.0022, 0.0062                      # a lash seen from in front with the eye open (it stands toward the viewer: short); and hanging, the eye shut
smo = lambda x: (lambda t: t * t * (3 - 2 * t))(np.clip(x, 0, 1))
def flat(D, T, W, H):                                  # the face's paint round the eyes, straight on: W x H over the dump's rect (row 0 at the top); and the skin's own height there (its foremost point at each place). T None: the heights alone
    pos, uv, ix, front = D['pos'], D['uv'], D['ix'], D['front']; X0, X1, Y0, Y1 = D['rect']; th, tw = T.shape[:2] if T is not None else (1, 1); kx, ky = W / (X1 - X0), H / (Y1 - Y0)
    tri = ix[front[ix].all(1)]; c = pos[tri].mean(1); tri = tri[(c[:, 0] > X0 - 0.003) & (c[:, 0] < X1 + 0.003) & (c[:, 1] > Y0 - 0.003) & (c[:, 1] < Y1 + 0.003)]
    img = np.zeros((H, W, 3), np.float32); zb = np.full((H, W), -9.0, np.float32); P = pos[tri]; Q = uv[tri]; px = (P[:, :, 0] - X0) * kx; py = (Y1 - P[:, :, 1]) * ky
    def tex(u, v):
        x = (u % 1) * tw - 0.5; y = (v % 1) * th - 0.5; x0 = np.floor(x).astype(int); y0 = np.floor(y).astype(int); fx = (x - x0)[:, None]; fy = (y - y0)[:, None]; g = lambda yy, xx: T[np.clip(yy, 0, th - 1), np.clip(xx, 0, tw - 1)]
        return (g(y0, x0) * (1 - fx) + g(y0, x0 + 1) * fx) * (1 - fy) + (g(y0 + 1, x0) * (1 - fx) + g(y0 + 1, x0 + 1) * fx) * fy
    for t in range(len(tri)):
        x, y = px[t], py[t]; a = (x[1] - x[0]) * (y[2] - y[0]) - (x[2] - x[0]) * (y[1] - y[0])
        if abs(a) < 1e-9: continue
        i0, i1 = max(int(np.floor(x.min())), 0), min(int(np.ceil(x.max())) + 1, W); j0, j1 = max(int(np.floor(y.min())), 0), min(int(np.ceil(y.max())) + 1, H)
        if i0 >= i1 or j0 >= j1: continue
        gx, gy = np.meshgrid(np.arange(i0, i1) + 0.5, np.arange(j0, j1) + 0.5)
        w1 = ((gx - x[0]) * (y[2] - y[0]) - (x[2] - x[0]) * (gy - y[0])) / a; w2 = ((x[1] - x[0]) * (gy - y[0]) - (gx - x[0]) * (y[1] - y[0])) / a; w0 = 1 - w1 - w2; m = (w0 >= -1e-4) & (w1 >= -1e-4) & (w2 >= -1e-4)
        if not m.any(): continue
        z = w0 * P[t, 0, 2] + w1 * P[t, 1, 2] + w2 * P[t, 2, 2]; sub = zb[j0:j1, i0:i1]; m &= z > sub
        if not m.any(): continue
        sub[m] = z[m]
        if T is not None: img[j0:j1, i0:i1][m] = tex(w0[m] * Q[t, 0, 0] + w1[m] * Q[t, 1, 0] + w2[m] * Q[t, 2, 0], w0[m] * Q[t, 0, 1] + w1[m] * Q[t, 1, 1] + w2[m] * Q[t, 2, 1])
    hole = zb < -8
    if hole.any(): print('lidatlas: not covered by the face\'s own skin:', int(hole.sum()), 'of', W * H)
    return img, zb
def membrane(img, m):                                  # the paint carried in over the places `m` from the paint round them: as smooth as can be, and exactly the paint at m's rim
    H, W = m.shape; idx = -np.ones((H, W), int); n = int(m.sum()); idx[m] = np.arange(n); jj, ii = np.where(m); rows, cols, vals = [np.arange(n)], [np.arange(n)], [np.full(n, 4.0)]; rhs = np.zeros((n, 3))
    for dj, di in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        j2, i2 = np.clip(jj + dj, 0, H - 1), np.clip(ii + di, 0, W - 1); inn = m[j2, i2]; rows.append(np.arange(n)[inn]); cols.append(idx[j2, i2][inn]); vals.append(np.full(int(inn.sum()), -1.0)); np.add.at(rhs, np.arange(n)[~inn], img[j2, i2][~inn])
    A = sp.csr_matrix((np.concatenate(vals), (np.concatenate(rows), np.concatenate(cols))), shape=(n, n)); out = img.copy(); out[m] = np.stack([spsolve(A.tocsc(), rhs[:, c]) for c in range(3)], 1); return out
def strip(seed=7, lash=1.0):                           # the lashes (`lash`: a woman's 1, a man's about a half: shorter and fewer): PW x SH, alpha only; u 0 at the nose's corner to 1 at the ear's, a hair drawn from its root (top row) to its tip
    # (a real lid's lashes, from a photograph of one closed: uneven in length and in direction, standing in small clumps whose tips lean together, each tapering to nothing;
    #  drawn evenly spaced, all one way and black, they were a comb)
    EW, LL, K = 27.0, 8.0, 80.0; W, H = int(EW * K), int(LL * K); acc = np.zeros((H, W), np.float32); rs = np.random.RandomState(seed)
    def hair(u0, ln, lean, th, al, tipu=None):
        s_ = np.linspace(0, 1, 30); x = u0 * EW + lean * ln * LL * (0.3 * s_ + 0.7 * s_ * s_)
        if tipu is not None: x = x + (tipu * EW - x[-1]) * s_ ** 1.6 * 0.55                     # its tip leans toward its clump's
        im = Image.new('L', (W, H), 0); dr = ImageDraw.Draw(im); y = s_ * ln * LL
        for i in range(len(s_) - 1): dr.line([(x[i] * K, y[i] * K), (x[i + 1] * K, y[i + 1] * K)], fill=int(255 * al * (1 - 0.80 * s_[i] ** 1.3)), width=max(1, int(round(th * K * (1 - 0.80 * s_[i])))))
        np.maximum(acc, np.asarray(im, np.float32) / 255, out=acc)
    u = 0.04; clump = []
    while u < 0.965:
        prof = (0.42 + 0.58 * np.exp(-((u - 0.66) / 0.33) ** 2)) * (0.5 + 0.5 * min(1, u / 0.10)) * (0.55 + 0.45 * min(1, (1 - u) / 0.06)); n = rs.choice([1, 2, 2, 3, 3, 4]); c0 = u + rs.uniform(0.004, 0.014); lean = (c0 - 0.36) * 0.60 + rs.uniform(-0.10, 0.10)
        tip = c0 + lean * prof * LL / EW * rs.uniform(0.8, 1.1)
        for k in range(n): hair(c0 + rs.uniform(-0.011, 0.011), prof * rs.uniform(0.55, 1.05) * (0.62 + 0.38 * lash), lean + rs.uniform(-0.16, 0.16), rs.uniform(0.07, 0.105), rs.uniform(0.5, 0.9) * (0.8 + 0.2 * lash), tip + rs.uniform(-0.006, 0.006))
        u = c0 + rs.uniform(0.012, 0.034) / (0.7 + 0.3 * lash)
    a = np.asarray(Image.fromarray((acc * 255).astype(np.uint8)).resize((PW, SH), Image.LANCZOS), np.float32) / 255; a = gaussian_filter(a, (0.9, 0.75)); a[:2] *= [[0.4], [0.8]]; a[-3:] = 0; return np.clip(a * 1.15, 0, 1)
# A SHADE PAINTED ON THE LID'S OWN SKIN IS NOT THE CLOSED LID'S (23 Dec 2026, Chad, R148 and R149 of docs/V33.0-E5C5-PLAN.md, of Master Zavier with his eyes shut: "I can see a
# faint shape of a triangle due to the shading area"; "Seems to apply for both eyes"). The fill below is laid over a zone that stands 3 mm over the eye at its corners and 11
# over its middle; filled from a sheet that carries a strong shade along the open lid's edge (eyetall.py TALLLID), it took the shade's dark and the zone's own peaked outline
# showed. So `T` may be the sheet WITHOUT that shade (facerig.py EDGETEX) and `T2` the sheet as it ships: the closed lid is filled from T (clean skin), and only the colour
# the lid's edge has as it starts down (the paint sheet's 8 rows) is read on T2, so a lid half lowered is still in its own shade. T2 None: one sheet for both, as it was.
def build(D, T, lash=1.0, T2=None):
    X0, X1, Y0, Y1 = D['rect']; EY = list(D['eyes']); W, H = PW, PH; kx, ky = W / (X1 - X0), H / (Y1 - Y0); base, _ = flat(D, T, W, H)
    xs = X0 + (np.arange(W) + 0.5) / kx; ys = Y1 - (np.arange(H) + 0.5) / ky; Yg = np.broadcast_to(ys[:, None], (H, W)); mid = float(np.mean([(E['x0'] + E['x1']) / 2 for E in EY]))
    low = np.stack([median_filter(base[..., c], size=(max(3, int(0.0011 * ky) | 1), max(3, int(0.0011 * kx) | 1))) for c in range(3)], 2)        # (a lash, a speck: not what a lid is filled from)
    env = gaussian_filter(np.stack([grey_closing(low[..., c], size=(int(0.0030 * ky) | 1, int(0.0030 * kx) | 1)) for c in range(3)], 2), (0.0006 * ky, 0.0006 * kx, 0))      # (the skin with every thin dark thing closed over: a lash, the fold's line, a speck at a corner)
    lumE = env @ [0.3, 0.6, 0.1]; gr = base - gaussian_filter(base, (0.0012 * ky, 0.0012 * kx, 0)); rs_ = np.random.RandomState(5)
    base2, env2 = base, env
    if T2 is not None:
        base2, _ = flat(D, T2, W, H); low2 = np.stack([median_filter(base2[..., c], size=(max(3, int(0.0011 * ky) | 1), max(3, int(0.0011 * kx) | 1))) for c in range(3)], 2)
        env2 = gaussian_filter(np.stack([grey_closing(low2[..., c], size=(int(0.0030 * ky) | 1, int(0.0030 * kx) | 1)) for c in range(3)], 2), (0.0006 * ky, 0.0006 * kx, 0))
    lumB = np.stack([grey_closing(low[..., c], size=(int(0.0060 * ky) | 1, int(0.0060 * kx) | 1)) for c in range(3)], 2) @ [0.3, 0.6, 0.1]      # (what is still dark with everything under 6 mm closed over is a brow or a head of hair, not a smudge at an eye's corner)
    # WHAT COLOUR A CLOSED LID IS: the clean skin's own, where the lid lies (22 Dec 2026, seen in the game on Master Zavier: his closed lids two grey patches). The fill was
    # drawn in from whatever stood round the place it fills, and round his eye that is the underside of his brow, his lower lashes' line and two dark corners: grey from
    # every side. So: the skin with EVERYTHING that is not skin closed over (the open eyes taken out first, then anything up to 12 mm: a brow, the lashes, a fold), smoothed:
    # the colour the skin would have there. `LIDSKIN` of the fill is that, the rest the fill drawn in from round it (which keeps a little of the place's own shade)
    opn = np.zeros((H, W), bool)
    for E in EY:
        xa, xb = float(E['xa']), float(E['xb']); own = (xs < mid) == ((xa + xb) / 2 < mid); xc = np.clip(xs, xa, xb); opn |= own[None] & (Yg < np.interp(xc, E['ex'], E['ey'])[None] + 0.0008) & (Yg > np.interp(xc, E['bx'], E['by'])[None] - 0.0008) & (xs[None] > xa - 0.0008) & (xs[None] < xb + 0.0008)
    skin = gaussian_filter(np.stack([grey_closing(np.where(opn, 0, low[..., c]), size=(int(0.012 * ky) | 1, int(0.012 * kx) | 1)) for c in range(3)], 2), (0.0015 * ky, 0.0015 * kx, 0))
    Tc = base.copy(); Az = np.zeros((H, W), np.float32); V = np.full((H, W), 3.0, np.float32); Hm = np.zeros((H, W), np.float32); SU = np.zeros((H, W), np.float32); TS = np.zeros((W, 3), np.float32); TSC = np.zeros((W, 3), np.float32); info = []
    for E in EY:
        xa, xb = float(E['xa']), float(E['xb']); own = (xs < mid) == ((xa + xb) / 2 < mid); xc = np.clip(xs, xa, xb); R = np.interp(xc, E['ex'], E['ey']) + 0.00040; B = np.minimum(np.interp(xc, E['bx'], E['by']), R - 0.0006) - 0.00010
        u = (xs - xa) / (xb - xa); uc = np.clip(u, 0, 1); su = uc if E['s'] > 0 else 1 - uc; hh = np.maximum(R - B, 0.0006)
        # how far up the fold's place is filled: 11 mm over the eye's middle, 3 at its corners. (At 8.5 the fill ended in the MIDDLE of the fold's painted shade, a soft band
        #  from 4 to 8 mm over the open lid's edge, and what was left of the band stood over the closed lid as a line: seen in the game, 22 Dec 2026. It ends on clean skin now)
        top = R + 0.0030 + 0.0080 * np.sin(np.pi * uc) ** 0.5
        # AT THE OUTER CORNER THE LID'S PAINT REACHES FURTHER (22 Dec 2026, seen in the game on Cheryl: with her eyes shut, a dark smudge left beside each lid's outer end). A
        # generated face has its outer lashes' sweep painted on the skin past the corner, up to 6 mm out and 6 up: the open eye's, and with the eye shut an orphan. So past
        # the outer corner the paint runs out over 6 mm, not a millimetre and a half, and stands 6 mm tall there; the inner corner (the tear's place) as it was
        top = np.maximum(top, R + 0.0060 * smo((su - 0.72) / 0.28))
        # (never into a brow: where the skin over the eye turns dark for a millimetre and more, the fill stops a millimetre under it)
        jB = np.clip(((Y1 - (B - 0.0065)) * ky).astype(int), 0, H - 1); jB2 = np.clip(((Y1 - (B - 0.0040)) * ky).astype(int), 0, H - 1); skinL = float(np.median([lumE[min(jB[i], jB2[i]):max(jB[i], jB2[i]) + 1, i].mean() for i in np.where(own & (u > 0.2) & (u < 0.8))[0]]))
        for i in np.where(own)[0]:
            j0 = int(np.clip((Y1 - top[i]) * ky, 0, H - 1)); j1 = int(np.clip((Y1 - (R[i] + 0.0030)) * ky, 0, H - 1)); dk = np.where(lumB[j0:j1, i] < 0.74 * skinL)[0]
            if len(dk): top[i] = min(top[i], Y1 - (j0 + dk.max() + 1 + 0.0010 * ky) / ky)
        top = np.minimum(top, gaussian_filter1d(top, 0.0015 * kx, mode='nearest'))
        fa, fb = (0.0016, 0.0060) if E['s'] > 0 else (0.0060, 0.0016); side = smo(np.minimum((xs - (xa - fa)) / fa, ((xb + fb) - xs) / fb))               # past the inner corner a millimetre and a half of feather; past the outer one, six
        # (PAST A CORNER NOTHING CLOSES: there is no lid's edge there to come down. The paint there fades in with the blink as the skin over the eye does (the game's shader
        #  reads a place above the open edge that way: v under 0), and its foot is soft and 2.5 mm lower. Left as a lid's, its edge and the shade under it ran on past the
        #  corner as a straight line: seen on her half-shut eyes, straight on, 22 Dec 2026)
        ob = smo(np.maximum(xa - xs, xs - xb) / 0.0008); foot = B - 0.0025 * ob
        zone = own[None] & (Yg > foot[None]) & (Yg < top[None]) & (side[None] > 0)
        Tc = np.where(zone[..., None], LIDSKIN * skin + (1 - LIDSKIN) * membrane(np.where(zone[..., None], 0, env), zone), Tc)
        # (a closed lid is lit: a little lighter over the ball's middle than the hollow it lies in, a little darker along the lashes' roots)
        vv = (R[None] - Yg) / hh[None]; lit = 1 + 0.06 * np.exp(-((vv - 0.45) / 0.40) ** 2) * np.sin(np.pi * uc)[None] ** 0.7 - 0.06 * smo((vv - 0.84) / 0.16) * smo((1.02 - vv) / 0.02)
        grain = gaussian_filter(rs_.normal(0, 1, (H, W)), (0.00042 * ky, 0.00042 * kx)); grain *= float(np.abs(gr[~zone & own[None]]).mean()) * 0.55 / max(float(np.abs(grain).mean()), 1e-9)      # (the skin's own grain, as fine and as strong as the skin's round it)
        Tc = np.where(zone[..., None], Tc * lit[..., None] + grain[..., None] * np.array([1.0, 0.92, 0.86]), Tc)
        a = smo((top[None] - Yg) / LIDFADE) * ((1 - ob[None]) * smo((Yg - B[None]) / 0.00030 + 0.5) + ob[None] * smo((Yg - foot[None]) / 0.0035)) * side[None]; Az = np.where(own[None], np.maximum(Az, a * (Yg < top[None]) * (Yg > foot[None] - 0.00015)), Az)
        V = np.where(own[None], vv * (1 - ob[None]) - 0.5 * ob[None], V); Hm = np.where(own[None], hh[None], Hm); SU = np.where(own[None], su[None], SU)
        for en_, nm_ in ((env2, 'TS'), (env, 'TSC')):          # (the lid's own skin just over the lashes: as the sheet ships, for the lid's edge as it starts down; and clean, for the lashes' own colour)
            ts = np.stack([np.median(np.stack([en_[np.clip(((Y1 - (R + d)) * ky).astype(int), 0, H - 1), np.arange(W), c] for d in (0.0008, 0.0012, 0.0016, 0.0020)], 0), 0) for c in range(3)], 1); ts = gaussian_filter1d(ts, 0.0012 * kx, axis=0, mode='nearest')
            if nm_ == 'TS': TS = np.where(own[:, None], ts, TS)
            else: TSC = np.where(own[:, None], ts, TSC)
        info.append((round((xb - xa) * 1000, 1), round(float(hh.max()) * 1000, 1)))
    if T2 is not None:
        # IS ANYTHING OF THAT SHADE LEFT WITH THE EYE SHUT? MEASURED, every run (the same two messages, read again in the game's own shader: shut, a place over the open
        # lid's edge is the sheet as it ships times one less the fill's alpha, plus the fill; the fill runs out over LIDFADE under its top, and its top is only 3 mm over
        # the eye at the corners: I took it that the shade stood on under a half-faded fill there, and raised the alpha wherever the two sheets differ. The measure said
        # no: 0.6 % of the skin's brightness at the most, the shade tapering out before the corners. So the alpha is as it was, and the line below is the standing proof;
        # a shade made wider or longer one day would show here first)
        lw = np.array([0.3, 0.6, 0.1], np.float32); lc = base @ lw; shd = gaussian_filter(np.clip((lc - base2 @ lw) / np.maximum(lc, 1e-4), 0, 1), (0.0003 * ky, 0.0003 * kx))
        left0 = float(((1 - Az) * shd).max()); n0 = int((((1 - Az) * shd) > 0.02).sum())
        print('lids as paint: with the eye shut, of the shade on the lid\'s own skin', round(left0 * 100, 1), '% of the skin\'s brightness shows at the most (over 2 % on', n0, 'px of the sheet)')
    print('lids as paint: the eyes', [i[0] for i in info], 'mm wide; the lid travels', [i[1] for i in info], 'mm at the most; the sheet', W, 'x', H, '=', round(kx / 1000, 1), 'x', round(ky / 1000, 1), 'px a mm')
    return dict(base=base2, Tc=Tc, Az=Az, V=V, Hm=Hm, SU=SU, TS=TS, TSC=TSC, strip=strip(7, lash))
def sheets(S, band=None):                              # the two files the game reads (band: CB rows of the lashes' cards' own swatches, laid at the paint sheet's foot from its left)
    paint = np.zeros((TH, PW, 4), np.float32); paint[:PH, :, :3] = S['Tc']; paint[:PH, :, 3] = S['Az']; paint[PH:PH + 8, :, :3] = S['TS'][None]; paint[PH:PH + 8, :, 3] = 1
    paint[PH + 8:PH + 8 + SH, :, :3] = [0.150, 0.098, 0.080]; paint[PH + 8:PH + 8 + SH, :, 3] = S['strip']
    if band is not None: paint[PH + 8 + SH:, :band.shape[1]] = band
    f = PW // DW; ds = lambda a: a.reshape(DH, PH // DH, DW, f).mean((1, 3)); data = np.zeros((DH, DW, 3), np.float32); data[..., 0] = np.clip((ds(np.clip(S['V'], -1.0, 3.0)) + 1.0) / 4.0, 0, 1); data[..., 1] = np.clip(ds(S['Hm']) / 0.016, 0, 1); data[..., 2] = ds(S['SU'])
    return (np.clip(paint, 0, 1) * 255 + 0.5).astype(np.uint8), (np.clip(data, 0, 1) * 255 + 0.5).astype(np.uint8)
def composite(P8, D8, base, b):                        # THE GAME'S SHADER, line for line (c_cast.js lidHook): base is the skin's own paint straight on (PH x PW); b the blink
    P = P8.astype(np.float32) / 255; Dd = D8.astype(np.float32) / 255; H, W = base.shape[:2]
    def tx(im, u, v):                                  # a texture read, bilinear, clamped (u, v 0..1 over the image; v down)
        h, w = im.shape[:2]; x = np.clip(u * w - 0.5, 0, w - 1); y = np.clip(v * h - 0.5, 0, h - 1); x0 = np.floor(x).astype(int); y0 = np.floor(y).astype(int); x1 = np.minimum(x0 + 1, w - 1); y1 = np.minimum(y0 + 1, h - 1); fx = (x - x0)[..., None]; fy = (y - y0)[..., None]
        return (im[y0, x0] * (1 - fx) + im[y0, x1] * fx) * (1 - fy) + (im[y1, x0] * (1 - fx) + im[y1, x1] * fx) * fy
    qx, qy = np.meshgrid((np.arange(W) + 0.5) / W, (np.arange(H) + 0.5) / H); rp = PH / TH                     # q: the place in the rect (0..1, y down)
    pt = tx(P, qx, qy * rp); dt = tx(Dd, qx, qy); ts = tx(P, qx, np.full_like(qy, (PH + 4) / TH))[..., :3]
    v = dt[..., 0] * 4.0 - 1.0; hm = dt[..., 1] * 0.016; su = dt[..., 2]
    t = smo((b - 0.08) / 0.62); e = 0.00014 / np.maximum(hm, 0.0006); rev = 1 - smo((v - (b - e)) / (2 * e)); up = smo((-v + 0.03) / 0.06)
    col = ts * (1 - t) + pt[..., :3] * t; col = col * (1 - up[..., None]) + pt[..., :3] * up[..., None]; k = pt[..., 3] * (rev * (1 - up) + t * up) * (b > 0.004)
    out = base * (1 - k[..., None]) + col * k[..., None]
    d = (v - b) * hm; hang = smo((b - 0.25) / 0.65); wx = smo(su / 0.07) * smo((1 - su) / 0.05); inl = (v > -0.95) & (v < 2.9) & (hm > 0.0007)
    sh = 0.20 * np.exp(-np.maximum(d, 0) / 0.0009) * (d > 0) * (v < 1.0) * (1 - smo((b - 0.75) / 0.25)) * smo(b / 0.06) * pt[..., 3]; out = out * (1 - sh[..., None])
    sy = lambda dd, L: (PH + 8 + np.clip(dd / L, 0, 0.985) * SH) / TH
    Ld = LASH_DN * (0.45 + 0.55 * hang); a_dn = tx(P, su, sy(d, Ld))[..., 3] * 0.85 * hang * (d > 0) * (d < Ld); a_up = tx(P, su, sy(-d, LASH_UP))[..., 3] * 0.6 * (1 - hang) * smo((b - 0.03) / 0.09) * (d < 0) * (-d < LASH_UP)
    line = np.exp(-(d / 0.00028) ** 2) * 0.50 * smo((b - 0.02) / 0.08)
    a = np.clip((1 - (1 - line) * (1 - a_dn) * (1 - a_up)) * wx * inl, 0, 1); lc = P[PH + 12, 4, :3]
    return out * (1 - a[..., None]) + lc * a[..., None]
if __name__ == '__main__':
    D = dict(np.load(sys.argv[1], allow_pickle=True)); T = np.asarray(Image.open(sys.argv[2]).convert('RGB'), np.float32) / 255; S = build(D, T); P8, D8 = sheets(S)
    Image.fromarray(P8, 'RGBA').save(sys.argv[3]); Image.fromarray(D8, 'RGBA').save(sys.argv[4]); print('wrote', sys.argv[3], P8.shape[1], 'x', P8.shape[0], 'and', sys.argv[4], D8.shape[1], 'x', D8.shape[0])
    if len(sys.argv) > 5:
        rows = [composite(P8, D8, S['base'], b) for b in (0.0, 0.14, 0.4, 0.7, 1.0)]; Image.fromarray((np.clip(np.vstack(rows), 0, 1) * 255 + 0.5).astype(np.uint8)).save(sys.argv[5]); print('preview (open, 14 %, 40 %, 70 %, shut):', sys.argv[5])
