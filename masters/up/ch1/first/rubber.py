"""rubber.py · the playground's mat: tiles of coloured rubber grit, half a metre each, in his two oranges; the grit is two to four millimetres -> /home/user/gm/rubber.png"""
import numpy as np, cv2
R = np.random.default_rng(5); N = 1024; a = np.zeros((N, N, 3), np.float32); A = np.array([0x2c, 0x62, 0xc8], np.float32); B = np.array([0x22, 0x4f, 0xad], np.float32); T = N // 4
def soft(q, s): p = int(4 * s) + 2; e = np.pad(q, p, mode='wrap'); return cv2.GaussianBlur(e, (0, 0), s)[p:-p, p:-p]
for y in range(4):
    for x in range(4): a[y * T:(y + 1) * T, x * T:(x + 1) * T] = (A if (x + y) % 2 else B) * R.uniform(.95, 1.04)
g = soft(R.random((N, N)).astype(np.float32), .75); g = (g - g.mean()) / g.std(); a *= (1 + .085 * g)[..., None]
for p, c in ((.9965, (60, 92, 150)), (.9972, (40, 44, 52)), (.9982, (150, 190, 226))): f = cv2.dilate((R.random((N, N)) > p).astype(np.uint8), np.ones((2, 2), np.uint8)); a[f > 0] = np.array(c, np.float32)
w = soft(R.random((N, N)).astype(np.float32), 60); w = (w - w.mean()) / w.std(); a *= (1 + .035 * w)[..., None]
for i in range(4):
    for c, k in ((-1, .62), (0, .42), (1, .66), (2, .88), (-2, .90)): a[(i * T + c) % N] *= k; a[:, (i * T + c) % N] *= k
cv2.imwrite('/home/user/gm/rubber.png', np.clip(a, 0, 255).astype(np.uint8)); print('rubber')
