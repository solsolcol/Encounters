#!/usr/bin/env python3
# (28 Dec 2026, a judge: "a horned face over the block": the picture laid twice round, the second time mirrored, met itself in a cloud with two sides alike.) The night's sky made to go round: its right end laid over its left, the one going over into the other along the cut that shows least,
# so the game lays it twice round the same way and no join is a mirror. python3 -I masters/v32.0/props/skywrap.py <in.webp> <out.webp> [how much of it lies over itself: 0.18]
import sys, numpy as np
from PIL import Image
src, out, m = sys.argv[1], sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else 0.18
a = np.asarray(Image.open(src).convert('RGB')).astype(np.float64) / 255.0; H, W, _ = a.shape; n = int(round(W * m)); L, R = a[:, :n], a[:, W - n:]
# the way of least difference from the top to the foot (each row's cut at most two steps from the one over it), then softened as clouds are: wide where they differ, never a line
d = ((L - R) ** 2).sum(2); k = np.ones(25) / 25.0; d = np.apply_along_axis(lambda r: np.convolve(r, k, 'same'), 1, d); e = n // 5; d[:, :e] += 9; d[:, n - e:] += 9
C = d.copy(); B = np.zeros((H, n), int)
for y in range(1, H):
    P = np.pad(C[y - 1], 2, constant_values=1e9); S = np.stack([P[i:i + n] for i in range(5)]); b = S.argmin(0); C[y] += S[b, np.arange(n)]; B[y] = b - 2
x = int(C[-1].argmin()); cut = np.zeros(H, int)
for y in range(H - 1, -1, -1): cut[y] = x; x = min(n - 1, max(0, x + B[y, x]))
cs = np.convolve(np.pad(cut.astype(float), 40, mode='edge'), np.ones(81) / 81.0, 'valid'); w = 0.34 * n; t = np.clip((np.arange(n)[None, :] - (cs[:, None] - w / 2)) / w, 0, 1); t = (t * t * (3 - 2 * t))[..., None]
res = np.concatenate([R * (1 - t) + L * t, a[:, n:W - n]], 1); Image.fromarray((np.clip(res, 0, 1) * 255 + 0.5).astype(np.uint8)).save(out, 'WEBP', quality=94, method=6); print(res.shape, 'cut', cut.min(), cut.max(), 'ends differ by', round(float(np.abs(res[:, 0] - res[:, -1]).mean() * 255), 2))
