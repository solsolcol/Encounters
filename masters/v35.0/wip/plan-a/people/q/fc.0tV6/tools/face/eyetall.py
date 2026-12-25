# tools/face/eyetall.py (v33.0, R136, R138 and R139 of docs/V33.0-E5C5-PLAN.md) · THE OPEN EYES MADE TALLER AND ALIKE, IN THEIR PAINT
#   Chad, 23 Dec 2026, of Master Zavier: "Zavier's default open eyes look very small now, can you make his eyes bigger vertically?"; "add a very faint thin dark shading only
#   at the top and bottom of his eyes but not as excessive as previously"; and, of the first cut: "Why are left and right eyes not the same size".
#   MEASURED FIRST (straight up through the middle of each eye, the skin's height and its paint every quarter millimetre; then each iris by a circle through its rim): a
#   generated face's eye is paint on a flat plate. His irises are 12.2 and 11.7 mm across and showed 57 % of themselves: the upper lid's paint lay 5 and 4 mm down over them (a
#   rested eye shows all but the top 2 mm). The generator had drawn a black line 2 mm thick over that edge, which read as the eye's own outline; lidpaint.py took the line off
#   (R128) and the eye was left as small as it is painted. AND THE TWO WERE NOT PAINTED ALIKE: his right eye 7.0 mm high at its iris with the iris shown to its very foot, his
#   left 6.8 with the iris's foot a millimetre under the lower lid: the right iris a millimetre higher in its opening than the left, and a twenty-fifth larger.
#   WHAT THIS DOES, in the sheet (and, under the new strip, in the shape):
#     BOTH EYES ARE BUILT TO ONE MEASURE. One height at the iris (the mean of the two as painted, plus `lift` mm), one size of iris (the mean of the two), the iris at one
#     place in its opening (its foot TALLFOOT mm under the lower lid, so its top lies under the upper lid by what is left over), and as far from the inner corner in both.
#     Each upper edge goes up by what its own eye lacks, at its middle, running out to nothing at both painted corners; the lower edges stay.
#     THE IRIS IS LAID AGAIN AS THE ROUND THING IT IS: what was painted and lit is kept; what the lid's paint hid is its own lower half laid over its centre line (its fibres
#     its own) on the ring's own colour by its distance from the centre; a point of light stays where it stands in its iris and is never copied; the dark band the generator
#     painted under the old edge goes. Where an iris has moved, the white goes on from the white beside it.
#     Under the new edge a thin soft shade (the lid's own, on the ball), and along the lower edge a thinner, fainter one (R138): TALLSHADE and TALLLOW, shares of the paint's
#     light taken at the line.
#     THE PLATE GOES UP WITH THE PAINT (out <mesh.npz>): over the old edge the skin climbs forward to the brow at once (2.4 mm in 1.5), so an eye painted on up it would be an
#     iris bent over a step, seen from the side. The skin from the old edge to the new is pushed STRAIGHT BACK onto the plate's own plane (never across the face: no paint is
#     drawn out, the sheet reads as it did straight on), running into the skin over it within TALLRUN mm; its normals are made again from the new shape.
#     The face tool's points for the upper lid go up by the same lift (out <lm3d>), so facerig.py finds the lid where it now is: the lashes on the new edge, the look's slide
#     under it, the lids' sheets from it.
#   eyetall.py <mesh.npz> <lm3d.npy> <sheet.png> <out sheet.png> <out lm3d.npy> <out mesh.npz> <scale> <lift mm> [debug prefix]
#     ALONG THE UPPER LID'S OWN EDGE, ON THE LID'S SKIN (R140, R141: "his eyelid edge can have some shading just a little more", "At the top of his eyes"): a soft shade,
#     TALLLID of the skin's light taken at the edge, a third of that TALLLIDR mm above it and gone by twice that, nothing of it at either corner. (The shade UNDER the edge lies on the dark top of the iris and
#     under the lashes' own line: measured in a flat picture, making it half again as strong changed nothing that is seen. What reads as the lid's edge is the skin beside it.)
#     THE EYE MADE WIDER (R143, the same day, of his whole face: "The eyes dont look right it looks weird"; "i think the eyes need to be expanded horizontally by a little bit too").
#     MEASURED FIRST: each eye is painted 19.3 mm wide from the white's one tip to the other, round an iris 12.3 mm across: the iris fills 64 % of it, where a real eye's fills about
#     half (27 to 28 mm from corner to corner, 4 of them the pink corner by the nose, an iris of 11.7), and it was made 8.4 mm high for R136 and no wider, so it read round. The inner
#     corners stand 39.9 mm apart, two of these eyes' widths; a real face's stand about one and a third. Past both corners the skin runs on smoothly (measured along each corner's own
#     row: no ledge there, the face falls away to the temple and into the hollow by the nose), so the paint may be laid further out.
#     WHAT IT DOES: when the eye is otherwise finished, its paint is DRAWN OUT SIDEWAYS, straight on: nothing of the iris moves (the stretch begins 0.3 mm outside it on each side);
#     from there the white, both lids' edges, their shades and the corner go out, a little at first and by TALLWIDE mm at the outer corner (TALLWIDEIN at the inner), almost evenly
#     (the white is drawn out, never the iris); the skin past each corner makes room over the next 5 times as far, so nothing there is pressed by more than three tenths; and over
#     and under the eye the move runs out to nothing within TALLWFALL mm, so the brow and the cheek stay where they are. The tool's points for the eye's corners and both lids go
#     out with the paint (out <lm3d>), so facerig.py finds the lids, the lashes and the look's slide on the wider eye. Nothing of the shape is moved for it.
#     THE UPPER EDGE AN ALMOND'S (R151, the same day: "The round curve of the eye should be more almond like and eased over the entire curvature of the eye"). The generator
#     painted the lid as a low round dome over the iris; R136's lift was an arch laid on top of that dome, so the edge stayed a round bump over the iris with nearly straight
#     sides down to the corners, and the widening drew those sides out longer. MEASURED (the opening's height every tenth of the eye's width): over the iris the edge was
#     an arc of 7 mm radius, all but the iris's own (6.15: the lid lay round the iris like a cap), and straighter outside it; one even arc from corner to corner over
#     this eye is of 12.6 mm radius. TALLALMOND (0: none; 1: wholly): the upper edge is ONE even curve from corner to corner AS THE EYE WILL STAND AFTER THE WIDENING, on
#     the line between the corners: 4w(1-w) to the power TALLALMQ (1: an even arc, the same bend all the way; more: sharper at the corners), its highest point
#     TALLALMPEAK of the way from the INNER corner (0.46: a little to the nose's side of the middle, as an eye's is), at the height the edge already has over the iris.
#     It only ever raises the edge (the old painted edge is the least it can be): what it shows more of is the white over the iris's shoulders, laid as above.
#   env: TALLALMOND (0) TALLALMPEAK (0.46) TALLALMQ (1.0) TALLWIDE mm (0: none; the outer corner) TALLWIDEIN mm (0; the inner corner) TALLWFALL mm (4.5) TALLSHADE (0.26) TALLREACH mm (0.75: how far under the edge the top shade runs before it is a third of itself) TALLLID (0: none) TALLLIDR mm (1.0: where it is a third of itself) TALLLOW (0.2) TALLBAND mm (1.8) TALLRUN mm (2.0) TALLFOOT mm (0.7) TALLCHECK=1 (more of the measures printed)
import sys, os, numpy as np, cv2
from scipy import ndimage as ndi
from scipy.optimize import least_squares
D = np.load(sys.argv[1], allow_pickle=True); LM = np.load(sys.argv[2]).copy(); tex = cv2.imread(sys.argv[3]).astype(np.float32); SC = float(sys.argv[7]); LIFT = float(sys.argv[8]) / 1000; dbg = sys.argv[9] if len(sys.argv) > 9 else None
STOP = float(os.environ.get('TALLSHADE', '0.26')); SLOW = float(os.environ.get('TALLLOW', '0.2')); BAND = float(os.environ.get('TALLBAND', '1.8')) / 1000
ALM = float(os.environ.get('TALLALMOND', '0')); ALMPEAK = float(os.environ.get('TALLALMPEAK', '0.46')); ALMQ = float(os.environ.get('TALLALMQ', '1.0'))
WIDEO = float(os.environ.get('TALLWIDE', '0')) / 1000; WIDEI = float(os.environ.get('TALLWIDEIN', '0')) / 1000; WFALL = float(os.environ.get('TALLWFALL', '4.5')) / 1000
NOTCH = float(os.environ.get('TALLNOTCH', '0')) / 1000; ROUND = int(os.environ.get('TALLROUND', '0')); WIDES = [float(q_) for q_ in os.environ['TALLWIDES'].split(',')] if os.environ.get('TALLWIDES') else None
REACH = float(os.environ.get('TALLREACH', '0.75')) / 1000; LIDK = float(os.environ.get('TALLLID', '0')); LIDR = float(os.environ.get('TALLLIDR', '1.0')) / 1000; RUN = float(os.environ.get('TALLRUN', '2.0')) / 1000; FOOT = float(os.environ.get('TALLFOOT', '0.7')) / 1000; CHK = bool(os.environ.get('TALLCHECK'))
P = SC * (D['pos'].astype(float) + np.array([0, 1, 0])); ix = D['ix']; uv = D['uv'].astype(float); H, W = tex.shape[:2]; PX = 0.00006
smo = lambda u: (lambda c: c * c * (3 - 2 * c))(np.clip(u, 0, 1)); mm = lambda v: round(float(v) * 1000, 2)
disk = lambda mm_: (lambda r_: (np.hypot(*np.mgrid[-r_:r_ + 1, -r_:r_ + 1]) <= r_))(int(round(mm_ / 1000 / PX)))
EY = [dict(up=[33, 246, 161, 160, 159, 158, 157, 173, 133], lo=[33, 7, 163, 144, 145, 153, 154, 155, 133], iris=468, irisR=[469, 470, 471, 472], inner=1),      # his right eye: its inner corner is its larger x
      dict(up=[362, 398, 384, 385, 386, 387, 388, 466, 263], lo=[362, 382, 381, 380, 374, 373, 390, 249, 263], iris=473, irisR=[474, 475, 476, 477], inner=-1)]
mod = tex.copy(); touched = np.zeros((H, W), np.float32); LMo = LM.copy(); Pn = P.copy()
def measure(e, E):
    a = LM[E['up']]; o = np.argsort(a[:, 0]); ux, uy = a[o, 0], a[o, 1]; b = LM[E['lo']]; o = np.argsort(b[:, 0]); lx, ly = b[o, 0], b[o, 1]; x0, x1 = ux[0], ux[-1]; cyE = a[:, 1].mean()
    X0, X1, Y0, Y1 = x0 - 0.010, x1 + 0.010, cyE - 0.012, cyE + 0.016; nw, nh = int((X1 - X0) / PX), int((Y1 - Y0) / PX)
    c = P[ix]; zf = LM[E['up']][:, 2].min() - 0.02; m = (c[:, :, 0].max(1) > X0) & (c[:, :, 0].min(1) < X1) & (c[:, :, 1].max(1) > Y0) & (c[:, :, 1].min(1) < Y1) & (c[:, :, 2].min(1) > zf); T = np.where(m)[0]
    # the front view: each pixel the paint of the foremost skin there (as lidpaint.py's)
    img = np.zeros((nh, nw, 3), np.float32); zb = np.full((nh, nw), -9.0)
    for t in T:
        p = P[ix[t]]; q = np.stack([(p[:, 0] - X0) / PX, (Y1 - p[:, 1]) / PX], 1); lo_ = np.maximum(np.floor(q.min(0)).astype(int), 0); hi = np.minimum(np.ceil(q.max(0)).astype(int) + 1, [nw, nh])
        if (hi <= lo_).any(): continue
        gx, gy = np.meshgrid(np.arange(lo_[0], hi[0]) + 0.5, np.arange(lo_[1], hi[1]) + 0.5); d = (q[1, 0] - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (q[1, 1] - q[0, 1])
        if abs(d) < 1e-9: continue
        u = ((gx - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (gy - q[0, 1])) / d; v = ((q[1, 0] - q[0, 0]) * (gy - q[0, 1]) - (gx - q[0, 0]) * (q[1, 1] - q[0, 1])) / d; k = (u >= -1e-3) & (v >= -1e-3) & (u + v <= 1.001)
        if not k.any(): continue
        z = p[0, 2] + u * (p[1, 2] - p[0, 2]) + v * (p[2, 2] - p[0, 2]); sl = (slice(lo_[1], hi[1]), slice(lo_[0], hi[0])); k &= z > zb[sl]
        tu = uv[ix[t]]; su = tu[0] + u[..., None] * (tu[1] - tu[0]) + v[..., None] * (tu[2] - tu[0]); s = cv2.remap(tex, (su[..., 0] * W - 0.5).astype(np.float32), (su[..., 1] * H - 0.5).astype(np.float32), cv2.INTER_LINEAR)
        zb[sl] = np.where(k, z, zb[sl]); img[sl] = np.where(k[..., None], s, img[sl])
    seen = zb > -8; gxs = X0 + (np.arange(nw) + 0.5) * PX; gys = Y1 - (np.arange(nh) + 0.5) * PX; GX, GY = np.meshgrid(gxs, gys); rgb = img[..., ::-1] / 255.0; mx_, mn_ = rgb.max(2), rgb.min(2); lum = 0.299 * rgb[..., 0] + 0.587 * rgb[..., 1] + 0.114 * rgb[..., 2]
    # where the eye is painted now (facerig.py eyeEdge's own rule: not skin, or pale), as one piece round the iris; its upper and lower edges column by column
    skin = (mx_ > 0.42) & (rgb[..., 0] > rgb[..., 2] * 1.12); pale = (mx_ - mn_) / np.maximum(mx_, 1e-6) < 0.34; cand = (~skin | pale) & seen & (GY - np.interp(GX, ux, uy) < 0.0004) & (GY - np.interp(GX, lx, ly) > -0.0016) & (GX > x0) & (GX < x1)
    cand = ndi.binary_closing(ndi.binary_opening(cand, np.ones((3, 3))), np.ones((7, 7))); lab, n = ndi.label(cand); ic = LM[E['iris'], :2]; r0 = float(np.mean([np.hypot(*(LM[k, :2] - ic)) for k in E['irisR']]))
    ci, cj = int((ic[0] - X0) / PX), int((Y1 - ic[1]) / PX); li = lab[cj, ci] if lab[cj, ci] else (np.bincount(lab[lab > 0]).argmax() if n else 0); comp = ndi.binary_fill_holes(lab == li)
    # (R166, the night clerk) A PATCH OF LIGHT PAINTED ON THE IRIS IN THE COLOUR OF SKIN is the eye's, not the lid's: it left a bite in the eye's piece, and the iris's rim was read along the
    # bite. A bite with a mouth narrower than twice TALLNOTCH mm is closed; an eye without one keeps its outline
    if NOTCH > 0: comp = ndi.binary_fill_holes(cv2.morphologyEx(np.pad(comp, 40).astype(np.uint8), cv2.MORPH_CLOSE, disk(NOTCH * 1000).astype(np.uint8))[40:-40, 40:-40] > 0) & seen
    okc = comp.sum(0) * PX > 0.0006; cols = np.where(okc)[0]; ia, ib = cols[0], cols[-1]; xa, xb = gxs[ia], gxs[ib]
    top = np.where(okc, gys[np.argmax(comp, 0)], np.nan); bot = np.where(okc, gys[nh - 1 - np.argmax(comp[::-1], 0)], np.nan)
    fillc = lambda v: np.interp(np.arange(nw), cols, v[cols]); sg = 0.0005 / PX; R = ndi.gaussian_filter1d(fillc(top), sg, mode='nearest'); B = ndi.gaussian_filter1d(fillc(bot), sg, mode='nearest'); Rg, Bg = R[None, :], B[None, :]
    # the iris as the round thing it is: its rim on both sides, only where neither lid cuts it nor the generator's dark band hides it; a circle through it, the points far off it left out
    inner = comp & (GY < Rg - BAND) & (GY > Bg + 0.0003); thr, _ = cv2.threshold((np.clip(lum[inner], 0, 1) * 255).astype(np.uint8).reshape(-1, 1), 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
    dark = inner & (lum * 255 < thr) & (np.hypot(GX - ic[0], GY - ic[1]) < 1.35 * r0); lab2, n2 = ndi.label(ndi.binary_opening(dark, np.ones((3, 3)))); irisM = lab2 == (np.bincount(lab2[lab2 > 0]).argmax() if n2 else 0); pts = []
    free = lambda i_, j_: (gys[j_] < R[i_] - BAND - 0.0002) and (gys[j_] > B[i_] + 0.0009)
    for j in range(nh):
        w = np.where(irisM[j])[0]
        if len(w) > 20:
            if free(w[0], j): pts.append((gxs[w[0]] - PX / 2, gys[j]))
            if free(w[-1], j): pts.append((gxs[w[-1]] + PX / 2, gys[j]))
    pts = np.array(pts); cx, cy, rI = ic[0], ic[1], r0; how = 'the tool\'s own'
    if len(pts) >= 30:
        q = pts
        for it in range(3):
            f = lambda s_, q=q: np.hypot(q[:, 0] - s_[0], q[:, 1] - s_[1]) - s_[2]; s = least_squares(f, [ic[0], ic[1], r0], loss='soft_l1', f_scale=0.0002).x; res = np.abs(np.hypot(pts[:, 0] - s[0], pts[:, 1] - s[1]) - s[2]); q = pts[res < 0.00035]
        if 0.0054 <= s[2] <= 0.0066 and np.hypot(s[0] - ic[0], s[1] - ic[1]) < 0.0022: cx, cy, rI = s; how = 'free'
        else:
            s2 = least_squares(lambda s_: np.hypot(q[:, 0] - s_[0], q[:, 1] - s_[1]) - r0, [ic[0], ic[1]], loss='soft_l1', f_scale=0.0002).x
            if np.hypot(s2[0] - ic[0], s2[1] - ic[1]) < 0.0022: cx, cy = s2; how = 'its radius the tool\'s (the free circle: radius %.2f, %.2f mm up)' % (s[2] * 1000, (s[1] - ic[1]) * 1000)
        fit = float(np.sqrt(np.mean((np.hypot(q[:, 0] - cx, q[:, 1] - cy) - rI) ** 2)))
    else: q = pts; fit = float('nan')
    # THE LOWER LID IS ONE SMOOTH LINE: where an iris was painted to its very foot the generator drew the lid's edge dipping round it; an iris laid lower would fill the dip
    # and hang under the lid as a bump (seen in the first cut). The line the lid keeps beside the iris is carried across under it; the dip is closed with the lid's own skin.
    xs_ = gxs - cx; fitc = okc & (gxs > xa + 0.001) & (gxs < xb - 0.001) & (np.abs(xs_) > 0.85 * rI); B2 = B.copy()
    if fitc.sum() > 40:
        pc = np.polyfit(xs_[fitc] * 1000, B[fitc] * 1000, 3); inn = np.abs(xs_) < 1.05 * rI; B2 = np.where(inn, np.maximum(B, np.polyval(pc, xs_ * 1000) / 1000 - 0.0001), B); B2 = np.maximum(ndi.gaussian_filter1d(B2, 0.0004 / PX, mode='nearest'), B)
    cc = int(np.clip((cx - X0) / PX, 0, nw - 1)); B0 = B; B = B2; M = dict(B0=B0, E=E, e=e, img=img, zb=zb, seen=seen, gxs=gxs, gys=gys, GX=GX, GY=GY, rgb=rgb, lum=lum, mx_=mx_, mn_=mn_, comp=comp, R=R, B=B, ia=ia, ib=ib, xa=xa, xb=xb, okc=okc, ic=ic, r0=r0, cx=cx, cy=cy, rI=rI, pts=q, irisM=irisM, free=how == 'free', fit=fit,
        T=T, X0=X0, Y1=Y1, nw=nw, nh=nh, zf=zf, cc=cc, h=float(R[cc] - B[cc]), din=float((xb - cx) if E['inner'] > 0 else (cx - xa)))
    print('eye', e, ': painted', mm(xb - xa), 'mm wide,', mm(M['h']), 'high at its iris (the lower lid\'s line carried', mm((B - B0).max()), 'mm over a dip); the iris by its rim (', len(q), 'of', len(pts), 'points,', how, '): radius', mm(rI), ', misfit', mm(fit), '; its centre', mm(cx - ic[0]), mm(cy - ic[1]), 'mm from the tool\'s,', mm(M['din']), 'from the inner corner; shown from', mm(B[cc] - cy), 'to', mm(R[cc] - cy), ':', round(M['h'] / (2 * rI) * 100), '% of it')
    if CHK:                                             # (R143) what lies at each corner: the painted corner against the tool's, and the skin's height along the corner's own row, from 4 mm inside it to 6 mm past it, against the plate 2 mm inside
        for nm_, xc_, sg_, ci_ in (('its low-x corner', xa, -1, ia), ('its high-x corner', xb, 1, ib)):
            yc_ = 0.5 * (R[ci_] + B[ci_]); jr = int(np.clip((Y1 - yc_) / PX, 0, nh - 1)); col = lambda x_: int(np.clip((x_ - X0) / PX, 0, nw - 1)); z0_ = zb[jr, col(xc_ - sg_ * 0.002)]
            print('   ', nm_, ('(inner)' if sg_ == E['inner'] else '(outer)'), 'at x', mm(xc_), ', the tool\'s', mm(x0 if sg_ < 0 else x1), '(', mm(abs((x0 if sg_ < 0 else x1) - xc_)), 'mm further out ); skin height past it, mm out : mm forward of the plate:',
                  ' '.join('%.1f:%.2f' % (d_ * 1000, (zb[jr, col(xc_ + sg_ * d_)] - z0_) * 1000) for d_ in np.arange(-0.004, 0.0061, 0.001)))
    return M
MS = [measure(e, E) for e, E in enumerate(EY)]
# (R166, the night clerk: TALLROUND) A PERSON'S TWO IRISES ARE ONE SIZE. Where one is read whole by its rim and the other's rim is spoilt (a bite of white in its foot, a patch of light at its side: no
# free circle through it), the second is found again with the first one's radius, the points that lie off the circle left out: with a radius that was not its own its centre was a millimetre out
def spoilt(MS):
    for a, b in ((0, 1), (1, 0)):
        A, M = MS[a], MS[b]
        if A['free'] and not M['free'] and len(M['pts']) >= 20:
            q = M['pts']; s_ = M['ic'][:2] + np.array([0, 0.0015])
            for _ in range(4): d_ = lambda c_, q=q: np.hypot(q[:, 0] - c_[0], q[:, 1] - c_[1]) - A['rI']; s_ = least_squares(d_, s_, loss='soft_l1', f_scale=0.0001).x; r_ = np.abs(np.hypot(M['pts'][:, 0] - s_[0], M['pts'][:, 1] - s_[1]) - A['rI']); q = M['pts'][r_ < 0.00025] if (r_ < 0.00025).sum() >= 14 else q
            if len(q) >= 14 and np.hypot(s_[0] - M['ic'][0], s_[1] - M['ic'][1]) < 0.0035 and float(np.sqrt(np.mean(d_(s_) ** 2))) < 0.00015:
                M['cx'], M['cy'], M['rI'] = float(s_[0]), float(s_[1]), A['rI']; M['cc'] = int(np.clip((M['cx'] - M['X0']) / PX, 0, M['nw'] - 1)); M['h'] = float(M['R'][M['cc']] - M['B'][M['cc']]); M['din'] = float((M['xb'] - M['cx']) if M['E']['inner'] > 0 else (M['cx'] - M['xa'])); M['free'] = True
                print('eye', b, ': its iris found again with the other one\'s radius', mm(A['rI']), 'on', len(q), 'of', len(M['pts']), 'points; centre', mm(M['cx'] - M['ic'][0]), mm(M['cy'] - M['ic'][1]), 'mm from the tool\'s;', mm(M['h']), 'high at it')
if ROUND:
    spoilt(MS); bad_ = [e for e, M in enumerate(MS) if not (M['free'] or M['fit'] < 0.0006)]      # (Ryan's, painted a little pointed at the foot, lie 0.34 mm off their circles and are laid as they always were; the night clerk's misread one lay 1.9 off, Grace's egg-shaped 1.6)
    for M in MS: M['round'] = M['free'] or M['fit'] < 0.0003
    if bad_:                                            # (an iris laid by a circle that is not its own came out with a bite of white in its foot: never silently)
        print('STOPPED: the iris of eye', ' and '.join(str(e) for e in bad_), 'could not be found by its rim (the best circle lies', ' and '.join(str(mm(MS[e]['fit'])) for e in bad_), 'mm off it): it is painted too far from round, or its paint is too coarse. A finer sheet, or that iris mended in the paint first'); sys.exit(3)
if os.environ.get('TALLMEASURE'): sys.exit(0)
# ONE MEASURE FOR BOTH
Ht = float(np.mean([M['h'] for M in MS])) + LIFT; rs = float(np.mean([M['rI'] for M in MS])); din = float(np.mean([M['din'] for M in MS]))
print('both eyes to one measure:', mm(Ht), 'mm high at the iris; the iris', mm(2 * rs), 'mm across, its foot', mm(FOOT), 'under the lower lid, its top', mm(2 * rs - Ht - FOOT), 'under the upper,', mm(din), 'from the inner corner')
RINGS = None
def paint(M, probe=False):
    e, E = M['e'], M['E']; img, zb, seen, gxs, gys, GX, GY, rgb, lum, mx_, mn_, comp, R, B, ia, ib, xa, xb, ic, cx, cy, rI, X0, Y1, nw, nh = (M[k] for k in 'img zb seen gxs gys GX GY rgb lum mx_ mn_ comp R B ia ib xa xb ic cx cy rI X0 Y1 nw nh'.split())
    Rg, Bg = R[None, :], B[None, :]; cc = M['cc']; sc = rs / rI; B0 = M['B0']; dip = (B - B0)[None, :]
    if dip.max() > 1e-5:                                # the lid's own skin drawn up into the dip (a slide straight up, running out 2.5 mm under the line)
        ysrc = GY - dip * smo((GY - (Bg - 0.0025)) / 0.0025) * (GY < Bg + 0.0002); img0 = img; img = np.where((GY < Bg + 0.0002)[..., None], cv2.remap(img, np.broadcast_to(np.arange(nw, dtype=np.float32)[None], (nh, nw)).copy(), ((Y1 - ysrc) / PX - 0.5).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE), img); M['img0'] = img0
    nx = (xb - din) if E['inner'] > 0 else (xa + din); ny = B[cc] + rs - FOOT                             # where the iris's centre goes
    for _ in range(2): c2 = int(np.clip((nx - X0) / PX, 0, nw - 1)); ny = B[c2] + rs - FOOT
    dI = np.hypot(GX - cx, GY - cy); dN = np.hypot(GX - nx, GY - ny)
    # the new upper edge: up by what this eye lacks at its iris, to nothing at both painted corners; never so high that less than 1.7 mm of the iris's top stays under the lid
    uu = np.clip((gxs - xa) / (xb - xa), 0, 1); arch = np.sin(np.pi * uu) ** 1.25; L1 = (Ht - (R[c2] - B[c2])) / max(arch[c2], 0.5); R2 = R + L1 * arch
    R2 = np.where(np.abs(gxs - nx) < rs * 0.55, np.minimum(R2, np.maximum(ny + rs - 0.0017, R)), R2); R2a = R2
    # (R143) how far the finished paint will be drawn out sideways at each place (nothing of the iris; the corners by dLo and dHi): said here, before the edge is shaped
    kw_ = WIDES[e] if WIDES else 1.0; dLo, dHi = (WIDEO * kw_, WIDEI * kw_) if E['inner'] > 0 else (WIDEI * kw_, WIDEO * kw_); aLo, aHi = nx - rs - 0.0003, nx + rs + 0.0003
    def one(s_, c_, d_, room):                          # how far the paint s_ metres out from the iris's side goes: c_ the corner's own distance, d_ what the corner goes out by
        if d_ <= 0: return np.zeros_like(s_)
        run = min(max(0.004, 5 * d_), room - c_ - 0.0015); t_ = np.clip(s_ / c_, 0, 1)
        return d_ * np.where(s_ <= c_, t_ ** 1.25, np.where(s_ <= c_ + 0.0005, 1.0, 1 - smo((s_ - c_ - 0.0005) / run)))
    dispx = lambda x_: one(x_ - aHi, xb - aHi, dHi, gxs[-1] - aHi) - one(aLo - x_, aLo - xa, dLo, aLo - gxs[0])
    if ALM > 0:                                         # (R151) one even curve from corner to corner as the eye will stand, at the height the edge has over the iris
        u2 = np.clip((gxs + dispx(gxs) - (xa - dLo)) / ((xb + dHi) - (xa - dLo)), 0, 1); yA, yB = 0.5 * (R[ia] + B[ia]), 0.5 * (R[ib] + B[ib]); yc = yA + (yB - yA) * u2
        pk = ALMPEAK if E['inner'] < 0 else 1 - ALMPEAK; w_ = u2 ** (np.log(0.5) / np.log(pk)); sh_ = (4 * w_ * (1 - w_)) ** ALMQ
        A_ = yc + (R2[c2] - yc[c2]) / max(float(sh_[c2]), 0.5) * sh_; R2 = R2 + ALM * (np.maximum(A_, R) - R2)
    if CHK: print('eye', e, ': the opening\'s height across the eye, mm, a tenth of its width apart from its low-x corner: as it was shaped', ' '.join('%.1f' % ((R2a[int(ia + (ib - ia) * q_)] - B[int(ia + (ib - ia) * q_)]) * 1000) for q_ in np.arange(0.1, 0.95, 0.1)), '; now', ' '.join('%.1f' % ((max(R2[int(ia + (ib - ia) * q_)], R[int(ia + (ib - ia) * q_)]) - B[int(ia + (ib - ia) * q_)]) * 1000) for q_ in np.arange(0.1, 0.95, 0.1)))
    R2 = ndi.gaussian_filter1d(np.maximum(R2, R), 0.0003 / PX, mode='nearest'); lift = (R2 - R) * ((gxs >= xa) & (gxs <= xb)); R2g = R2[None, :]
    # the iris whole, where it stands now: what is painted and lit kept; the rest its own lower half over its centre line, on the ring's own colour by its distance from the centre
    hl = (dI < 0.85 * rI) & comp & (mx_ - mn_ < 0.16) & (lum > np.median(lum[M['irisM']]) + 0.05); hl = ndi.binary_opening(hl, np.ones((3, 3))); labh, nhl = ndi.label(hl); keep = np.zeros_like(hl)
    for q_ in range(1, nhl + 1):                        # (the eye's own point of light; a rim of light the generator left along the OLD edge goes with that edge)
        w_ = np.where(labh == q_)
        if gys[w_[0].min()] < R[int(np.mean(w_[1]))] - 0.00045: keep[w_] = True
    src = cv2.inpaint(np.clip(img, 0, 255).astype(np.uint8), ndi.binary_dilation(hl, disk(0.45)).astype(np.uint8) * 255, 9, cv2.INPAINT_TELEA).astype(np.float32)
    ys = np.maximum(R - BAND, B + 0.45 * (R - B)); ysg = ys[None, :]; good = comp & (GY < ysg - 0.00005) & (GY > Bg + 0.00025)      # the eye's paint as it is lit, away from both edges
    nb = int((rI + 0.0012) / 0.00008) + 1; bins = np.clip((dI / 0.00008).astype(int), 0, nb - 1); prof = np.full((nb, 3), np.nan)
    for k in range(nb):
        w = good & (bins == k)
        if w.sum() >= 10: q_ = src[w]; o_ = np.argsort(q_.sum(1)); prof[k] = q_[o_[int(0.2 * len(o_)):max(int(0.6 * len(o_)), int(0.2 * len(o_)) + 1)]].mean(0)
    okp = ~np.isnan(prof[:, 0]); prof = np.stack([np.interp(np.arange(nb), np.where(okp)[0], prof[okp, c_]) for c_ in range(3)], 1); prof = ndi.gaussian_filter1d(prof, 1.2, axis=0, mode='nearest'); Pd = prof[bins]
    if probe: return np.stack([np.interp(np.linspace(0, 1, 101) * rI, (np.arange(nb) + 0.5) * 0.00008, prof[:, c_]) for c_ in range(3)], 1)
    mj = np.clip(np.round((Y1 - (2 * cy - GY)) / PX - 0.5).astype(int), 0, nh - 1); ii = np.broadcast_to(np.arange(nw)[None], (nh, nw)); mirror = src[mj, ii]; mok = good[mj, ii] & (GY > cy + 0.0001)
    # (the ring's colour by its distance from the centre carries the LIGHT; the lower half laid over the centre line gives only its fibres: laid whole, the lit side of the
    #  lower half stood over the centre as a pale band with a straight foot)
    synth = np.where(mok[..., None], Pd + 0.8 * (mirror - cv2.GaussianBlur(mirror, (0, 0), 0.0005 / PX)), Pd)
    # (no step where the kept paint meets what is laid: column by column, what is laid takes the kept paint's own light at the join, and its own again 1.5 mm over it)
    jn = comp & (GY < ysg) & (GY > ysg - 0.0006) & (dI < rI - 0.0003); la = np.where(jn, img.mean(2), 0).sum(0); lb = np.where(jn, synth.mean(2), 0).sum(0); gcol = np.where(jn.sum(0) > 3, la / np.maximum(lb, 1e-3), 1.0)
    gcol = ndi.gaussian_filter1d(np.clip(gcol, 0.6, 1.25), 0.0006 / PX, mode='nearest'); synth = synth * (1 + (gcol[None, :] - 1) * (1 - smo((GY - ysg) / 0.0015)))[..., None]
    wo = comp * smo((ysg - 0.0001 - GY) / 0.0005) * smo((GY - Bg - 0.0002) / 0.0004); wo = np.maximum(wo, cv2.GaussianBlur(ndi.binary_dilation(keep, disk(0.30)).astype(np.float32), (0, 0), 1.5))[..., None]
    if M.get('round'):
        # (a bite of the white or of the lid in the iris, reaching in from outside its rim: the ring's own colour there; a light painted inside the ring is kept)
        lp = np.interp(dI, (np.arange(nb) + 0.5) * 0.00008, (prof[:, ::-1] / 255.0) @ [0.299, 0.587, 0.114]); lw = float(np.median(lum[good & (dI > rI + 0.0006)])) if (good & (dI > rI + 0.0006)).sum() > 50 else 0.7
        pal = seen & (dI < rI + 0.0006) & (GY < Rg - 0.0002) & (lum > lp + 0.35 * np.maximum(lw - lp, 0.05)); labb, nbb = ndi.label(pal); out_ = np.unique(labb[pal & (dI > rI + 0.0002)]); bite = np.isin(labb, out_[out_ > 0]) & (dI < rI - 0.00005)
        if bite.any(): bw = np.clip(cv2.GaussianBlur(ndi.binary_dilation(bite, disk(0.22)).astype(np.float32), (0, 0), 0.0001 / PX) * 1.3, 0, 1)[..., None]; wo = wo * (1 - bw); print('eye', e, ': a bite of', round(float(bite.sum()) * PX * PX * 1e6, 2), 'sq mm in the iris\'s rim painted as its ring is')
        # (along the lower lid the ring laid there takes the light of the paint kept just over it: a ring lit from the side was drawn as a pale band along the lid)
        jb = comp & (wo[..., 0] > 0.9) & (GY > Bg + 0.0005) & (GY < Bg + 0.0014) & (dI < rI - 0.0003); la = np.where(jb, img.mean(2), 0).sum(0); lb = np.where(jb, synth.mean(2), 0).sum(0); kb_ = jb.sum(0) > 3
        if kb_.sum() > 10: gb = ndi.gaussian_filter1d(np.interp(np.arange(nw), np.where(kb_)[0], np.clip(la[kb_] / np.maximum(lb[kb_], 1e-3), 0.45, 1.25)), 0.0004 / PX, mode='nearest'); synth = synth * (1 + (gb[None, :] - 1) * (1 - smo((GY - Bg - 0.0009) / 0.0010)))[..., None]
    patch = img * wo + synth * (1 - wo)
    if RINGS is not None:
        # (and its colour: a person's two irises are one colour, each ring brought to the mean of the two; the lights and the fibres painted in each are its own)
        t_ = dI / rI; k_ = np.stack([np.interp(t_, np.linspace(0, 1, 101), np.clip(RINGS[2][:, c_] / np.maximum(RINGS[e][:, c_], 4), 0.6, 1.7)) for c_ in range(3)], 2); patch = np.clip(patch * (1 + (k_ - 1) * smo((rI - 0.0001 - dI) / 0.0004)[..., None]), 0, 255)
    aI = smo((rI + 0.00055 - dI) / 0.0005).astype(np.float32)
    # ...laid where it belongs, at the one size: each place of the new eye reads the iris at the same place from its centre
    qi = ((cx + (GX - nx) / sc - X0) / PX - 0.5).astype(np.float32); qj = ((Y1 - (cy + (GY - ny) / sc)) / PX - 0.5).astype(np.float32)
    irisN = cv2.remap(patch.astype(np.float32), qi, qj, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); aN = cv2.remap(aI, qi, qj, cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=0)[..., None]
    # the white: from the white beside it, wherever the eye now shows it
    whites = good & (dI > rI + 0.00035); idx = ndi.distance_transform_edt(~whites, return_distances=False, return_indices=True); wh = src[tuple(idx)]
    zone = (GX > xa - 0.0005) & (GX < xb + 0.0005) & (GY > Bg - 0.0002) & (GY < R2g + 0.0004); wk = (whites | zone).astype(np.float32); sgw = 0.00035 / PX
    wh = cv2.GaussianBlur(wh * wk[..., None], (0, 0), sgw) / np.maximum(cv2.GaussianBlur(wk, (0, 0), sgw), 1e-4)[..., None]
    base = irisN * aN + wh * (1 - aN); rs_ = np.random.RandomState(11 + e); grain = (cv2.GaussianBlur(rs_.randn(nh, nw).astype(np.float32), (0, 0), 1.2) * 2.0)[..., None]
    over = smo((GY - ny) / np.maximum(R2g - ny, 0.0005)) * (dN < rs + 0.0006)                             # the iris's upper half sits under the lid: a little less light all over it
    t_ = np.clip(R2g - GY, 0, None); sh = (1 - STOP * np.exp(-(t_ / REACH) ** 1.6)) * (1 - 0.10 * over); new = (base + grain * (1 - wo * aN)) * sh[..., None]
    # what is laid: the strip over the old band, and wherever an iris was or now is; inside the new opening only, and NOTHING in the last twelfth of the eye at either corner
    # (the lids' own sheets end a little inside the painted corners: a shade laid out to the inner corner stood over the shut lid's end as a dark notch, seen in the game)
    km = np.maximum(smo((GY - ysg) / 0.0005), np.maximum(smo((rI + 0.0009 - dI) / 0.0003), smo((rs + 0.0009 - dN) / 0.0003)))[..., None]; cw = smo(np.minimum(uu, 1 - uu) / 0.08)[None, :, None]
    aa = (np.clip((R2g - GY) / PX / 2.5 + 0.5, 0, 1) * np.clip((GY - Bg) / PX / 2.5 + 0.5, 0, 1) * ((GX >= xa) & (GX <= xb)))[..., None]; k = km * cw * aa; out = img * (1 - k) + new * k
    # (R138) the thin faint line along the lower edge, and nothing else touched there
    kb = SLOW * np.exp(-((GY - Bg) / 0.00032) ** 2) * (np.sin(np.pi * uu) ** 0.5)[None, :] * ((GX >= xa) & (GX <= xb)); out = out * (1 - kb[..., None])
    # (R140, R141) the soft shade along the upper lid's edge, on the lid's own skin: full at the edge, a third of itself LIDR above it, faded out toward both corners
    if LIDK > 0:
        ku = LIDK * np.exp(-(np.clip(GY - R2g, 0, None) / LIDR) ** 1.5) * (GY >= R2g) * smo(np.minimum(uu, 1 - uu) / 0.14)[None, :] * ((GX >= xa) & (GX <= xb)); out = out * (1 - ku[..., None])
    # (R143) THE EYE MADE WIDER: the finished paint drawn out sideways past both corners (the head of this file says what was measured and how it goes)
    wide = None
    if WIDEO > 0 or WIDEI > 0:
        yLo, yHi = float(B.min()) - 0.0015, float(R2.max()) + 0.0015; rowk = lambda y_: smo((y_ - (yLo - WFALL)) / WFALL) * smo(((yHi + WFALL) - y_) / WFALL)
        Dx = dispx(gxs); wy = rowk(gys); mapx = np.empty((nh, nw), np.float32)
        for j in range(nh):
            xp = gxs + Dx * wy[j]; assert (np.diff(xp) > 0).all(), 'the stretch folds the paint over itself'
            mapx[j] = (np.interp(gxs, xp, gxs) - X0) / PX - 0.5
        mapy = np.broadcast_to(np.arange(nh, dtype=np.float32)[:, None], (nh, nw)).copy(); unw = out
        out = cv2.remap(out.astype(np.float32), mapx, mapy, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); out = np.where(seen[..., None], out, unw)
        wide = lambda x_, y_: x_ + dispx(np.asarray(x_, float)) * rowk(np.asarray(y_, float))
        ncomp = cv2.remap(comp.astype(np.float32), mapx, mapy, cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=0) > 0.5; okn = ncomp.sum(0) * PX > 0.0006; cn = np.where(okn)[0]
        # (what the wider eye's paint now lies on: the skin's height in the new strip against the eye's own plate carried out, a smooth surface through the old eye's skin)
        core = ndi.binary_erosion(comp, disk(0.5)); Mq = lambda m_: np.stack([np.ones(int(m_.sum())), GX[m_] - cx, GY[m_] - cy, (GX[m_] - cx) ** 2, (GY[m_] - cy) ** 2, (GX[m_] - cx) * (GY[m_] - cy)], 1)
        cq, *_ = np.linalg.lstsq(Mq(core), zb[core], rcond=None); ring = ncomp & ~comp & seen; over_ = (zb[ring] - Mq(ring) @ cq) if ring.any() else np.zeros(1)
        print('eye', e, ': made wider by', mm(dLo), 'mm at its low-x corner and', mm(dHi), 'at its high-x: painted', mm(gxs[cn[-1]] - gxs[cn[0]]), 'mm wide now; its new strips\' skin stands', mm(np.percentile(over_, 95)), 'mm before the eye\'s own plate carried out (95 in 100 of it under that;', mm(over_.max()), 'at the most; the plate\'s own misfit', mm(np.sqrt(np.mean((zb[core] - Mq(core) @ cq) ** 2))), ')')
    chg = (np.abs(out - img).max(2) > 0.4) & seen; soft = np.clip(cv2.GaussianBlur(ndi.binary_dilation(chg, np.ones((5, 5))).astype(np.float32), (0, 0), 1.0) * 1.6, 0, 1)
    print('eye', e, ': raised by', mm(lift.max()), 'mm; now', mm(R2[c2] - B[c2]), 'high at its iris; the iris', mm(2 * rI * sc), 'across (x', round(sc, 3), '), moved', mm(nx - cx), 'across and', mm(ny - cy), 'up: shown from', mm(B[c2] - ny), 'to', mm(R2[c2] - ny))
    if dbg:
        c0, c1, r0_, r1_ = max(ia - 60, 0), min(ib + 60, nw), max(int((Y1 - R2.max()) / PX) - 70, 0), min(int((Y1 - B.min()) / PX) + 50, nh); z4 = lambda a_: cv2.resize(np.clip(a_[r0_:r1_, c0:c1], 0, 255).astype(np.uint8), None, fx=4, fy=4, interpolation=cv2.INTER_CUBIC)
        cv2.imwrite(dbg + f'{e}-before.png', z4(img)); cv2.imwrite(dbg + f'{e}-after.png', z4(out)); fit = z4(img).copy(); P4 = lambda x_, y_: (int(round(((x_ - X0) / PX - c0) * 4)), int(round(((Y1 - y_) / PX - r0_) * 4)))
        cv2.circle(fit, P4(cx, cy), int(round(rI / PX * 4)), (0, 255, 0), 1); cv2.circle(fit, P4(cx, cy), 3, (0, 255, 0), -1); cv2.circle(fit, P4(nx, ny), int(round(rs / PX * 4)), (255, 0, 255), 1); cv2.circle(fit, P4(nx, ny), 3, (255, 0, 255), -1)
        for q_ in M['pts']: cv2.circle(fit, P4(q_[0], q_[1]), 1, (255, 255, 255), -1)
        for arr, colr in ((R, (0, 0, 255)), (B, (0, 0, 255)), (R2, (0, 255, 255))):
            for i_ in range(ia, ib, 2): cv2.circle(fit, P4(gxs[i_], arr[i_]), 1, colr, -1)
        cv2.imwrite(dbg + f'{e}-fit.png', fit)
    # back onto the sheet, texel by texel (as lidpaint.py's)
    for t in M['T']:
        p = P[ix[t]]; q = uv[ix[t]] * [W, H]; lo_ = np.maximum(np.floor(q.min(0) - 1).astype(int), 0); hi = np.minimum(np.ceil(q.max(0) + 1).astype(int) + 1, [W, H])
        if (hi <= lo_).any() or (hi - lo_).max() > 400: continue
        hx, hyy = np.meshgrid(np.arange(lo_[0], hi[0]) + 0.5, np.arange(lo_[1], hi[1]) + 0.5); d = (q[1, 0] - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (q[1, 1] - q[0, 1])
        if abs(d) < 1e-9: continue
        u = ((hx - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (hyy - q[0, 1])) / d; v = ((q[1, 0] - q[0, 0]) * (hyy - q[0, 1]) - (hx - q[0, 0]) * (q[1, 1] - q[0, 1])) / d
        r = 1.2 / max(abs(d) ** 0.5, 1); kk = (u >= -r) & (v >= -r) & (u + v <= 1 + r)
        if not kk.any(): continue
        X = p[0, 0] + u * (p[1, 0] - p[0, 0]) + v * (p[2, 0] - p[0, 0]); Y = p[0, 1] + u * (p[1, 1] - p[0, 1]) + v * (p[2, 1] - p[0, 1]); mxx, myy = ((X - X0) / PX - 0.5).astype(np.float32), ((Y1 - Y) / PX - 0.5).astype(np.float32)
        s = cv2.remap(out.astype(np.float32), mxx, myy, cv2.INTER_LINEAR); a_ = cv2.remap(soft, mxx, myy, cv2.INTER_LINEAR); sl = (slice(lo_[1], hi[1]), slice(lo_[0], hi[0]))
        g_ = kk & (a_ > 0.02); mod[sl] = np.where(g_[..., None], mod[sl] * (1 - a_[..., None]) + s * a_[..., None], mod[sl]); touched[sl] = np.maximum(touched[sl], g_)
    # the plate goes up with the paint: the skin from the old edge to the new pushed straight back onto the plate's own plane (fitted to its upper 3 mm)
    pl = comp & seen & (GY < Rg - 0.0003) & (GY > Rg - 0.0030); co, *_ = np.linalg.lstsq(np.stack([np.ones(int(pl.sum())), GX[pl] - cx, GY[pl] - cy], 1), zb[pl], rcond=None)
    def push(x, y, z):
        l_ = np.interp(x, gxs, lift); r_ = np.interp(x, gxs, R); w = smo((y - (r_ - 0.0004)) / 0.0004) * (1 - smo((y - (r_ + l_ + 0.0001)) / RUN)) * smo(l_ / 0.0004) * ((x > xa) & (x < xb))
        return w * np.clip(z - (co[0] + co[1] * (x - cx) + co[2] * (y - cy)), 0, None)
    sel = np.where((P[:, 0] > xa) & (P[:, 0] < xb) & (P[:, 1] > B.min()) & (P[:, 1] < R2.max() + RUN + 0.0005) & (P[:, 2] > M['zf']))[0]; dz = push(P[sel, 0], P[sel, 1], P[sel, 2]); Pn[sel, 2] -= dz
    print('   the plate carried up: the skin pushed back by', mm(dz.max()), 'mm at the most, over', int((dz > 1e-5).sum()), 'points')
    # the tool's points for the upper lid go up with the edge (their height the new skin's own there)
    for i_ in E['up'][1:-1]:
        x_ = LM[i_, 0]; l_ = float(np.interp(x_, gxs, lift)); LMo[i_, 1] = LM[i_, 1] + l_; jj, i2 = int(np.clip((Y1 - LMo[i_, 1]) / PX, 0, nh - 1)), int(np.clip((x_ - X0) / PX, 0, nw - 1))
        if zb[jj, i2] > -8: LMo[i_, 2] = zb[jj, i2] - float(push(np.array([x_]), np.array([LMo[i_, 1]]), np.array([zb[jj, i2]]))[0])
    if wide is not None:                                # (R143) the corners and both lids' points go out with the paint; each takes the skin's own height where it now stands
        for i_ in dict.fromkeys(E['up'] + E['lo']):
            x_ = float(wide(LMo[i_, 0], LMo[i_, 1])); jj, i2 = int(np.clip((Y1 - LMo[i_, 1]) / PX, 0, nh - 1)), int(np.clip((x_ - X0) / PX, 0, nw - 1)); LMo[i_, 0] = x_
            if zb[jj, i2] > -8: LMo[i_, 2] = zb[jj, i2] - float(push(np.array([x_]), np.array([LMo[i_, 1]]), np.array([zb[jj, i2]]))[0])
if ROUND and all(M['round'] for M in MS): RINGS = [paint(M, probe=True) for M in MS]; RINGS.append((RINGS[0] + RINGS[1]) / 2); print('the two irises\' rings brought to one colour: light', ' and '.join('%.0f' % q_[20:90].mean() for q_ in RINGS[:2]), 'to', round(float(RINGS[2][20:90].mean())))
for M in MS: paint(M)
# the normals of what moved, from the new shape (points at one place are one point: a paint seam is not a crease)
mv = np.abs(Pn[:, 2] - P[:, 2]) > 1e-6; nor = D['nor'].astype(np.float32).copy()
if mv.any():
    tri = ix[mv[ix].any(1)]; vs = np.unique(tri); key = np.round(P[vs] * 2e5).astype(np.int64); _, g = np.unique(key, axis=0, return_inverse=True); g = g.ravel(); gi = np.full(len(P), -1, np.int64); gi[vs] = g
    fn = np.cross(Pn[tri[:, 1]] - Pn[tri[:, 0]], Pn[tri[:, 2]] - Pn[tri[:, 0]]); acc = np.zeros((g.max() + 1, 3))
    for k_ in range(3): np.add.at(acc, gi[tri[:, k_]], fn)
    cntT = np.zeros(g.max() + 1, np.int64); allT = np.zeros(len(P), np.int64); np.add.at(allT, ix.ravel(), 1); np.add.at(cntT, gi[tri.ravel()], 1); tot = np.zeros(g.max() + 1, np.int64); np.add.at(tot, g, allT[vs]); full_ = cntT == tot      # (only points ALL of whose triangles were read)
    nn = acc / np.maximum(np.linalg.norm(acc, axis=1, keepdims=True), 1e-20); okv = mv[vs] & full_[g]; nor[vs[okv]] = nn[g[okv]].astype(np.float32)
    print('normals made again on', int(okv.sum()), 'points, turned by', round(float(np.degrees(np.arccos(np.clip((nor[vs[okv]] * D['nor'][vs[okv]]).sum(1), -1, 1))).max()), 0), 'degrees at the most')
pos = D['pos'].astype(np.float64).copy(); pos[:, 2] = np.where(mv, Pn[:, 2] / SC, pos[:, 2]); np.savez_compressed(sys.argv[6], **{k_: D[k_] for k_ in D.files if k_ not in ('pos', 'nor')}, pos=pos, nor=nor.astype(np.float64))
cv2.imwrite(sys.argv[4], np.clip(mod, 0, 255).astype(np.uint8)); np.save(sys.argv[5], LMo); print('texels touched', int(touched.sum()), '; the upper lid\'s points raised by', mm(np.abs(LMo - LM)[:, 1].max()), 'mm at the most' + ('' if not (WIDEO > 0 or WIDEI > 0) else ', the eyes\' points moved out by ' + str(mm(np.abs(LMo - LM)[:, 0].max())) + ' mm at the most'))
