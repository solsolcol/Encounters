import sys; T='/home/user/Encounters/tools/face'; sys.path.insert(0, T); import numpy as np, cv2
D = sys.argv[1]; OUT = sys.argv[2]; sys.argv = ['x', D, T + '/standard.json']; import facecheck as K, facedraw as F
h = F.Head(D); E = K.eyes(h); mx, ey = (E[0]['C'][0] + E[1]['C'][0]) / 2, (E[0]['C'][1] + E[1]['C'][1]) / 2; C = np.array([mx + 0.002, ey - 0.066, E[0]['C'][2]]); R = []
for k in ({'jaw': 0.3}, {'jaw': 0.45, 'wide': 0.5}):
    row = []
    for yaw in (-35, 0, 35):
        im, info = h.draw(k, yaw, C, 26, 26, pitch=-4, asp=0.8, mode='light', ss=1, lash=False); row.append(np.clip(im, 0, 1) ** 0.8)
    R.append(np.hstack(row))
a = np.vstack(R); print(a.shape); cv2.imwrite(OUT, (a[..., ::-1] * 255).astype(np.uint8), [1, 92])
