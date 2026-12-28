#!/usr/bin/env python3
"""tools/gpu/paintsame.py <folder of paintsame.mjs> : each painted sheet, painted beside the page against painted by it: the most any point differs and by how much on the whole (of 255); two sheets of other sizes, or another number of them, stop it."""
import glob, os, sys, cv2, numpy as np
D = sys.argv[1]; A, B = (sorted(glob.glob(f'{D}/{n}/*.png')) for n in ('aside', 'page')); assert len(A) == len(B) and A, (len(A), len(B)); bad = 0
for a, b in zip(A, B):
    assert os.path.basename(a) == os.path.basename(b), (a, b); x, y = (cv2.imread(f, cv2.IMREAD_UNCHANGED).astype(int) for f in (a, b)); assert x.shape == y.shape, a; d = np.abs(x - y)
    if d.max() > 0: bad += 1; print(os.path.basename(a), 'most', d.max(), 'mean %.4f' % d.mean(), 'points off by more than 8: %.3f %%' % (100 * (d.max(axis=2) > 8).mean()))
print(f'{len(A)} sheets, {len(A) - bad} the same to the last point')
