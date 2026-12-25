import sys, os; T='/home/user/Encounters/tools/face'; sys.path.insert(0, T); import numpy as np, cv2
D = sys.argv[1]; OUT = sys.argv[2]; sys.argv = ['x', D, T + '/standard.json']; import facecheck as K, facedraw as F
h = F.Head(D); E = K.eyes(h); R = []
for e in (1, 0):
    c = np.array(E[e]['C']) if len(E[e]['C']) == 3 else E[e]['C']; row = []
    for k in ({}, {'blink': 0.35}, {'blink': 0.55}, {'blink': 0.75}, {'blink': 1.0}):
        im, info = h.draw(k, 35 if e == 1 else -35, c, 22, 18, pitch=0, asp=1.0, mode='light', ss=1, lash=True); row.append(np.clip(im, 0, 1))
    R.append(np.hstack(row))
a = np.vstack(R); print(a.shape); cv2.imwrite(OUT, (a[..., ::-1] * 255).astype(np.uint8), [1, 92])
