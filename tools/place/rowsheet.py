#!/usr/bin/env python3
"""rowsheet.py <folder of see.mjs's pictures> <chapter> <out prefix> [wide 246] [across 8] [down 3] [match] · THE PICTURES OF A CHAPTER IN ROWS, TO BE LOOKED AT ONE BY ONE (31 Dec 2026, R386): the black bars of a film cut away, each with its film and its second on it; <out prefix>-1.jpg, -2.jpg ..."""
import cv2, numpy as np, sys, os, glob, re
D, C, O = sys.argv[1:4]; w = int(sys.argv[4]) if len(sys.argv) > 4 else 246; X = int(sys.argv[5]) if len(sys.argv) > 5 else 8; Y = int(sys.argv[6]) if len(sys.argv) > 6 else 3; M = sys.argv[7] if len(sys.argv) > 7 else ''
F = []
for f in glob.glob(f'{D}/{C}-*.jpg'):
    m = re.match(re.escape(C) + r'-(.+)-(phone|desk)-([\d.]+)-\d+\.jpg$', os.path.basename(f))
    if m and (not M or re.search(M, m[1])): F.append(((m[1] != 'opening', len(m[1]) == 1, m[1], float(m[3])), f, m[1], m[3]))
F.sort(); T = []
for _, f, a, t in F:
    im = cv2.imread(f); H, W = im.shape[:2]
    if H > W: r = im.mean((1, 2)); k = np.nonzero(r > 1.2)[0]; im = im[int(.1 * H):int(.9 * H)]      # (a phone's film stands between its bars)
    im = cv2.resize(im, (w, int(im.shape[0] * w / W)), interpolation=cv2.INTER_AREA); s = f'{a} {t}'
    cv2.putText(im, s, (4, 13), 0, .42, (0, 0, 0), 3, cv2.LINE_AA); cv2.putText(im, s, (4, 13), 0, .42, (0, 255, 255), 1, cv2.LINE_AA); T.append(np.pad(im, ((0, 3), (0, 3), (0, 0))))
n = 0
for i in range(0, len(T), X * Y):
    P = T[i:i + X * Y]; h = min(x.shape[0] for x in P); P = [x[:h] for x in P]; R = [np.hstack(P[j:j + X] + [P[0] * 0] * (X - len(P[j:j + X]))) for j in range(0, len(P), X)]; n += 1; cv2.imwrite(f'{O}-{n}.jpg', np.vstack(R), [1, 88])
print(C, len(T), 'pictures on', n, 'sheets', (h, w))
