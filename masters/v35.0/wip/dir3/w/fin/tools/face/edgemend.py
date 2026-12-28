# tools/face/edgemend.py <dump dir (facedump.mjs)> <in sheet.png | -> <out sheet.png> <x0,x1,y0,y1[,much]> [...] · A HARD UPRIGHT EDGE IN A FACE'S PAINT, AND THE PATCH BEHIND IT, MADE THE CLEAN PAINT BEFORE IT (HIM, 28 Dec 2026; thirteen readers of his close pictures: "a loose black blob, a brown smudge on the forehead")
#   Where one part of a sheet was mended (the shade a fringe had left on a forehead) and the next was not, the two meet in a straight upright line with teeth. `x0` is that line, `x1` how far the patch behind it goes, `y0,y1` from where to where up the face (millimetres from the middle of the face and over the eyes' height, on the person's own scale, straight on: spots.py's own measure).
#   Behind the line the paint is taken from before it, mirrored in the line itself, so there is no line any more; it fades into what was there over its last two millimetres and over the ends. Nothing else of the sheet is touched. `-`: the sheet as it lies in the file
import sys, os, numpy as np; T_ = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, T_); import cv2; from scipy import ndimage as ndi
D, IN, OUT, SP = sys.argv[1], sys.argv[2], sys.argv[3], [[float(v) for v in q.split(',')] for q in sys.argv[4:]]; sys.argv = ['x', D, os.path.join(T_, 'standard.json')]; import facecheck as K, facedraw as F
h = F.Head(D)
if IN != '-': h.T = np.ascontiguousarray(cv2.imread(IN)[..., ::-1]).astype(h.T.dtype)
E = K.eyes(h); mx, ey, ez = (E[0]['C'][0] + E[1]['C'][0]) / 2, (E[0]['C'][1] + E[1]['C'][1]) / 2, E[0]['C'][2]; PX = 10; C = np.array([mx, ey - 0.030, ez]); im, info = h.draw({}, 0, C, 66, PX, asp=1.0, mode='paint', ss=1, lash=False); I = K.lin(h.bare.astype(np.float32)); H, W = I.shape[:2]
X, Y = np.meshgrid((np.arange(W) + 0.5 - W / 2) / PX, -30 + (H / 2 - np.arange(H) - 0.5) / PX); G = np.zeros((H, W, 3), np.float32); ramp = lambda v: np.clip(v, 0, 1) ** 2 * (3 - 2 * np.clip(v, 0, 1))
ZB = info['Z'].astype(np.float32)
for q in SP:
    x0, x1, y0, y1 = q[:4]; k = q[4] if len(q) > 4 else 1.0; s = 1 if x1 > x0 else -1; x0 -= 0.35 * s; u = (X - x0) * s      # (the line itself, its teeth among it, lies a third of a millimetre behind where the clean paint is taken from)
    # (a lock of hair that hangs before the skin there is no skin: it stands a millimetre and more over where the temple goes on)
    col = lambda d: ZB[np.arange(H), int(round((x0 - d * s) * PX + W / 2 - 0.5))]; sl0 = (col(0.8) - col(4.8)) / 4.0; hair = ndi.binary_dilation(ZB > col(0.8)[:, None] + sl0[:, None] * (u + 0.8) + 1.0, iterations=3) & (u > 0)
    L = abs(x1 - x0); m = ~hair * (u >= 0) * ramp((L - u) / 2.0) * ramp((Y - y0) / 1.5) * ramp((y1 - Y) / 1.5)
    px = (2 * x0 - X) * PX + W / 2 - 0.5 - s * 0.6; there = np.stack([ndi.map_coordinates(I[..., c], [np.mgrid[0:H, 0:W][0], px], order=1, mode='nearest') for c in range(3)], -1); d = np.log(np.maximum(there, 2e-3) / np.maximum(I, 2e-3)); G += (k * m)[..., None] * d
    a, b = (u > 0.05) & (u < 0.6) & (Y > y0 + 2) & (Y < y1 - 2), (u < -0.05) & (u > -0.6) & (Y > y0 + 2) & (Y < y1 - 2); say = lambda J: abs(float(np.log(J[a].mean() / J[b].mean()))); print('the line at %.1f: a step of %.0f %% before, %.0f %% now' % (x0, 100 * say(I), 100 * say(I * np.exp(G))))
# the same on the sheet: where each of its points lies on the face (spots.py)
T = h.T; TH, TW = T.shape[:2]; S = K.lin(T.astype(np.float32) / 255); Z = info['Z']; done = np.zeros((TH, TW), np.float32); add = np.zeros((TH, TW, 3), np.float32)
for p in ('face', 'body'):
    o = h.P[p]; P = (o['pos'] * h.SC - C) * 1000; t = o['ix']; c = P[t]; near = (np.abs(c[:, :, 0]).max(1) < 64) & (np.abs(c[:, :, 1]).max(1) < 64); gx, gy = (c[:, :, 0].mean(1) * PX + W / 2).astype(int).clip(0, W - 1), (H / 2 - c[:, :, 1].mean(1) * PX).astype(int).clip(0, H - 1); near &= ndi.maximum_filter(np.abs(G).max(2), 9)[gy, gx] > 1e-4; near &= c[:, :, 2].mean(1) > Z[gy, gx] - 1.5
    for i in np.flatnonzero(near):
        uv = o['uv'][t[i]] % 1 * [TW, TH] - 0.5; a, b = np.floor(uv.min(0)).astype(int) - 1, np.ceil(uv.max(0)).astype(int) + 2; a = np.maximum(a, 0); b = np.minimum(b, [TW, TH])
        if (b - a).max() > 200: continue
        u, v = np.meshgrid(np.arange(a[0], b[0]), np.arange(a[1], b[1])); e1, e2 = uv[1] - uv[0], uv[2] - uv[0]; de = e1[0] * e2[1] - e1[1] * e2[0]
        if abs(de) < 1e-9: continue
        w1 = ((u - uv[0, 0]) * e2[1] - (v - uv[0, 1]) * e2[0]) / de; w2 = (e1[0] * (v - uv[0, 1]) - e1[1] * (u - uv[0, 0])) / de; ins = (w1 > -0.25) & (w2 > -0.25) & (w1 + w2 < 1.25)
        if not ins.any(): continue
        q = P[t[i, 0]] + w1[..., None] * (P[t[i, 1]] - P[t[i, 0]]) + w2[..., None] * (P[t[i, 2]] - P[t[i, 0]]); at = [(H / 2 - q[..., 1] * PX - 0.5), (q[..., 0] * PX + W / 2 - 0.5)]; s = np.stack([ndi.map_coordinates(G[..., c_], at, order=1, mode='nearest') for c_ in range(3)], -1); sl = (slice(a[1], b[1]), slice(a[0], b[0])); best = np.maximum(0, 1 - np.maximum(0, -np.minimum(np.minimum(w1, w2), 1 - w1 - w2)) * 3) * ins; n = best > done[sl]; add[sl][n] = s[n]; done[sl][n] = best[n]
S2 = S * np.exp(add); enc = lambda a: np.where(a > 0.0031308, 1.055 * np.clip(a, 1e-9, None) ** (1 / 2.4) - 0.055, a * 12.92); O = T.copy(); k = np.abs(add).max(2) > 1e-4; O[k] = (np.clip(enc(S2[k]), 0, 1) * 255 + 0.5).astype(np.uint8); cv2.imwrite(OUT, O[..., ::-1]); print('%d of the sheet\'s %d points changed (%.2f %%)' % (k.sum(), k.size, 100 * k.mean()))
