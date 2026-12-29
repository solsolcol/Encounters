# tools/face/lipdark.py <full.npz> <lm3d.npy> <tex.png> <scale> [look.png] · WHERE THE LIPS MEET BY THEIR OWN DARK LINE (29 Dec 2026, the amulet shop's owner of episode 3). The line between the lips is read by a reader of photographs, to about a millimetre on most; on his heavy painted face it was read at the top edge of the
#   upper lip, two to three millimetres too high: cut there, both his lips went down with the jaw and he spoke out of his moustache. Shut lips have one mark nothing else on a face has: a thin line darker than all that is over and under it, from corner to corner. The front of the face is drawn a hair's breadth a point,
#   each column asked for its darkest thin line within six millimetres of the one that was read, the columns made to agree (a path that may not jump), and if that line is plainly darker than the one that was read and stands more than a millimetre from it, the inner lips' marks and the corners are laid on it. The marks as they were: lm3d-read.npy
import sys, os, numpy as np, cv2; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import facedraw as F
f, L, tx, sc = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]); D = np.load(f, allow_pickle=True); lm = np.load(L); P = sc * (D['pos'].astype(float) + [0, 1, 0]) * 1000; T = np.ascontiguousarray(D['ix'].astype(np.int32)); S = cv2.imread(tx).astype(np.float32); uv = D['uv'].astype(float); K, W, H = 16, 1200, 480
IN = [78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308, 95, 88, 178, 87, 14, 317, 402, 318, 324]; UP = IN[:11]; m = lm[13] * 1000; Z = np.full(W * H, -1e9, np.float32); I = np.full(W * H, -1, np.int32); l0 = np.zeros(W * H, np.float32); l1 = l0.copy()
F.L_.ras(W, H, len(T), T, np.ascontiguousarray((P[:, 0] - m[0]) * K + W / 2).astype(np.float32), np.ascontiguousarray(-(P[:, 1] - m[1]) * K + H / 2).astype(np.float32), np.ascontiguousarray(P[:, 2]).astype(np.float32), Z, I, l0, l1, 0)
v = I >= 0; t = T[np.where(v, I, 0)]; a, b = l0[:, None].astype(float), l1[:, None].astype(float); q = uv[t[:, 0]] * a + uv[t[:, 1]] * b + uv[t[:, 2]] * (1 - a - b); h, w = S.shape[:2]; col = cv2.remap(S, ((q[:, 0] % 1) * w - 0.5).astype(np.float32).reshape(H, W), ((q[:, 1] % 1) * h - 0.5).astype(np.float32).reshape(H, W), cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP)
g = cv2.GaussianBlur(0.114 * col[..., 0] + 0.587 * col[..., 1] + 0.299 * col[..., 2], (0, 0), sigmaX=K * 0.7, sigmaY=K * 0.18)
# how much darker than what is two millimetres over it and under it, the lesser of the two
d = int(1.8 * K); up = np.roll(g, d, 0); dn = np.roll(g, -d, 0); line = np.clip(np.minimum(up, dn) - g, 0, None) / np.maximum(20, np.maximum(up, dn)); line[:d] = line[-d:] = 0
xs = np.arange(-24, 24.5, 0.5); cx = (W / 2 + xs * K).astype(int); read = np.interp(xs, *zip(*sorted((lm[i][0] * 1000 - m[0], lm[i][1] * 1000 - m[1]) for i in UP))); R = int(6 * K); rows = np.stack([np.arange(-R, R + 1)] * len(xs)); y0 = (H / 2 - read * K).astype(int); V = line[np.clip(y0[:, None] + rows, 0, H - 1), cx[:, None]]
# the best path from corner to corner: a step of half a millimetre to the side may rise or fall by a third of one
J = max(1, K // 5); C = np.zeros_like(V); B = np.zeros(V.shape, int); C[0] = V[0]
for i in range(1, len(xs)):
    best = np.full(V.shape[1], -1e9); arg = np.zeros(V.shape[1], int)
    for j in range(-J, J + 1): c = np.roll(C[i - 1] - abs(j) * 0.004, j); (c.__setitem__(slice(0, j), -1e9) if j > 0 else c.__setitem__(slice(len(c) + j, None), -1e9) if j < 0 else None); k = c > best; best[k] = c[k]; arg[k] = -j
    C[i] = best + V[i]; B[i] = arg
p = np.zeros(len(xs), int); p[-1] = int(np.argmax(C[-1]))
for i in range(len(xs) - 1, 0, -1): p[i - 1] = p[i] + B[i][p[i]]
off = (p - R) / K; mid = np.abs(xs) <= 18; got = V[np.arange(len(xs)), p]; was = np.array([V[i, R - K // 2:R + K // 2 + 1].max() for i in range(len(xs))]); low = np.median(off[mid]); s1, s0 = float(np.median(got[mid])), float(np.median(was[mid]))
if len(sys.argv) > 5:
    o = col.clip(0, 255).astype(np.uint8).copy()
    for i in range(len(xs)): cv2.circle(o, (cx[i], y0[i]), 2, (255, 255, 0), -1); cv2.circle(o, (cx[i], y0[i] + p[i] - R), 2, (0, 255, 0), -1)
    cv2.imwrite(sys.argv[5], o)
if not (abs(low) > 1.0 and s1 > 0.08 and s1 > 1.6 * s0): print('the lips meet where they were read (their dark line %.1f mm under it, %.2f darker than its sides; where it was read %.2f)' % (low, s1, s0)); sys.exit(0)
new = lm.copy(); sm = np.convolve(np.pad(off, 4, mode='edge'), np.ones(9) / 9, mode='valid'); zz = lambda x, y: float(Z.reshape(H, W)[int(np.clip(H / 2 - y * K, 0, H - 1)), int(np.clip(W / 2 + x * K, 0, W - 1))])
for i in IN + [61, 291]:
    x, y = lm[i][0] * 1000 - m[0], lm[i][1] * 1000 - m[1]; y1 = y - float(np.interp(np.clip(x, -23, 23), xs, sm)) * (1 if abs(x) < 20 else max(0.35, 1 - (abs(x) - 20) / 12)); z = zz(x, y1); new[i][1] = (m[1] + y1) / 1000; new[i][2] = z / 1000 if z > -1e8 else lm[i][2]
os.replace(L, os.path.join(os.path.dirname(os.path.abspath(L)), 'lm3d-read.npy')); np.save(L, new); print('the lips meet %.1f mm under the line that was read (their own dark line: %.2f darker than its sides, %.2f where it was read): the inner lips\' marks laid on it' % (low, s1, s0))
