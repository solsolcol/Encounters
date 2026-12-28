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
#                                    then SR rows: the shade painted on the open lid's own skin, by its height over the lid's edge (0 to DR), column by column: what it leaves of the skin's
#                                                 light, 1 where there is none. It goes down with the edge (R165: left behind on the brow's side, a half shut lid was a pale strip under it)
#                                    then CB rows: the lashes' own swatches (facerig.py)
#   the DATA sheet (numbers, linear) R: how far down the eye a place is (0 on the open lid's edge, 1 where the lids meet; stored v/2 + 1/4)
#                                    G: how far the lid travels at that column (mm / 16)   B: across the eye, 0 at the nose's corner, 1 at the ear's
#                                    A: where the painted shade round the eyes may be lifted: skin, never a brow's hair nor the open eye itself
#
# Both cover ONE flat rectangle of the face (the dump's `rect`, metres in the tool's frame); a place on the skin finds itself in them
# by where it is, straight on. The game's shader (masters/v33.0/parts/c_cast.js lidHook) lays the paint down to the lid's edge for the
# blink it is told. (The closing lid's lashes were drawn here too, a set of their own faded in as the open eye's was faded out, until 23 Dec 2026: R165, "Why as he blinks the
# lashes go missing?". There is one set now, the open eye's, and it rides the lid's edge: facerig.py lashes().) `composite()` below is that shader, line for line: the preview IS what the game draws
# straight on, without its light.
import sys, numpy as np
from PIL import Image
import scipy.sparse as sp
from scipy.sparse.linalg import spsolve
from scipy.ndimage import gaussian_filter, gaussian_filter1d, median_filter, grey_closing
PW, PH, DW, DH, SR, CB = 1024, 320, 512, 160, 32, 32    # the paint's rectangle; the data's rectangle; the lid's own shade; a band for the lashes' own cards (facerig.py)
DR = 0.008                                              # how high over the lid's edge the shade's rows reach (metres)
TH = PH + 8 + SR + CB; LAYOUT = [PH / TH, (PH + 4) / TH, (PH + 8.5) / TH, (SR - 1) / TH]      # the paint sheet's rows, as the game's shader is told them (the file's own `lid` extras)
LIDSKIN = 0.6                                           # how much of a closed lid's colour is the clean skin's own (the rest drawn in from round the eye)
LIDFADE = 0.0040                                        # over how many metres the lid's paint runs out into the skin over it (at 2.6 mm a lid lighter than his brow's underside showed its outline)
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
# A SHADE PAINTED ON THE LID'S OWN SKIN IS NOT THE CLOSED LID'S (23 Dec 2026, Chad, R148 and R149 of docs/V33.0-E5C5-PLAN.md, of Master Zavier with his eyes shut: "I can see a
# faint shape of a triangle due to the shading area"; "Seems to apply for both eyes"). The fill below is laid over a zone that stands 3 mm over the eye at its corners and 11
# over its middle; filled from a sheet that carries a strong shade along the open lid's edge (eyetall.py TALLLID), it took the shade's dark and the zone's own peaked outline
# showed. So `T` may be the sheet WITHOUT that shade (facerig.py EDGETEX) and `T2` the sheet as it ships: the closed lid is filled from T (clean skin), and what the shade takes
# of the skin's light is kept apart, by its height over the lid's edge (RS), and rides that edge down (R165), so a lid half lowered is still in its own shade. T2 None: no shade.
def build(D, T, T2=None):
    X0, X1, Y0, Y1 = D['rect']; EY = list(D['eyes']); W, H = PW, PH; kx, ky = W / (X1 - X0), H / (Y1 - Y0); base, _ = flat(D, T, W, H)
    xs = X0 + (np.arange(W) + 0.5) / kx; ys = Y1 - (np.arange(H) + 0.5) / ky; Yg = np.broadcast_to(ys[:, None], (H, W)); mid = float(np.mean([(E['x0'] + E['x1']) / 2 for E in EY]))
    if T2 is None and any(E.get('band') is not None for E in EY):      # (F-CAST, a face kept as delivered: the lash line painted along the open lid's edge stays where it is at rest, and is the lid's own shade: laid down with it as it closes, by the same rows as a shade painted on purpose. The clean sheet is this one with that band taken for the skin just over it)
        base0 = base.copy(); med = np.stack([median_filter(base[..., c], size=(max(3, int(0.0009 * ky) | 1), max(3, int(0.0015 * kx) | 1))) for c in range(3)], 2)
        for E in EY:
            bx_, bd_ = E['band']; xa, xb = float(E['xa']), float(E['xb']); xc = np.clip(xs, xa, xb); own = (xs > xa - 0.0004) & (xs < xb + 0.0004); R_ = np.interp(xc, E['ex'], E['ey']); hb = np.interp(xc, bx_, bd_) + 0.0002; cols = np.arange(W)
            ts_ = np.median(np.stack([med[np.clip(((Y1 - (R_ + hb + d)) * ky).astype(int), 0, H - 1), cols] for d in (0.0004, 0.0007, 0.0010, 0.0013)], 0), 0); ts_ = gaussian_filter1d(ts_, 0.0012 * kx, axis=0, mode='nearest'); h_ = Yg - R_[None]; w_ = (smo((h_ + 0.0003) / 0.0004) * (1 - smo((h_ - hb[None]) / 0.0004)) * own[None])[..., None]; base = base * (1 - w_) + np.maximum(ts_[None], base) * w_
        T2 = 'band'
    low = np.stack([median_filter(base[..., c], size=(max(3, int(0.0011 * ky) | 1), max(3, int(0.0011 * kx) | 1))) for c in range(3)], 2)        # (a lash, a speck: not what a lid is filled from)
    env = gaussian_filter(np.stack([grey_closing(low[..., c], size=(int(0.0030 * ky) | 1, int(0.0030 * kx) | 1)) for c in range(3)], 2), (0.0006 * ky, 0.0006 * kx, 0))      # (the skin with every thin dark thing closed over: a lash, the fold's line, a speck at a corner)
    lumE = env @ [0.3, 0.6, 0.1]; gr = base - gaussian_filter(base, (0.0012 * ky, 0.0012 * kx, 0)); rs_ = np.random.RandomState(5)
    base2 = base
    if T2 is not None:
        base2 = base0 if isinstance(T2, str) else flat(D, T2, W, H)[0]
    lumB = np.stack([grey_closing(low[..., c], size=(int(0.0060 * ky) | 1, int(0.0060 * kx) | 1)) for c in range(3)], 2) @ [0.3, 0.6, 0.1]      # (what is still dark with everything under 6 mm closed over is a brow or a head of hair, not a smudge at an eye's corner)
    # WHAT COLOUR A CLOSED LID IS: the clean skin's own, where the lid lies (22 Dec 2026, seen in the game on Master Zavier: his closed lids two grey patches). The fill was
    # drawn in from whatever stood round the place it fills, and round his eye that is the underside of his brow, his lower lashes' line and two dark corners: grey from
    # every side. So: the skin with EVERYTHING that is not skin closed over (the open eyes taken out first, then anything up to 12 mm: a brow, the lashes, a fold), smoothed:
    # the colour the skin would have there. `LIDSKIN` of the fill is that, the rest the fill drawn in from round it (which keeps a little of the place's own shade)
    opn = np.zeros((H, W), bool)
    for E in EY:
        xa, xb = float(E['xa']), float(E['xb']); own = (xs < mid) == ((xa + xb) / 2 < mid); xc = np.clip(xs, xa, xb); opn |= own[None] & (Yg < np.interp(xc, E['ex'], E['ey'])[None] + 0.0008) & (Yg > np.interp(xc, E['bx'], E['by'])[None] - 0.0008) & (xs[None] > xa - 0.0008) & (xs[None] < xb + 0.0008)
    skin = gaussian_filter(np.stack([grey_closing(np.where(opn, 0, low[..., c]), size=(int(0.012 * ky) | 1, int(0.012 * kx) | 1)) for c in range(3)], 2), (0.0015 * ky, 0.0015 * kx, 0))
    Tc = base.copy(); Az = np.zeros((H, W), np.float32); V = np.full((H, W), 3.0, np.float32); Hm = np.zeros((H, W), np.float32); SU = np.zeros((H, W), np.float32); TSC = np.zeros((W, 3), np.float32); RS = np.ones((SR, W, 3), np.float32); info = []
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
        if E.get('band') is not None: top = grey_closing(top, size=max(3, int(0.0034 * kx) | 1))      # (F-CAST: on a narrow eye a few columns read a fold's line as a brow and were left out: dark upright strips in the shut lid)
        top = np.minimum(top, gaussian_filter1d(top, 0.0015 * kx, mode='nearest'))
        fa, fb = (0.0042, 0.0060) if E['s'] > 0 else (0.0060, 0.0042); side = smo(np.minimum((xs - (xa - fa)) / fa, ((xb + fb) - xs) / fb))               # past the inner corner four millimetres of feather (at one and a half it ended on a pale fold beside the nose, seen at half a turn: R165); past the outer one, six
        # (PAST A CORNER NOTHING CLOSES: there is no lid's edge there to come down. The paint there fades in with the blink as the skin over the eye does (the game's shader
        #  reads a place above the open edge that way: v under 0), and its foot is soft and 2.5 mm lower. Left as a lid's, its edge and the shade under it ran on past the
        #  corner as a straight line: seen on her half-shut eyes, straight on, 22 Dec 2026)
        ob = smo(np.maximum(xa - xs, xs - xb) / 0.0008); foot = B - 0.0025 * ob
        zone = own[None] & (Yg > foot[None]) & (Yg < top[None]) & (side[None] > 0)
        Tc = np.where(zone[..., None], LIDSKIN * skin + (1 - LIDSKIN) * membrane(np.where(zone[..., None], 0, env), zone), Tc)
        if E.get('band') is not None:                          # (F-CAST: the lid is of the colour of the lid's own skin over the lash line, which on a face kept as delivered may be yellower or greyer than the cheek: Ryan's shut lids were two pink patches. Its light within six parts in a hundred)
            hb_ = np.interp(xc, *E['band']); mid_ = own & (uc > 0.15) & (uc < 0.85); cz = zone & mid_[None]; tb = mid_[None] & (Yg > (R + hb_ + 0.0028)[None]) & (Yg < (R + hb_ + 0.0070)[None])
            if cz.sum() > 50 and tb.sum() > 50: a_, t_, lw_ = np.median(Tc[cz], 0), np.median(low[tb], 0), np.array([0.3, 0.6, 0.1]); g_ = t_ / np.maximum(a_, 1e-3); l_ = float((g_ * a_) @ lw_ / max(a_ @ lw_, 1e-6)); g_ = np.clip(g_ / l_, 0.75, 1.3) ** 0.6 * np.clip(l_, 0.94, 1.06); Tc = np.where(zone[..., None], np.clip(Tc * g_, 0, 1), Tc); print('lids as paint: the lid turned to the colour of the skin over the lash line, by', np.round(g_, 3))
        # (a closed lid is lit: a little lighter over the ball's middle than the hollow it lies in, a little darker along the lashes' roots)
        vv = (R[None] - Yg) / hh[None]; lit = 1 + 0.06 * np.exp(-((vv - 0.45) / 0.40) ** 2) * np.sin(np.pi * uc)[None] ** 0.7 - 0.06 * smo((vv - 0.84) / 0.16) * smo((1.02 - vv) / 0.02)
        grain = gaussian_filter(rs_.normal(0, 1, (H, W)), (0.00042 * ky, 0.00042 * kx)); grain *= float(np.abs(gr[~zone & own[None]]).mean()) * 0.55 / max(float(np.abs(grain).mean()), 1e-9)      # (the skin's own grain, as fine and as strong as the skin's round it)
        Tc = np.where(zone[..., None], Tc * lit[..., None] + grain[..., None] * np.array([1.0, 0.92, 0.86]), Tc)
        a = smo((top[None] - Yg) / LIDFADE) * ((1 - ob[None]) * smo((Yg - B[None]) / 0.00030 + 0.5) + ob[None] * smo((Yg - foot[None]) / 0.0035)) * side[None]; Az = np.where(own[None], np.maximum(Az, a * (Yg < top[None]) * (Yg > foot[None] - 0.00015)), Az)
        V = np.where(own[None], vv * (1 - ob[None]) - 0.5 * ob[None], V); Hm = np.where(own[None], hh[None], Hm); SU = np.where(own[None], su[None] if E.get('band') is None else (np.where(su <= 0.9, su, 0.9 + (np.minimum(su, 1) - 0.9) * 0.7) + 0.03 * np.clip((xs - xb if E['s'] > 0 else xa - xs) / 0.0035, 0, 1))[None], SU)      # (F-CAST, a face kept as delivered: past its outer corner the painted sweep of the lashes and a smile's own white run on; they go under with the lid as it comes, not at the end of the blink: an upright cut stood there on a half shut eye)
        # (the lid's own skin just over the lashes, clean: what comes down first, and the lashes' own colour)
        ts = np.stack([np.median(np.stack([env[np.clip(((Y1 - (R + d)) * ky).astype(int), 0, H - 1), np.arange(W), c] for d in (0.0008, 0.0012, 0.0016, 0.0020)], 0), 0) for c in range(3)], 1); ts = gaussian_filter1d(ts, 0.0012 * kx, axis=0, mode='nearest'); TSC = np.where(own[:, None], ts, TSC)
        if T2 is not None:                                     # (the shade on it, by its height over the edge: the sheet as it ships over the sheet without)
            q_ = np.clip(base2 / np.maximum(base, 1e-3), 0, 1); q_ = gaussian_filter(q_, (0.0002 * ky, 0.0003 * kx, 0)); r_ = np.stack([q_[np.clip(((Y1 - (R + DR * i / (SR - 1))) * ky).astype(int), 0, H - 1), np.arange(W)] for i in range(SR)], 0); RS = np.where(own[None, :, None], r_ if E.get('band') is None else r_ ** 0.62, RS)      # (F-CAST: the painted lash line goes down with the lid at two thirds of its strength: the lashes' own line is under it, and at its full strength the two together were a black outline)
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
    return dict(base=base2, Tc=Tc, Az=Az, V=V, Hm=Hm, SU=SU, TSC=TSC, RS=RS)
def sheets(S, band=None):                              # the two files the game reads (band: CB rows of the lashes' cards' own swatches, laid at the paint sheet's foot from its left)
    paint = np.zeros((TH, PW, 4), np.float32); paint[:PH, :, :3] = S['Tc']; paint[:PH, :, 3] = S['Az']; paint[PH:PH + 8, :, :3] = S['TSC'][None]; paint[PH + 8:PH + 8 + SR, :, :3] = S['RS']; paint[PH:PH + 8 + SR, :, 3] = 1
    if band is not None: paint[PH + 8 + SR:, :band.shape[1]] = band
    f = PW // DW; ds = lambda a: a.reshape(DH, PH // DH, DW, f).mean((1, 3)); data = np.zeros((DH, DW, 3), np.float32); data[..., 0] = np.clip((ds(np.clip(S['V'], -1.0, 3.0)) + 1.0) / 4.0, 0, 1); data[..., 1] = np.clip(ds(S['Hm']) / 0.016, 0, 1); data[..., 2] = ds(S['SU'])
    return (np.clip(paint, 0, 1) * 255 + 0.5).astype(np.uint8), (np.clip(data, 0, 1) * 255 + 0.5).astype(np.uint8)
def composite(P8, D8, base, b):                        # the preview: the game's shader (compose) over the whole flat rectangle
    H, W = base.shape[:2]; qx, qy = np.meshgrid((np.arange(W) + 0.5) / W, (np.arange(H) + 0.5) / H); return compose(P8, D8, base, b, qx, qy)
def compose(P8, D8, base, b, qx, qy):                  # THE GAME'S SHADER, line for line (c_cast.js lidHook): base is the skin's own paint at the places qx, qy (0..1 over the rectangle, y down); b the blink
    P = P8.astype(np.float32) / 255; Dd = D8.astype(np.float32) / 255; qx = np.asarray(qx, np.float32); qy = np.asarray(qy, np.float32)
    def tx(im, u, v):                                  # a texture read, bilinear, clamped (u, v 0..1 over the image; v down)
        h, w = im.shape[:2]; x = np.clip(u * w - 0.5, 0, w - 1); y = np.clip(v * h - 0.5, 0, h - 1); x0 = np.floor(x).astype(int); y0 = np.floor(y).astype(int); x1 = np.minimum(x0 + 1, w - 1); y1 = np.minimum(y0 + 1, h - 1); fx = (x - x0)[..., None]; fy = (y - y0)[..., None]
        return (im[y0, x0] * (1 - fx) + im[y0, x1] * fx) * (1 - fy) + (im[y1, x0] * (1 - fx) + im[y1, x1] * fx) * fy
    rp = PH / TH
    pt = tx(P, qx, qy * rp); dt = tx(Dd, qx, qy); ts = tx(P, qx, np.full_like(qy, (PH + 4) / TH))[..., :3]
    v = dt[..., 0] * 4.0 - 1.0; hm = dt[..., 1] * 0.016; on = float(b > 0.004)
    t = smo((b - 0.08) / 0.62); e = 0.00014 / np.maximum(hm, 0.0006); rev = 1 - smo((v - (b - e)) / (2 * e)); up = smo((-v + 0.03) / 0.06)[..., None]; sh_ = lambda d: tx(P, qx, (PH + 8.5 + np.clip(d / DR, 0, 1) * (SR - 1)) / TH)[..., :3]; near = smo((v + 1.0) / 0.25)[..., None]
    r0 = 1 + (sh_(np.maximum(-v, 0) * hm) - 1) * near; r1 = (1 + (sh_((b - v) * hm * (1 + b)) - 1) * near) ** (1 - 0.45 * b)          # (the shade the sheet has at this place, taken off; and the shade the lid's edge, come down, has there: at b 0 the same number)
    wc = smo(dt[..., 2] / 0.04) * smo((1 - dt[..., 2]) / 0.04); tn = (t + (smo((b - 0.02) / 0.28) - t) * smo((v + 0.30) / 0.28)) * wc + smo((b - 0.30) / 0.45) * (1 - wc)          # (just over the crease the clean skin is there sooner: what the generator painted along the open edge is no line on a lid coming down)
    kU = (pt[..., 3] * tn)[..., None]; kL = (pt[..., 3] * rev * (wc + (1 - wc) * smo((b - 0.40) / 0.35)))[..., None]      # (past a corner no lid comes down: there the number for how far down a place lies runs through the edge's own, and left a pale upright tick)
    over = (base / np.maximum(r0, 0.05) * (1 - kU) + pt[..., :3] * kU) * r1; lid = base * (1 - kL) + (ts * (1 - t) + pt[..., :3] * t) * r1 * kL
    out = base * (1 - on) + (lid * (1 - up) + over * up) * on
    d = (v - b) * hm; inl = (v > -0.95) & (v < 2.9) & (hm > 0.0007)
    wx = smo((dt[..., 2] - 0.02) / 0.10) * smo((0.98 - dt[..., 2]) / 0.10)          # (under the lid's edge its shade, and close under it a soft dark line; neither at a corner, where nothing comes down)
    sh = (0.20 * wc * np.exp(-np.maximum(d, 0) / 0.0009) + 0.38 * wx * np.exp(-(d / 0.00050) ** 2)) * (d > 0) * (v < 1.0) * (1 - smo((b - 0.75) / 0.25)) * smo(b / 0.06) * pt[..., 3]; out = out * (1 - (sh * inl)[..., None])
    out = out * (1 - (0.30 * smo((b - 0.12) / 0.33) * (1 - smo((b - 0.82) / 0.16)) * np.exp(-np.maximum(d, 0) / 0.0050) * (d >= 0) * (v <= 1.06) * wc * pt[..., 3]))[..., None] ** (1 / 2.2)          # (what is still open of an eye lies in the shade of the lid coming down over it, 25 Dec 2026)
    # a shut eye's line, fold and colour (24 Dec 2026, lids.mjs SHUTGLSL, term for term; the game lays them on light, this on the paint as it is stored: so each share to the power of 1 / 2.2)
    st = smo((b - 0.70) / 0.30) * pt[..., 3] * on; fo = (v + 0.10) * hm; ln = np.exp(-(d * d) / np.where(d >= 0, 3.4e-7, 9.0e-7)) * wx * smo((b - 0.30) / 0.50) * pt[..., 3] * on
    out = out * (1 + (np.array([0.92, 0.925, 0.91], np.float32) ** (1 / 2.2) - 1) * (st * wx * smo((v + 0.45) / 0.65) * (1 - smo((v - 0.97) / 0.06)))[..., None])
    out = out * ((1 - st * wx * smo((hm - 0.0022) / 0.0028) * (0.13 * np.exp(-(fo * fo) / 7.0e-7) + 0.05 * np.exp(-np.maximum(-fo, 0) / 0.0022) * (fo <= 0))) ** (1 / 2.2))[..., None]
    return out * (1 + (np.array([0.24, 0.18, 0.17], np.float32) - 1) * (0.82 * ln)[..., None]) ** (1 / 2.2)
if __name__ == '__main__':
    D = dict(np.load(sys.argv[1], allow_pickle=True)); T = np.asarray(Image.open(sys.argv[2]).convert('RGB'), np.float32) / 255; S = build(D, T); P8, D8 = sheets(S)
    Image.fromarray(P8, 'RGBA').save(sys.argv[3]); Image.fromarray(D8, 'RGBA').save(sys.argv[4]); print('wrote', sys.argv[3], P8.shape[1], 'x', P8.shape[0], 'and', sys.argv[4], D8.shape[1], 'x', D8.shape[0])
    if len(sys.argv) > 5:
        rows = [composite(P8, D8, S['base'], b) for b in (0.0, 0.14, 0.4, 0.7, 1.0)]; Image.fromarray((np.clip(np.vstack(rows), 0, 1) * 255 + 0.5).astype(np.uint8)).save(sys.argv[5]); print('preview (open, 14 %, 40 %, 70 %, shut):', sys.argv[5])
