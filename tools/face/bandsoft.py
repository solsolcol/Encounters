# tools/face/bandsoft.py · THE HOLLOWS OF THE EYES LIT AS A SOFTER SURFACE, on a body with no moving face (22 Dec 2026, R132 of docs/V33.0-E5C5-PLAN.md).
#   What facerig.py's bandFlat does to a near body's face (which says why, and what it was measured against), done to the body drawn further off, so the two are lit alike where
#   one gives way to the other: over the band of the eyes each lighting normal is turned by `share` toward the normal of the same face smoothed over `sigma` metres. The skin
#   is not moved. Hair (by its paint: under 0.45 of the cheek's light) is no part of the face that is smoothed.
#   bandsoft.py <mesh.npz from readhead.py> <lm3d.npy> <scale> <share> <normals out.npy> <sheet.png> [sigma, metres: 0.014]
import os, sys, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import lidatlas as LA
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates, distance_transform_edt
D = np.load(sys.argv[1], allow_pickle=True); LM = np.load(sys.argv[2]); SC = float(sys.argv[3]); s = float(sys.argv[4]); out = sys.argv[5]; T = np.asarray(Image.open(sys.argv[6]).convert('RGB'), np.float32) / 255; sig = float(sys.argv[7]) if len(sys.argv) > 7 else 0.014
P = SC * (D['pos'].astype(float) + np.array([0, 1, 0])); N = D['nor'].astype(float); N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9); ix = D['ix']; uv = D['uv'].astype(float)
EY = [([33, 246, 161, 160, 159, 158, 157, 173, 133], [33, 7, 163, 144, 145, 153, 154, 155, 133]), ([362, 398, 384, 385, 386, 387, 388, 466, 263], [362, 382, 381, 380, 374, 373, 390, 249, 263])]
x0 = min(LM[up + lo][:, 0].min() for up, lo in EY); x1 = max(LM[up + lo][:, 0].max() for up, lo in EY); cy = float(np.mean([LM[up + lo][:, 1].mean() for up, lo in EY])); mx = (x0 + x1) / 2; ex = float(np.mean([abs((LM[up + lo][:, 0].min() + LM[up + lo][:, 0].max()) / 2 - mx) for up, lo in EY]))
RECT = np.array([x0 - 0.014, x1 + 0.014, cy - 0.014, cy + 0.020]); zf = min(LM[up + lo][:, 2].min() for up, lo in EY) - 0.035
lin = lambda a: np.where(a > 0.04045, ((a + 0.055) / 1.055) ** 2.4, a / 12.92); th, tw = T.shape[:2]; lum = lin(T[np.clip((uv[:, 1] % 1 * th).astype(int), 0, th - 1), np.clip((uv[:, 0] % 1 * tw).astype(int), 0, tw - 1)]) @ [0.2126, 0.7152, 0.0722]
face = (N[:, 2] > 0.15) & (P[:, 2] > zf); ck = face & (np.abs(np.abs(P[:, 0] - mx) - ex) < 0.008) & (P[:, 1] < cy - 0.024) & (P[:, 1] > cy - 0.038); ref = float(np.median(lum[ck])); skin = face & (lum > 0.45 * ref)
K = 2500.0; m_ = max(0.026, 2.6 * sig); X0, X1, Y0, Y1 = RECT[0] - m_, RECT[1] + m_, RECT[2] - m_, RECT[3] + m_; W, H = int(round((X1 - X0) * K)), int(round((Y1 - Y0) * K))
_, H0 = LA.flat(dict(pos=P, uv=uv, ix=ix, front=skin, rect=np.array([X0, X1, Y0, Y1])), None, W, H); bad = H0 < -8
if bad.any(): H0 = H0[tuple(distance_transform_edt(bad, return_distances=False, return_indices=True))]
Hs = gaussian_filter(H0.astype(float), sig * K); gy, gx = np.gradient(Hs, 1 / K); nf = np.dstack([-gx, gy, np.ones((H, W))]); nf /= np.linalg.norm(nf, axis=2, keepdims=True)      # (rows run DOWN the face)
xs = X0 + (np.arange(W) + 0.5) / K; ys = Y1 - (np.arange(H) + 0.5) / K; wz = gaussian_filter((((xs > RECT[0] - 0.004) & (xs < RECT[1] + 0.004))[None] & ((ys > RECT[2] - 0.002) & (ys < RECT[3] + 0.004))[:, None]).astype(float), 0.006 * K)
at = lambda F_, x, y: map_coordinates(F_, np.stack([(Y1 - y) * K - 0.5, (x - X0) * K - 0.5]), order=1, mode='nearest')
x, y = P[:, 0], P[:, 1]; inr = face & (x > X0) & (x < X1) & (y > Y0) & (y < Y1); w = np.where(inr, at(wz, x, y), 0.0) * s
n = N * (1 - w[:, None]) + np.stack([at(nf[..., c], x, y) for c in range(3)], 1) * w[:, None]; n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
print('the eyes\' band lit softer:', int((w > 0.02).sum()), 'of', len(P), 'points\' normals turned toward the face\'s smoothed over', round(sig * 1000, 1), 'mm, by', round(float(np.degrees(np.arccos(np.clip((n * N).sum(1), -1, 1))).max()), 0), 'degrees at the most (share', s, ')'); hs = np.arange(2, 16, 2)
for nm, xo in (('through the eyes', ex), ('halfway to the middle', ex / 2), ('down the middle', 0.0)):
    col = inr & skin & (np.abs(np.abs(x - mx) - xo) < 0.003); el = lambda q, h: (lambda v: float(np.degrees(np.arcsin(np.clip(v[1] / max(np.linalg.norm(v), 1e-9), -1, 1)))))(q[col & (np.abs(y - cy - h / 1000.0) < 0.0015)].mean(0)) if (col & (np.abs(y - cy - h / 1000.0) < 0.0015)).any() else float('nan')
    print('   %-22s 2 to 14 mm over the eyes, degrees up (+) or down (-): before' % nm, ' '.join('%4.0f' % el(N, h) for h in hs), '| after', ' '.join('%4.0f' % el(n, h) for h in hs))
np.save(out, n.astype(np.float32)); print('   normals:', out)
