"""plan.py <folder of take.mjs> <place> <out.jpg> [cut, 2.0] [points a metre]: ONE OF HIS PLACES FROM ABOVE, WITH ITS NUMBERS (R346, 30 Dec 2026: "very plain and flat and empty and requires more real models of objects and props to be placed in them"): every still thing under the cut, in its own colour, lighter the higher it stands, a line at each metre with its number, and where the lens stood (red) and looked. A thing is laid by reading its place off this, not by trying. x to the right, z downward, as the game counts them; heights of what is flat and bigger than a hand are written on it."""
import sys, json, os, numpy as np, cv2; D, N, O = sys.argv[1:4]; CUT = float(sys.argv[4]) if len(sys.argv) > 4 else 2.0; b = open(f'{D}/{N}.gin', 'rb').read(); o = 0
def f(n): global o; v = np.frombuffer(b, np.float32, n, o); o += n * 4; return v
def u(n): global o; v = np.frombuffer(b, np.uint32, n, o); o += n * 4; return v
lo = f(3).copy(); cell = float(f(1)[0]); dims = u(3).copy(); nt, nl, ne = (int(v) for v in u(3)); f(3); f(3); f(1); f(6); T = f(nt * 16).reshape(nt, 16).copy(); LV = f(nl * 14).reshape(nl, 14).copy(); eyes = f(ne * 3).reshape(ne, 3); hi = lo + dims * cell; P = T[:, :9].reshape(-1, 3, 3)
e0, e1 = eyes.min(0) - 14, eyes.max(0) + 14; lo2, hi2 = np.maximum(lo, e0), np.minimum(hi, e1); W, H = hi2[0] - lo2[0], hi2[2] - lo2[2]; K = float(sys.argv[5]) if len(sys.argv) > 5 else min(150, float(os.environ.get('PXW', 1500)) / max(W, H)); im = np.full((int(H * K) + 1, int(W * K) + 1, 3), 24, np.uint8); fl = float(np.median(eyes[:, 1])) - 1.6
top = P[:, :, 1].max(1); ok = (P[:, :, 1].min(1) < fl + CUT) & (P[:, :, 0].max(1) > lo2[0]) & (P[:, :, 0].min(1) < hi2[0]) & (P[:, :, 2].max(1) > lo2[2]) & (P[:, :, 2].min(1) < hi2[2]); Q, tp, C, E = P[ok], top[ok], T[ok, 10:13], T[ok, 13:16].sum(1); n = np.cross(Q[:, 1] - Q[:, 0], Q[:, 2] - Q[:, 0]); up = np.abs(n[:, 1]) / np.maximum(np.linalg.norm(n, axis=1), 1e-9)
for i in np.argsort(np.minimum(tp, fl + CUT)):
    if tp[i] > fl + CUT and up[i] > .5: continue
    c = np.clip(C[i] ** (1 / 2.2) * (.55 + .45 * np.clip((tp[i] - fl) / CUT, 0, 1)) * (.55 + .45 * up[i]), 0, 1); c = (np.array([.4, 1, 1]) if E[i] > 0 else c[::-1]) * 255; cv2.fillPoly(im, [((Q[i][:, [0, 2]] - lo2[[0, 2]]) * K * 16).astype(np.int32)], c.tolist(), cv2.LINE_8, 4)
step = 1 if max(W, H) < 26 else 2 if max(W, H) < 50 else 5
for x in range(int(np.ceil(lo2[0] / step)) * step, int(hi2[0]) + 1, step): X = int((x - lo2[0]) * K); cv2.line(im, (X, 0), (X, im.shape[0]), (90, 90, 60), 1); [cv2.putText(im, str(x), (X + 2, y), 0, .42, (0, 255, 255), 1, cv2.LINE_AA) for y in (12, im.shape[0] - 5)]
for z in range(int(np.ceil(lo2[2] / step)) * step, int(hi2[2]) + 1, step): Z = int((z - lo2[2]) * K); cv2.line(im, (0, Z), (im.shape[1], Z), (90, 90, 60), 1); [cv2.putText(im, str(z), (x, Z - 3), 0, .42, (0, 255, 0), 1, cv2.LINE_AA) for x in (2, im.shape[1] - 34)]
LK = []
if os.path.exists(f'{D}/hours.json'): LK = ((json.load(open(f'{D}/hours.json')).get(N) or {}).get('ways')) or []
for p in eyes[::max(1, len(eyes) // 200)]: cv2.circle(im, (int((p[0] - lo2[0]) * K), int((p[2] - lo2[2]) * K)), 3, (60, 60, 255), -1)
for q in LK: a = (int((q[2] - lo2[0]) * K), int((q[4] - lo2[2]) * K)); cv2.line(im, a, (int(a[0] + q[5] * 26), int(a[1] + q[7] * 26)), (80, 80, 255), 1, cv2.LINE_AA)
for l in LV:
    if l[0] != 0: cv2.circle(im, (int((l[1] - lo2[0]) * K), int((l[3] - lo2[2]) * K)), 6, (0, 200, 255), 2)
cv2.imwrite(O, im, [1, 90]); print(O, im.shape, 'floor about %.2f' % fl, 'x %.1f..%.1f z %.1f..%.1f' % (lo2[0], hi2[0], lo2[2], hi2[2]), 'ceiling about %.2f' % float(np.percentile(top, 99)), nt, 'triangles', ne, 'looks')
