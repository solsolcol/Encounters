#!/usr/bin/env python3
"""clouds.py <sky.jpg from Poly Haven, 8192 wide> <out.jpg> · THE CLOUDS OF A REAL SKY, taken off it (28 Dec 2026, R308, R314): how much cloud stands at every point (the upper half) and how light or dark it is (the lower half), nothing of the photograph's own blue, so that a chapter's sky keeps the colours he gave it. Poly Haven, CC0."""
import cv2, numpy as np, sys
a = cv2.imread(sys.argv[1]).astype(np.float32) / 255; h = a.shape[0] // 2; a = cv2.resize(a[int(h * 0.12):h], (4096, 896), interpolation=cv2.INTER_AREA)      # (from the horizon to about 79 degrees up)
b, g, r = a[..., 0], a[..., 1], a[..., 2]; L = 0.2126 * r + 0.7152 * g + 0.0722 * b; blue = np.clip((b - r) / np.maximum(b, 1e-3), 0, 1)
def wide(x, k): x = np.hstack([x[:, -1024:], x, x[:, :1024]]); s = cv2.resize(x, None, fx=1 / 16, fy=1 / 16, interpolation=cv2.INTER_AREA); s = cv2.GaussianBlur(cv2.dilate(s, np.ones((k, k))), (0, 0), k * 0.6); return cv2.resize(s, (x.shape[1], x.shape[0]))[:, 1024:-1024]
base = np.maximum(wide(blue, 17), 0.12); al = np.clip(1 - blue / base, 0, 1); al = np.clip((al - 0.12) / 0.6, 0, 1); al = al * al * (3 - 2 * al); sk = cv2.GaussianBlur(L, (0, 0), 3); top = np.maximum(wide(sk * (al > 0.35), 9), 0.25); sh = np.clip(sk / top, 0, 1); sh = np.clip((sh - 0.45) / 0.55, 0, 1)
w = np.ones(al.shape[0], np.float32); n = 90; w[-n:] = np.linspace(1, 0.25, n); al *= w[:, None]      # (thinner into the haze of the horizon)
o = np.vstack([al, sh]); o = (np.clip(o, 0, 1) * 255).astype(np.uint8); cv2.imwrite(sys.argv[2], o, [cv2.IMWRITE_JPEG_QUALITY, 82]); print(o.shape, 'cloud over', round(float((al > 0.3).mean()), 2))
