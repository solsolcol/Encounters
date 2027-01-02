#!/usr/bin/env python3
"""plain.py <folder with <chapter>/<chapter>-<moment>-phone-<second>-1.jpg> ... [--top 40] · HOW MUCH OF EACH PICTURE IS ONE PLAIN COLOUR (2 Jan 2027; Chad's R363, the worst first; R390, "a wall one stands before never one plain colour"; R319, "too bare and flat"). Each picture in squares of sixteen points: a square that is bright enough to be seen (over 14 of 255) and hardly changes inside (under 2 steps, its own slope taken off) is plain.
   Said: each chapter's share, and the barest moments of all. The newest picture of a moment wins over an older one. What is out of focus on purpose, a sky, a blown lamp and a title are left to the eye that reads the list."""
import sys, os, glob, re
import numpy as np, cv2
A = [a for a in sys.argv[1:] if not a.startswith('--')]; TOP = int(sys.argv[sys.argv.index('--top') + 1]) if '--top' in sys.argv else 40; A = [a for a in A if not a.isdigit()]; M = {}
for d in A:
    for f in glob.glob(d + '/*/*-phone-*-1.jpg'):
        k = os.path.basename(f); c = k.split('-')[0]; t = os.path.getmtime(f)
        if f.split('/')[-2] == c and (k not in M or t > M[k][0]): M[k] = (t, f, c)
yy, xx = np.mgrid[0:16, 0:16]; X = np.stack([xx.ravel(), yy.ravel(), np.ones(256)], 1).astype(np.float32); P = np.eye(256, dtype=np.float32) - X @ np.linalg.pinv(X); R = []
for k, (t, f, c) in M.items():
    a = cv2.imread(f, 0); h, w = a.shape; a = a[int(h * .1):int(h * .9)].astype(np.float32); h, w = a.shape[0] // 16 * 16, a.shape[1] // 16 * 16; b = a[:h, :w].reshape(h // 16, 16, w // 16, 16).transpose(0, 2, 1, 3).reshape(-1, 256); m = b.mean(1); s = np.sqrt(((b @ P.T) ** 2).mean(1)); seen = m > 14
    if seen.mean() < .25: continue
    R.append(((seen & (s < 2)).sum() / seen.sum(), c, re.sub(r'^[^-]*-|-phone|-1\.jpg', '', k), f))
C = {}
for r in R: C.setdefault(r[1], []).append(r[0])
print('chapter: how much of what is seen is one plain colour'); print('  '.join('%s %.0f%%' % (c, 100 * np.mean(v)) for c, v in sorted(C.items(), key=lambda q: -np.mean(q[1]))))
for r in sorted(R, reverse=True)[:TOP]: print('%3.0f%%  %s %s   %s' % (100 * r[0], r[1], r[2], r[3]))
