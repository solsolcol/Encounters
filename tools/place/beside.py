#!/usr/bin/env python3
"""beside.py <chapter> <folder of new pictures> [out.jpg] [--only film:second,..] [--most 24] [--wide 7] [--base /root: where his and the live pictures stand] · A CHAPTER'S NEW PICTURES BESIDE HIS OWN GAME OF 26 DECEMBER AND THE LIVE ONE, WITH THE LIGHT OF EACH MEASURED
(2 Jan 2027, Chad's R360 "Some chapters look completely off from what i intended", R440, R457 "Why is his room so dark?"). Run on the rented card, where the pictures are (/root/h24 his, /root/s310s /root/s24 /root/s24x live).
For every moment: how bright (the middle of the picture, 0 to 255), its colour (red, green, blue), how much of it is wholly black, and how far the new one stands from his: DARK / BRIGHT beyond a tenth, BLACK where more of it is black than in his, WARM / COLD / GREEN / PINK where its colour has moved.
The last line is what one number each lamp's light must be turned by for the whole chapter: his, over new."""
import sys, re, glob, numpy as np, cv2
A = sys.argv[1:]; opt = {}; i = 0; P = []
while i < len(A):
    if A[i].startswith('--'): opt[A[i][2:]] = A[i + 1]; i += 2
    else: P.append(A[i]); i += 1
ch, new = P[0], P[1]; out = P[2] if len(P) > 2 else '/root/beside.jpg'; most, wide = int(opt.get('most', 24)), int(opt.get('wide', 7)); only = set(opt['only'].split(',')) if 'only' in opt else None
def find(*D):
    R = {}
    for d in D:
        for f in sorted(glob.glob(d + '/**/' + ch + '-*-phone-*.jpg', recursive=True)):
            m = re.search(ch + r'-(.+?)-phone-([0-9.]+)-1\.jpg$', f)
            if m and 'pbr' not in f and 'surf' not in f.split('/')[-1]: R.setdefault((m[1], float(m[2])), f)
    return R
BASE = opt.get('base', '/root'); H, L, N = find(BASE + '/h24', BASE + '/rr/his'), find(BASE + '/s310s', BASE + '/s24', BASE + '/s24x', BASE + '/rr/live'), find(new); lin = lambda a: np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4)
def read(f):
    a = cv2.imread(f); h, w = a.shape[:2]; b = a[int(h * .10):int(h * .88)]; s = cv2.resize(b, (78, 132), interpolation=cv2.INTER_AREA)[:, :, ::-1].astype(float); return a, s.mean(), s.reshape(-1, 3).mean(0), (b.max(2) < 9).mean() * 100, lin(s / 255).mean()
K = [k for k in sorted(set(N) & (set(H) | set(L))) if not only or '%s:%g' % k in only]; I = []; R = []
print('%-16s %-28s %-28s %-28s' % ('', 'his', 'live', 'new'))
for k in K:
    X = [read(S[k]) if k in S else None for S in (H, L, N)]; f = lambda x: '-' if x is None else '%3.0f (%3.0f %3.0f %3.0f) %2.0f%%' % (x[1], *x[2], x[3]); ref = X[0] or X[1]; n = X[2]; d = (n[1] + 3) / (ref[1] + 3); c0, c1 = ref[2] / (ref[2].sum() + 1e-6), n[2] / (n[2].sum() + 1e-6); dc = (c1 - c0) * 100; W = []
    if d < .9: W.append('DARK %.0f%%' % (d * 100))
    if d > 1.12: W.append('BRIGHT %.0f%%' % (d * 100))
    if n[3] > ref[3] + 1.5: W.append('BLACK +%.0f' % (n[3] - ref[3]))
    if ref[1] > 12:
        if dc[0] - dc[2] > 4: W.append('WARM')
        if dc[2] - dc[0] > 4: W.append('COLD')
        if dc[1] > 2: W.append('GREEN')
        if dc[1] < -2: W.append('PINK')
    print('%-16s %-28s %-28s %-28s %s' % ('%s %g' % k, *(f(x) for x in X), ' '.join(W))); R.append((ref[4], n[4], len(W))); I.append((len(W), k, X, W))
r = np.array(R).reshape(-1, 3); print('%d moments, %d of them off · the whole chapter: his light / new = %.2f (linear)' % (len(R), (r[:, 2] > 0).sum(), r[:, 0].sum() / max(1e-6, r[:, 1].sum())))
if len(I) > most: I = sorted(sorted(I, key=lambda q: -q[0])[:most], key=lambda q: q[1])
T = []
for _, k, X, W in I:
    row = []
    for n, x in zip(('HIS', 'LIVE', 'NEW'), X):
        if x is None: continue
        a = x[0]; h, w = a.shape[:2]; a = cv2.resize(a, (int(w * 250 / h), 250), interpolation=cv2.INTER_AREA); cv2.putText(a, n + (' %s %g' % k if n != 'LIVE' else ''), (3, 11), 0, .34, (0, 255, 255), 1, cv2.LINE_AA); row.append(np.pad(a, ((0, 4), (0, 1), (0, 0))))
    T.append(np.pad(np.hstack(row), ((0, 0), (0, 7), (0, 0))))
if T:
    w = max(t.shape[1] for t in T); T = [np.pad(t, ((0, 0), (0, w - t.shape[1]), (0, 0))) for t in T]; m = max(1, wide // 2 if w > 300 else wide); T += [np.zeros_like(T[0])] * ((-len(T)) % m); cv2.imwrite(out, np.vstack([np.hstack(T[k:k + m]) for k in range(0, len(T), m)]), [1, 86])
