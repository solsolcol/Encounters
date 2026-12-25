# tools/face/lidpaint.py · HER LIDS CLEANED: the lashes painted on the skin above each upper lid are taken out of the sheet (the skin
#   there made whole from the skin round it), so a lid can close as clean skin; facerig.py gives her real lashes on the lid's edge.
#   Worked in the face's own front view and laid back on the sheet texel by texel, so a paint seam changes nothing.
#   lidpaint.py <mesh.npz> <lm3d.npy> <tex.png> <out.png> [scale] [debug prefix]
import sys, numpy as np, cv2
D = np.load(sys.argv[1], allow_pickle=True); LM = np.load(sys.argv[2]); tex = cv2.imread(sys.argv[3]).astype(np.float32); SC = float(sys.argv[5]) if len(sys.argv) > 5 else 0.81; dbg = sys.argv[6] if len(sys.argv) > 6 else None
P = SC * (D['pos'].astype(float) + np.array([0, 1, 0])); ix = D['ix']; uv = D['uv'].astype(float); H, W = tex.shape[:2]; PX = 0.00006   # 0.06 mm a pixel in the front view
EY = [([33, 246, 161, 160, 159, 158, 157, 173, 133], [33, 7, 163, 144, 145, 153, 154, 155, 133]), ([362, 398, 384, 385, 386, 387, 388, 466, 263], [362, 382, 381, 380, 374, 373, 390, 249, 263])]
mod = tex.copy(); touched = np.zeros((H, W), np.float32)
for e, (up, lo) in enumerate(EY):
    a = LM[up]; o = np.argsort(a[:, 0]); ux, uy = a[o, 0], a[o, 1]; x0, x1 = ux[0], ux[-1]; w = x1 - x0; cy = a[:, 1].mean()
    X0, X1, Y0, Y1 = x0 - 0.014, x1 + 0.014, cy - 0.012, cy + 0.024; nw, nh = int((X1 - X0) / PX), int((Y1 - Y0) / PX)
    c = P[ix]; zf = LM[up][:, 2].min() - 0.02; m = (c[:, :, 0].max(1) > X0) & (c[:, :, 0].min(1) < X1) & (c[:, :, 1].max(1) > Y0) & (c[:, :, 1].min(1) < Y1) & (c[:, :, 2].min(1) > zf); T = np.where(m)[0]
    # the front view: each pixel the paint of the nearest skin (a z buffer over the eye's triangles)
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
    # what to clean: the skin from the lid's own edge (its dark line kept, 0.35 mm) up to 6.4 mm over it, wherever it is darker than the skin round it
    gx = X0 + (np.arange(nw) + 0.5) * PX; gy = Y1 - (np.arange(nh) + 0.5) * PX; GX, GY = np.meshgrid(gx, gy); hy = GY - np.interp(GX, ux, uy); uu = (GX - x0) / w
    zone = (hy > 0.00035) & (hy < 0.0066 * np.clip(np.minimum(uu, 1 - uu) / 0.12 + 0.45, 0, 1)) & (uu > -0.16) & (uu < 1.10)
    zone |= (np.abs(hy) < 0.0050) & ((uu < -0.005) & (uu > -0.20) | (uu > 1.005) & (uu < 1.12))
    L = cv2.cvtColor(np.clip(img, 0, 255).astype(np.uint8), cv2.COLOR_BGR2LAB)[..., 0].astype(np.float32); base = cv2.morphologyEx(L, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (61, 61))); base = cv2.GaussianBlur(base, (0, 0), 14)
    lash = zone & (L < base - 7); lash = cv2.dilate(lash.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0; lash &= zone
    fill = np.clip(img, 0, 255).astype(np.uint8); fill = cv2.inpaint(fill, (lash.astype(np.uint8) * 255), 9, cv2.INPAINT_TELEA).astype(np.float32)
    # (R71's second pass: strokes left at both corners and streaks on the closed lid: the WHOLE lid is one clean skin now, laid between the skin
    #  over it and a lid's own soft shade by a harmonic fill, with the fine grain of the skin round it)
    lash = (hy > -0.0011) & (hy < 0.0070 * np.clip(np.minimum(uu, 1 - uu) / 0.16 + 0.50, 0, 1)) & (uu > -0.17) & (uu < 1.15)
    # (BESIDE THE CORNERS THE CLEANING RUNS OUT SOFTLY, AND NOT UNDER THE EYE'S LINE (22 Dec 2026). The two boxes beside the corners were cleaned 5 mm down as well as up and
    #  laid in with an edge a sixth of a millimetre soft: a straight step 5 mm long under each inner corner, where the cleaned skin met the skin as painted. Seen on both
    #  faces close up and first taken for the generator's own seam; laid beside the sheet as generated, it was this tool's. No upper lash is painted under the eye's line,
    #  so nothing is cleaned more than a millimetre and a half under it; and the boxes are laid in over most of a millimetre)
    side = (hy > -0.0015) & (hy < 0.0052) & ((uu < -0.004) & (uu > -0.21) | (uu > 1.004) & (uu < 1.17)); main = lash.copy(); lash |= side
    soft = np.maximum(cv2.GaussianBlur(main.astype(np.float32), (0, 0), 2.6), np.minimum(cv2.GaussianBlur(side.astype(np.float32), (0, 0), 14.0) * 1.35, 1.0))
    seen = zb > -8; k0 = lash | ~seen; F = np.clip(img, 0, 255).astype(np.float32); near = cv2.dilate(k0.astype(np.uint8), np.ones((25, 25), np.uint8)) > 0; ring = near & ~k0 & (hy > 0.004); skin_ = np.median(F[ring], 0)
    # what the fill reads: the skin over and beside the lid only; under it (the eye, the lower lid) a lid's own tone, a little warmer and darker than the skin
    edge = np.array([0.80, 0.80, 0.86], np.float32) * skin_; F[k0] = skin_; low = (hy <= -0.0011) & (uu > -0.02) & (uu < 1.02); hold = ~k0 | low; G = F.copy(); G[low] = edge
    sc = 4; g_ = cv2.resize(G, (nw // sc, nh // sc), interpolation=cv2.INTER_AREA); h_ = cv2.resize(hold.astype(np.float32), (nw // sc, nh // sc), interpolation=cv2.INTER_AREA) > 0.99; f0 = g_.copy()
    for _ in range(2600): b_ = cv2.blur(g_, (3, 3), borderType=cv2.BORDER_REPLICATE); g_ = np.where(h_[..., None], f0, b_)
    fill = cv2.GaussianBlur(cv2.resize(g_, (nw, nh), interpolation=cv2.INTER_CUBIC), (0, 0), 2.0); rs = np.random.RandomState(5 + e); g = cv2.GaussianBlur(rs.randn(nh, nw).astype(np.float32), (0, 0), 1.4) * 5.0
    fold = np.exp(-((hy - 0.0046) / 0.00055) ** 2) * np.clip(np.minimum(uu, 1 - uu) / 0.2, 0, 1) * 0.10                    # her eyelid's fold, a soft line over it
    fill = (fill + g[..., None]) * (1 - fold[..., None]); k = soft[..., None]; clean = img * (1 - k) + fill * k
    if dbg: cv2.imwrite(dbg + f'{e}-before.png', img); cv2.imwrite(dbg + f'{e}-after.png', clean)
    # back onto the sheet: every texel of these triangles that stands in the zone takes the front view's paint where it was cleaned
    for t in T:
        p = P[ix[t]]; q = uv[ix[t]] * [W, H]; lo_ = np.maximum(np.floor(q.min(0) - 1).astype(int), 0); hi = np.minimum(np.ceil(q.max(0) + 1).astype(int) + 1, [W, H])
        if (hi <= lo_).any() or (hi - lo_).max() > 400: continue
        hx, hyy = np.meshgrid(np.arange(lo_[0], hi[0]) + 0.5, np.arange(lo_[1], hi[1]) + 0.5); d = (q[1, 0] - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (q[1, 1] - q[0, 1])
        if abs(d) < 1e-9: continue
        u = ((hx - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (hyy - q[0, 1])) / d; v = ((q[1, 0] - q[0, 0]) * (hyy - q[0, 1]) - (hx - q[0, 0]) * (q[1, 1] - q[0, 1])) / d
        r = 1.2 / max(abs(d) ** 0.5, 1); k = (u >= -r) & (v >= -r) & (u + v <= 1 + r)
        if not k.any(): continue
        X = p[0, 0] + u * (p[1, 0] - p[0, 0]) + v * (p[2, 0] - p[0, 0]); Y = p[0, 1] + u * (p[1, 1] - p[0, 1]) + v * (p[2, 1] - p[0, 1]); mx, my = ((X - X0) / PX - 0.5).astype(np.float32), ((Y1 - Y) / PX - 0.5).astype(np.float32)
        s = cv2.remap(clean.astype(np.float32), mx, my, cv2.INTER_LINEAR); a_ = cv2.remap(soft, mx, my, cv2.INTER_LINEAR); sl = (slice(lo_[1], hi[1]), slice(lo_[0], hi[0]))
        g_ = k & (a_ > 0.02); mod[sl] = np.where(g_[..., None], mod[sl] * (1 - np.minimum(a_ * 1.5, 1)[..., None]) + s * np.minimum(a_ * 1.5, 1)[..., None], mod[sl]); touched[sl] = np.maximum(touched[sl], g_)
    print('eye', e, 'triangles', len(T), 'lash pixels', int(lash.sum()))
cv2.imwrite(sys.argv[4], np.clip(mod, 0, 255).astype(np.uint8)); print('texels touched', int(touched.sum()))
