# judge11.py <seed> <out dir> <chapter> <film>:<phone|desk>:<from s> ...: today's film beside the new one, shuffled, for a judge who does not know which is new: eight pictures a second and a half apart of each (X.jpg, Y.jpg) and the drift of both over the same twelve seconds
import sys, os, json, random, shutil, cv2, numpy as np
seed, out, ch = int(sys.argv[1]), sys.argv[2], sys.argv[3]; os.makedirs(out, exist_ok=True); R = random.Random(seed); K = {}
def read(p, a, n, st):
    c = cv2.VideoCapture(p); fps = c.get(5) or 30; P, L = [], []; i0 = int(round(a * fps)); c.set(1, i0); want = {i0 + int(round(k * st * fps)) for k in range(n)}
    for i in range(i0, i0 + int(n * st * fps)):
        ok, im = c.read()
        if not ok: break
        h, w = im.shape[:2]; im = im[int(h * .11):int(h * .89)]
        if i in want: P.append(im)
        L.append(im[:, w // 2 - 3:w // 2 + 4])
    return P, (np.hstack(L) if L else None)
def bar(w, t): b = np.full((44, w, 3), 30, np.uint8); cv2.putText(b, t, (14, 31), 0, .9, (255, 255, 255), 2, cv2.LINE_AA); return b
j = 0
for q in sys.argv[4:]:
    f, s, a = q.split(':'); a = float(a); S = {k: read('%s/%s/%s-%s.mp4' % (r, ch, f, s), a, 8, 1.5) for k, r in (('before', '/workspace/base'), ('after', '/root/l-cam/fin'))}
    if any(len(S[k][0]) < 8 for k in S): print('too short', q, [len(S[k][0]) for k in S]); continue
    j += 1; d = '%s/%02d' % (out, j); os.makedirs(d, exist_ok=True); o = ['after', 'before'] if R.random() < .5 else ['before', 'after']; n = min(S[k][1].shape[1] for k in S)
    for x, k in zip('XY', o):
        P = S[k][0]; c = 2 if s == 'desk' else 4; w = 2400 // c; P = [cv2.resize(p, (w, int(w * p.shape[0] / p.shape[1])), interpolation=cv2.INTER_AREA) for p in P]
        cv2.imwrite('%s/%s.jpg' % (d, x), np.vstack([bar(2400, '%02d   %s   eight pictures, 1.5 seconds apart, left to right, then the next row' % (j, x))] + [np.hstack(P[i:i + c]) for i in range(0, 8, c)]), [1, 90])
    H = S[o[0]][1].shape[0]; G = S[o[1]][1]; G = G if G.shape[0] == H else cv2.resize(G, (G.shape[1], H)); cv2.imwrite(d + '/drift.jpg', np.vstack([bar(n, '%02d   X' % j), S[o[0]][1][:, :n], bar(n, '%02d   Y' % j), G[:, :n]]), [1, 90]); K['%02d' % j] = {'moment': q, 'X': o[0], 'Y': o[1]}; print('%02d' % j, q, n)
json.dump(K, open(out.rstrip('/') + '.key.json', 'w'), indent=1); shutil.copy('/root/l-cam/u15/ASK.txt', out + '/ASK.txt')
