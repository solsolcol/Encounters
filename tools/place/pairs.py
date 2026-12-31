#!/usr/bin/env python3
"""pairs.py <folder his> <folder now> <out.jpg> <chapter>:<film>:<second> ... · single moments, his above and the present game's below, from the small pictures of whole films (tools/gpu/hsame.mjs SMALL=10); COLS=<a row, 12>. VIEWS=1: instead, which shots do not show what his did (another lens, another place): every shot of every film by how alike the outlines are, the least alike first"""
import sys, os, json, glob, numpy as np, cv2
A, B, O, *Q = sys.argv[1:]
def load(D, c, n): J = json.load(open(f'{D}/{c}/{n}.json')); w, h = J['small']; r = np.memmap(f'{D}/{c}/{n}.rgb', np.uint8, 'r'); return J, r, w, h, len(r) // (w * h * 3)
def pic(X, i): J, r, w, h, n = X; i = min(i, n - 1); return np.array(r[i * w * h * 3:(i + 1) * w * h * 3]).reshape(h, w, 3)[:, :, ::-1]
if os.environ.get('VIEWS'):
    R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, R + '/tools/place'); from shotlist import shots, asked, NM
    def edge(a): g = cv2.GaussianBlur(cv2.cvtColor(a, cv2.COLOR_BGR2GRAY).astype(np.float32), (0, 0), 1.2); g = np.log(g + 6); x, y = cv2.Sobel(g, cv2.CV_32F, 1, 0), cv2.Sobel(g, cv2.CV_32F, 0, 1); m = np.sqrt(x * x + y * y); H = len(m); m = m[int(.14 * H):int(.86 * H)]; m = cv2.GaussianBlur(np.minimum(m, np.percentile(m, 97)), (0, 0), 1.6); m -= m.mean(); return m / (np.sqrt((m * m).sum()) + 1e-6)
    L = []
    for c in sorted(os.listdir(B)):
        if Q and c not in Q or not os.path.isdir(f'{B}/{c}'): continue
        SH = shots(c)
        for fl in sorted(glob.glob(f'{B}/{c}/*.rgb')):
            n = os.path.basename(fl)[:-4]; f = NM.get(n.rsplit('-', 1)[0], n.rsplit('-', 1)[0])
            if f not in SH or not os.path.exists(f'{A}/{c}/{n}.rgb'): continue
            X, Y = load(A, c, n), load(B, c, n); m = {round(t, 1): i for i, t in enumerate(X[0]['at'])}
            for s in SH[f]:
                I = [i for i, t in enumerate(Y[0]['at']) if s['from'] + .15 < t < s['to'] - .15 and round(t, 1) in m]
                if len(I) < 3: continue
                v = []
                for i in I[::max(1, len(I) // 6)]:
                    a, b = edge(pic(X, m[round(Y[0]['at'][i], 1)])), edge(pic(Y, i)); v.append(float(cv2.matchTemplate(np.pad(a, 5), b, cv2.TM_CCORR)[0:11, 0:11].max()))
                L.append((float(np.median(v)), c, n, round(s['from'], 1), round(s['to'], 1)))
    L.sort(); print(len(L), 'shots'); [print('%.2f %s %s %.1f-%.1f' % x) for x in L[:int(os.environ.get('N', 60))]]; sys.exit()
T = []
for q in Q:
    c, n, t = q.split(':'); n += '' if n.endswith('-phone') else '-phone'; t = float(t); X, Y = load(A, c, n), load(B, c, n); at = np.array(Y[0]['at']); i = int(np.abs(at - t).argmin()); k = int(np.abs(np.array(X[0]['at']) - at[i]).argmin()); a, b = pic(X, k), pic(Y, i); z = 200 / a.shape[1]; f = lambda p: cv2.resize(p, None, fx=z, fy=z, interpolation=cv2.INTER_CUBIC); im = np.vstack([f(a), np.zeros((3, 200, 3), np.uint8), f(b)]); cv2.putText(im, f'{c} {n[:-6]} {t:g}', (3, 11), 0, .36, (0, 255, 255), 1, cv2.LINE_AA); T.append(np.pad(im, ((0, 5), (0, 5), (0, 0))))
C = int(os.environ.get('COLS', 12)); R = [np.hstack(T[i:i + C] + [np.zeros_like(T[0])] * (C - len(T[i:i + C]) if len(T) > C else 0)) for i in range(0, len(T), C)]; im = np.vstack(R); cv2.imwrite(O, im, [1, 88]); print(im.shape)
