# tools/face/spots.py · A DIRTY SPOT OF A FACE'S PAINT MADE THE SKIN ROUND IT, AND NOTHING ELSE TOUCHED (25 Dec 2026: three judges of Cheryl's close pictures: "a brown smudge like a bruise past the outer corner of the eye", "black blots at both corners of the mouth").
#   spots.py <dump dir (facedump.mjs)> <out sheet.png> <x,y,rx,ry,how much[,name]> [...]       x to the picture's right of the face's middle and y over the eyes' height, in mm on the person's own scale, straight on; how much of the difference is taken off, 0 to 1
#   How: the face drawn straight on in its own paint; at each spot the paint's LOW part (what is wider than 0.8 mm, or a fifth of a smaller spot: the smudge, not the pores) is brought to what the skin round the spot would have there, faded out over its edge; the same share is laid on the sheet's own points by where they lie on the face
import sys, os, numpy as np; T_ = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, T_); import cv2; from scipy import ndimage as ndi
D, OUT, SP = sys.argv[1], sys.argv[2], [q.split(',') for q in sys.argv[3:]]; sys.argv = ['x', D, os.path.join(T_, 'standard.json')]; import facecheck as K, facedraw as F
h = F.Head(D); E = K.eyes(h); mx, ey, ez = (E[0]['C'][0] + E[1]['C'][0]) / 2, (E[0]['C'][1] + E[1]['C'][1]) / 2, E[0]['C'][2]; PX = 10; C = np.array([mx, ey - 0.030, ez]); im, info = h.draw({}, 0, C, 66, PX, asp=1.0, mode='paint', ss=1, lash=False); I = K.lin(h.bare.astype(np.float32)); H, W = I.shape[:2]
X, Y = np.meshgrid((np.arange(W) + 0.5 - W / 2) / PX, -30 + (H / 2 - np.arange(H) - 0.5) / PX); skin = (info['ident'] == 1) | (info['ident'] == 2); G = np.zeros((H, W, 3), np.float32); g = lambda a, s: ndi.gaussian_filter(a, s * PX)
for q in SP:
    x, y, rx, ry, k = map(float, q[:5]); r = np.hypot((X - x) / rx, (Y - y) / ry); m = np.clip(1.6 - r, 0, 1); m = m * m * (3 - 2 * m); out = skin & (r > 1.25) & (r < 2.6); w = out.astype(np.float32); s = min(rx, ry) * 0.75
    bl = min(0.8, 0.22 * min(rx, ry)); low = np.stack([g(I[..., c] * skin, bl) / np.maximum(g(skin.astype(np.float32), bl), 1e-3) for c in range(3)], -1); there = np.stack([g(I[..., c] * w, s) / np.maximum(g(w, s), 1e-6) for c in range(3)], -1)
    d = np.log(np.maximum(there, 1e-3) / np.maximum(low, 1e-3)); d = np.clip(d, 0, 1.4); G += (k * m)[..., None] * d; print('%-22s at %.1f, %.1f: up to %.2f times lighter' % (q[5] if len(q) > 5 else 'a spot', x, y, float(np.exp((k * m)[..., None] * d).max())))
# the same on the sheet: where each of its points lies on the face
T = h.T; TH, TW = T.shape[:2]; S = K.lin(T.astype(np.float32) / 255); Z = info['Z']; done = np.zeros((TH, TW), np.float32); add = np.zeros((TH, TW, 3), np.float32)
for p in ('face', 'body'):
    o = h.P[p]; P = (o['pos'] * h.SC - C) * 1000; t = o['ix']; c = P[t]; near = (np.abs(c[:, :, 0]).max(1) < 64) & (np.abs(c[:, :, 1]).max(1) < 64); gx, gy = (c[:, :, 0].mean(1) * PX + W / 2).astype(int).clip(0, W - 1), (H / 2 - c[:, :, 1].mean(1) * PX).astype(int).clip(0, H - 1); near &= G[gy, gx].max(1) > 1e-4; near &= c[:, :, 2].mean(1) > Z[gy, gx] - 2.5      # (only the skin seen from in front: not what lies behind it)
    for i in np.flatnonzero(near):
        uv = o['uv'][t[i]] % 1 * [TW, TH] - 0.5; a, b = np.floor(uv.min(0)).astype(int) - 1, np.ceil(uv.max(0)).astype(int) + 2; a = np.maximum(a, 0); b = np.minimum(b, [TW, TH])
        if (b - a).max() > 200: continue
        u, v = np.meshgrid(np.arange(a[0], b[0]), np.arange(a[1], b[1])); e1, e2 = uv[1] - uv[0], uv[2] - uv[0]; de = e1[0] * e2[1] - e1[1] * e2[0]
        if abs(de) < 1e-9: continue
        w1 = ((u - uv[0, 0]) * e2[1] - (v - uv[0, 1]) * e2[0]) / de; w2 = (e1[0] * (v - uv[0, 1]) - e1[1] * (u - uv[0, 0])) / de; ins = (w1 > -0.25) & (w2 > -0.25) & (w1 + w2 < 1.25)
        if not ins.any(): continue
        q = P[t[i, 0]] + w1[..., None] * (P[t[i, 1]] - P[t[i, 0]]) + w2[..., None] * (P[t[i, 2]] - P[t[i, 0]]); s = np.stack([ndi.map_coordinates(G[..., c_], [(H / 2 - q[..., 1] * PX - 0.5), (q[..., 0] * PX + W / 2 - 0.5)], order=1, mode='nearest') for c_ in range(3)], -1); sl = (slice(a[1], b[1]), slice(a[0], b[0])); best = np.maximum(0, 1 - np.maximum(0, -np.minimum(np.minimum(w1, w2), 1 - w1 - w2)) * 3) * ins; n = best > done[sl]; add[sl][n] = s[n]; done[sl][n] = best[n]
S2 = S * np.exp(add); enc = lambda a: np.where(a > 0.0031308, 1.055 * np.clip(a, 1e-9, None) ** (1 / 2.4) - 0.055, a * 12.92); O = T.copy(); k = add.max(2) > 1e-4; O[k] = (np.clip(enc(S2[k]), 0, 1) * 255 + 0.5).astype(np.uint8); cv2.imwrite(OUT, O[..., ::-1]); print('%d of the sheet\'s %d points changed (%.2f %%)' % (k.sum(), k.size, 100 * k.mean()))
