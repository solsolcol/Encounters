#!/usr/bin/env python3
"""twobuilds.py <folder of the live build's pictures> <folder of the new one's> [--sheet out.jpg] [--worst 8] · WHAT LOOKS OTHERWISE IN THE NEW BUILD THAN IN THE LIVE ONE (1 Jan 2027, R427: a corridor had gone back to half its light, and every check that reads words passed it). The same moments of both (tools/place/see.mjs AS=1 K=1, one folder a chapter), each pair held against the other:
how light the whole is, its colour, and the patch of the picture that differs most, a person's own small movements left out (only what is large, or the whole). Said chapter by chapter, the worst first; what was meant to change is known to whoever reads it; the rest is a fault."""
import sys, os, glob, numpy as np, cv2
A = sys.argv[1:]; a0, b0 = A[0], A[1]; sheet = A[A.index('--sheet') + 1] if '--sheet' in A else None; worst = int(A[A.index('--worst') + 1]) if '--worst' in A else 8; R = []
for f in sorted(glob.glob(b0 + '/**/*.jpg', recursive=True)):
    g = os.path.join(a0, os.path.relpath(f, b0))
    if not os.path.exists(g): print('only in the new one:', os.path.relpath(f, b0)); continue
    p, q = cv2.imread(g), cv2.imread(f)
    if p is None or q is None or p.shape != q.shape: print('not of one size:', f); continue
    s = 48; h, w = max(1, p.shape[0] // s), max(1, p.shape[1] // s); P, Q = (cv2.resize(x, (w, h), interpolation=cv2.INTER_AREA).astype(float) for x in (p, q)); D = np.abs(P - Q).mean(2); m0, m1 = P.mean(), Q.mean(); far = float((D > 8).mean())
    R.append((max(abs(m1 - m0) / max(6, m0) * 100, far * 100), abs(m1 - m0) / max(6, m0) * 100 * (1 if m1 > m0 else -1), far * 100, D.max(), m0, m1, g, f, os.path.relpath(f, b0)))
R.sort(key=lambda r: -r[0]); print(len(R), 'pairs; of the whole picture: lighter or darker in a hundred; the share of it that is otherwise; the worst patch; how light it was and is'); C = {}
for r in R: C.setdefault(r[8].split('/')[0].split('-')[0], []).append(r)
for c in sorted(C): L = C[c]; print(f'{c:5s} {len(L):3d} pairs: most {max(L, key=lambda r: abs(r[1]))[1]:+6.1f} in a hundred lighter or darker, most {max(r[2] for r in L):5.1f} in a hundred of a picture otherwise; over 4: {sum(r[0] > 4 for r in L)}')
for r in R[:40]:
    if r[0] > 3: print(f'  {r[1]:+6.1f}  {r[2]:5.1f}  {r[3]:5.0f}  {r[4]:5.1f} -> {r[5]:5.1f}  {r[8]}')
if sheet and R:
    T = []
    for r in R[:worst]:
        x = np.hstack([cv2.resize(cv2.imread(k), None, fx=420 / cv2.imread(k).shape[1], fy=420 / cv2.imread(k).shape[1], interpolation=cv2.INTER_AREA) for k in (r[6], r[7])]); x = x[:900]; cv2.putText(x, f'{r[8]}  live | new', (6, 20), 0, .55, (0, 255, 255), 1, cv2.LINE_AA); T.append(x)
    H = max(t.shape[0] for t in T); T = [np.pad(t, ((0, H - t.shape[0]), (0, 8), (0, 0))) for t in T]; n = 4; rows = [np.hstack(T[i:i + n]) for i in range(0, len(T), n)]; W = max(t.shape[1] for t in rows); cv2.imwrite(sheet, np.vstack([np.pad(t, ((0, 8), (0, W - t.shape[1]), (0, 0))) for t in rows]), [1, 84])
