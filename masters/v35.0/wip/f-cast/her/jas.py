# jas.py <dump> <out.jpg> : the mouth's lining seen outside the lips: where
import sys, os; T='/root/fcast/w/tools/face' if os.path.isdir('/root/fcast/w/tools/face') else '/home/user/Encounters/tools/face'; sys.path.insert(0, T); import numpy as np, cv2
D, OUT = sys.argv[1:3]; sys.argv = ['x', D, T + '/standard.json']; import facecheck as K, facedraw as F
h = F.Head(D); E = K.eyes(h); mx, ey = (E[0]['C'][0] + E[1]['C'][0]) / 2, E[0]['C'][1]; C = np.array([mx, ey - 0.055, E[0]['C'][2]]); R = []
for k in ({}, {'jaw': 0.3}):
    row = []
    for yaw, pit in ((-60, -18), (-30, -18), (60, -18)):
        im, i = h.draw(k, yaw, C, 40, 16, pitch=pit, asp=1.0, mode='light', ss=1, lash=False); a = np.clip(im, 0, 1).copy(); m = i['ident'] == 3; e = m & ~cv2.erode(m.astype(np.uint8), np.ones((3, 3))).astype(bool); a[e] = [1, 0, 1]; row.append(a)
    R.append(np.hstack(row))
a = np.vstack(R); cv2.imwrite(OUT, (a[..., ::-1] * 255).astype(np.uint8), [1, 90]); print(a.shape)
