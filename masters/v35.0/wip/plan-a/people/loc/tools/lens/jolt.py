# jolt.py <track folder> [more than] : the motion check's own three limits on a lens, read off the track: its way, its look, its zoom changed in one picture
import sys, os, json, numpy as np; import shots as SH; SH.D = sys.argv[1]; from shots import load
for f in sorted(os.listdir(sys.argv[1])):
    d = load(f); R = d['rows']; A = np.array([r[:9] for r in R], float); s = A[:, 1]; L = np.stack([-np.sin(A[:, 5]) * np.cos(A[:, 6]), np.sin(A[:, 6]), -np.cos(A[:, 5]) * np.cos(A[:, 6])], 1); o = []
    for k in range(2, len(A)):
        if s[k] != s[k - 1] or s[k - 1] != s[k - 2]: continue
        e = np.linalg.norm(A[k, 2:5] - 2 * A[k - 1, 2:5] + A[k - 2, 2:5]) * 30; w = np.linalg.norm(L[k] - 2 * L[k - 1] + L[k - 2]) * 30 * 57.3; z = abs(A[k, 8] - 2 * A[k - 1, 8] + A[k - 2, 8]) * 30; ro = np.degrees(abs(A[k, 7] - 2 * A[k - 1, 7] + A[k - 2, 7])) * 30
        if e > 0.25 or w > 9 or z > 9 or ro > 14: o.append((A[k, 0], e, w, z, ro))
    g = []
    for q in o:
        if g and q[0] - g[-1][1] < 0.45: g[-1][1] = q[0]; g[-1][2] = np.maximum(g[-1][2], q[1:])
        else: g.append([q[0], q[0], np.array(q[1:])])
    for a, b, m in g: print('%-18s %.2f to %.2f  way %.2f look %.1f zoom %.1f roll %.1f' % (f[:-5], a, b, *m))
