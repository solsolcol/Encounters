import sys, os; sys.path.insert(0, '/home/user/Encounters/tools/face'); import numpy as np, cv2
D = sys.argv[1]; sys.argv = ['x', D, '/home/user/Encounters/tools/face/standard.json']; import facecheck as K, facedraw as F
h = F.Head(D); E = K.eyes(h); mx = (E[0]['C'][0] + E[1]['C'][0]) / 2; C = np.array([mx, E[0]['C'][1] - 0.075, E[0]['C'][2] - 0.02]); R = []
for k in ({}, {'jaw': 0.35}):
    for yaw, pit in ((-30, -12), (30, -12)):
        im, info = h.draw(k, yaw, C, 50, 14, pitch=pit, asp=1.0, mode='light', ss=1, lash=False); m = info['ident']; a = np.clip(im, 0, 1).copy(); e = np.zeros_like(m, bool); e[:, 1:] |= (m[:, 1:] != m[:, :-1]) & (m[:, 1:] > 0) & (m[:, :-1] > 0); a[e] = [1, 0, 1]; R.append(a)
cv2.imwrite(D + '/../jaw.jpg', (np.vstack([np.hstack(R[:2]), np.hstack(R[2:])])[..., ::-1] * 255).astype(np.uint8), [1, 90]); print(R[0].shape)
