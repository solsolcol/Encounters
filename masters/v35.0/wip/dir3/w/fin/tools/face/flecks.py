# tools/face/flecks.py <dump dir (facedump.mjs)> <in sheet.png | -> <out sheet.png> [reach mm, 4] · LIGHT FLECKS IN A HEAD OF DARK HAIR, MADE THE HAIR ROUND THEM (HIM, 28 Dec 2026; two strangers of e5c4's opening and its director: "white flecks in Zavier's hair")
#   A generated head of hair is thousands of small charts, and at their rims, and in a groove here and there, the sheet kept a sliver of skin or of white a texel or two wide: near, by night, each is a point of light in black hair. A texel of the body's own skin above the neck that is light, while nearly all within `reach` of it ON THE HEAD (not on the sheet) is dark hair, takes the colour of the hair round it;
#   and the bare sheet beside a dark chart takes the chart's own colour, four texels out, so that nothing light is mixed in as the sheet is drawn small. Where skin and hair meet (his hairline, his ears, his neck) half of what is near is skin: nothing there is touched, nor anything of the moving face. `-`: the sheet as it lies in the file
import sys, os, numpy as np; T_ = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, T_); import cv2; from scipy import ndimage as ndi; from scipy.spatial import cKDTree
D, IN, OUT, REACH = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]) if len(sys.argv) > 4 else 4.0; sys.argv = ['x', D, os.path.join(T_, 'standard.json')]; import facedraw as F
h = F.Head(D); T = np.ascontiguousarray(cv2.imread(IN)[..., ::-1]).astype(np.uint8) if IN != '-' else h.T.astype(np.uint8).copy(); H, W = T.shape[:2]; O = T.copy(); cov = np.zeros((H, W), np.uint8); X, Y, Q, B = [], [], [], []
neck = min(h.P['face']['pos'][:, 1]) * h.SC      # (the moving face's lowest point: under it is neck and cloth)
for p in ('face', 'body'):
    o = h.P[p]; t = o['ix']; uv = o['uv'] % 1 * [W, H] - 0.5
    for s in range(0, len(t), 20000): cv2.fillPoly(cov, list((uv[t[s:s + 20000]] * 16).round().astype(np.int32)), 1, lineType=8, shift=4)
    P = o['pos'] * h.SC; up = np.flatnonzero(P[t][:, :, 1].min(1) > neck - 0.02)
    for i in up:
        a, b, c = uv[t[i]]; x0, y0 = np.floor(np.minimum(np.minimum(a, b), c)).astype(int); x1, y1 = np.ceil(np.maximum(np.maximum(a, b), c)).astype(int); d = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1])
        if x1 - x0 > 160 or y1 - y0 > 160 or abs(d) < 1e-9: continue
        gx, gy = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1)); l0 = ((b[1] - c[1]) * (gx - c[0]) + (c[0] - b[0]) * (gy - c[1])) / d; l1 = ((c[1] - a[1]) * (gx - c[0]) + (a[0] - c[0]) * (gy - c[1])) / d; l2 = 1 - l0 - l1; m = (l0 > -0.02) & (l1 > -0.02) & (l2 > -0.02) & (gx >= 0) & (gy >= 0) & (gx < W) & (gy < H)
        if m.any(): X.append(gx[m]); Y.append(gy[m]); Q.append(l0[m][:, None] * P[t[i, 0]] + l1[m][:, None] * P[t[i, 1]] + l2[m][:, None] * P[t[i, 2]]); B.append(np.full(int(m.sum()), p == 'body'))
X, Y, Q, B = np.concatenate(X), np.concatenate(Y), np.concatenate(Q) * 1000, np.concatenate(B); n0 = 0; DARK, LIGHT = 46, 58
for go in range(3):      # (a sliver two texels wide goes from its edges inward)
    L = O[Y, X].max(1).astype(int); tr = cKDTree(Q); c = np.flatnonzero(B & (L > LIGHT)); k = 0
    for s in range(0, len(c), 20000):
        for i, nb in zip(c[s:s + 20000], tr.query_ball_point(Q[c[s:s + 20000]], REACH)):
            nb = np.asarray(nb); dk = L[nb] < DARK
            if dk.mean() > 0.72: j = nb[dk]; w = 1 / (0.4 + np.linalg.norm(Q[j] - Q[i], axis=1)) ** 2; O[Y[i], X[i]] = (T[Y[j], X[j]] * w[:, None]).sum(0) / w.sum() + 0.5; k += 1
    n0 += k; print('pass', go + 1, k, 'flecks')
    if not k: break
hair = np.zeros((H, W), bool); d = O[Y, X].max(1) < DARK; hair[Y[d], X[d]] = 1; ds, ix = ndi.distance_transform_edt(cov == 0, return_indices=True); g = (cov == 0) & (ds <= 4.5); ny, nx = ix[0][g], ix[1][g]; on = hair[ny, nx]; gy, gx = np.nonzero(g); O[gy[on], gx[on]] = O[ny[on], nx[on]]
cv2.imwrite(OUT, O[..., ::-1]); print(n0, 'flecks of paint made hair,', int((np.abs(O.astype(int) - T).max(2)[g] > 12).sum()), 'bare texels beside dark charts filled with them; of the sheet\'s', H * W, 'points', int((O != T).any(2).sum()), 'changed')
