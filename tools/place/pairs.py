"""pairs.py <folder of see.mjs> <out.jpg> <height of each> [names...]: without on the left, with on the right, a row a moment"""
import cv2, glob, sys, numpy as np, os
D, O, H = sys.argv[1], sys.argv[2], int(sys.argv[3]); N = sys.argv[4:] or sorted({f[:-6] for f in glob.glob(D + '/*-0.jpg')}, key=os.path.getmtime if False else str); R = []
for n in N:
    n = n if n.startswith('/') else D + '/' + n; a, b = [cv2.imread('%s-%d.jpg' % (n, k)) for k in (0, 1)]
    if a is None or b is None: continue
    r = [cv2.resize(x, (round(x.shape[1] * H / x.shape[0]), H), interpolation=cv2.INTER_AREA) for x in (a, b)]; r = np.hstack([r[0], np.full((H, 6, 3), 255, np.uint8), r[1]]); cv2.putText(r, os.path.basename(n), (8, 22), 0, 0.6, (0, 0, 0), 3); cv2.putText(r, os.path.basename(n), (8, 22), 0, 0.6, (255, 255, 255), 1); R.append(r)
C = max(1, int(2600 // (R[0].shape[1] + 12))); W = max(r.shape[1] for r in R); R = [np.hstack([r, np.zeros((H, W - r.shape[1], 3), np.uint8)]) for r in R]
while len(R) % C: R.append(np.zeros_like(R[0]))
S = np.vstack([np.hstack([np.hstack([x, np.zeros((H, 12, 3), np.uint8)]) for x in R[i:i + C]]) for i in range(0, len(R), C)]); cv2.imwrite(O, S, [1, 90]); print(S.shape)
