import sys; T='/home/user/Encounters/tools/face'; sys.path.insert(0, T); import numpy as np, cv2
D = sys.argv[1]; OUT = sys.argv[2]; SH = sys.argv[3] if len(sys.argv) > 3 else None; sys.argv = ['x', D, T + '/standard.json']; import facecheck as K, facedraw as F
h = F.Head(D); E = K.eyes(h); mx, ey = (E[0]['C'][0] + E[1]['C'][0]) / 2, (E[0]['C'][1] + E[1]['C'][1]) / 2
if SH: h.T[...] = cv2.imread(SH)[..., ::-1]
C = np.array([mx, ey, E[0]['C'][2]]); R = []
for k in ({'blink': 1.0}, {}):
    im, info = h.draw(k, 0, C, 56, 24, asp=0.36, mode='paint', ss=1, lash=False); a = np.clip(im, 0, 1); H, W_ = a.shape[:2]; px = W_ / 112.0
    a = (a[..., ::-1] * 255).astype(np.uint8).copy()
    for q in range(-55, 56, 5): cv2.line(a, (int(W_ / 2 + q * px), 0), (int(W_ / 2 + q * px), 12 if q % 10 else 26), (0, 0, 255), 1); q % 10 == 0 and cv2.putText(a, str(q), (int(W_ / 2 + q * px) + 3, 24), 0, 0.5, (0, 0, 255), 1)
    for q in range(-15, 16, 5): y = int(H / 2 - q * px); cv2.line(a, (0, y), (20, y), (0, 0, 255), 1); cv2.putText(a, str(q), (22, y + 5), 0, 0.5, (0, 0, 255), 1)
    R.append(a)
a = np.vstack(R); print(a.shape); cv2.imwrite(OUT, a, [1, 92])
