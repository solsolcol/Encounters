# cmp.py <dump> <sheet> <out.jpg> : her paint straight on, before over after
import sys, os; sys.path.insert(0, '/home/user/Encounters/tools/face'); import numpy as np, cv2
D, SH, O = sys.argv[1:4]; sys.argv = ['x', D, '/home/user/Encounters/tools/face/standard.json']; import facecheck as K, facedraw as F
h = F.Head(D); E = K.eyes(h); mx = (E[0]['C'][0] + E[1]['C'][0]) / 2; C = np.array([mx, E[0]['C'][1] - 0.030, E[0]['C'][2]]); R = []
for t in (h.T.copy(), cv2.imread(SH)[..., ::-1].copy()):
    h.T = np.ascontiguousarray(t); im, _ = h.draw({}, 0, C, 62, 13, asp=0.86, mode='paint', ss=1); R.append(np.clip(im, 0, 1))
a = np.hstack([r[80:-120, 60:-60] for r in R]); print(a.shape); cv2.imwrite(O, (a[..., ::-1] * 255 + .5).astype(np.uint8), [1, 93])
