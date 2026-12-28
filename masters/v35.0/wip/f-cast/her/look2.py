import sys; T='/home/user/Encounters/tools/face'; sys.path.insert(0, T); import numpy as np, cv2
D = sys.argv[1]; SH = sys.argv[2]; OUT = sys.argv[3]; sys.argv = ['x', D, T + '/standard.json']; import facecheck as K, facedraw as F
h = F.Head(D); E = K.eyes(h); mx, ey = (E[0]['C'][0] + E[1]['C'][0]) / 2, (E[0]['C'][1] + E[1]['C'][1]) / 2; old = h.T.copy(); new = cv2.imread(SH)[..., ::-1]; R = []
for (cy, hw, k) in ((-0.064, 34, {'jaw': 0.25}), (0.0, 34, {'blink': 1.0})):
    row = []
    for t in (old, new):
        h.T[...] = t; im, info = h.draw(k, 0, np.array([mx, ey + cy, E[0]['C'][2]]), hw, 20, asp=0.5, mode='light', ss=1, lash=False); row.append(np.clip(im, 0, 1))
    R.append(np.vstack(row))
a = np.vstack(R); print(a.shape); cv2.imwrite(OUT, (a[..., ::-1] * 255).astype(np.uint8), [1, 92])
