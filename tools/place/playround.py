"""playround.py <folder on the card> : the reading of tools/place/playround.sh: each view held against his own picture of it: how much of it is wholly black, how bright it is, whose colour it has; the twelve furthest off laid side by side in /root/playround.jpg"""
import cv2, glob, re, os, sys, collections, numpy as np
O = sys.argv[1]; L = lambda v: (v / 255) ** 2.2
def st(f):
    a = cv2.imread(f); h, w = a.shape[:2]; b = a[int(h * .04):int(h * .60)]; g = cv2.GaussianBlur(b, (0, 0), 3).max(2); m = b.reshape(-1, 3).mean(0)[::-1]; return (g < 14).mean() * 100, m
R = []
for f in sorted(glob.glob(O + '/*/*-1.jpg')):
    q = f.replace(O, '/root/blkhis')
    if not os.path.exists(q): continue
    (bn, n), (bh, h) = st(f), st(q); k = h.mean() / max(1, n.mean()); hue = np.abs(h / max(1, h.mean()) - n / max(1, n.mean())).max(); R.append(dict(f=f, q=q, c=f.split('/')[-2], n=re.sub(r'.*/|-phone|-1\.jpg', '', f), bn=bn, bh=bh, k=k, hue=hue, m=n.mean(), h=h.mean()))
D = collections.defaultdict(list); [D[r['c']].append(r) for r in R]; print(len(R), 'views beside his own')
for c, Q in D.items(): print('%-5s his light / ours %.2f · off by more than a fifth: %d of %d' % (c, L(np.mean([r['h'] for r in Q])) / max(1e-6, L(np.mean([r['m'] for r in Q]))), sum(not .83 < r['k'] < 1.2 and r['h'] > 9 for r in Q), len(Q)))
B = [r for r in R if r['bn'] - r['bh'] > 4 and r['bn'] > 8]; print('BLACKER THAN HIS:', len(B)); [print('  %-34s ours %3.0f%% black, his %3.0f%%' % (r['n'], r['bn'], r['bh'])) for r in sorted(B, key=lambda r: r['bh'] - r['bn'])[:24]]
W = sorted([r for r in R if r['h'] > 9 and (not .83 < r['k'] < 1.2 or r['hue'] > .16)], key=lambda r: -abs(np.log(r['k'])) - r['hue']); print('OFF IN BRIGHTNESS OR COLOUR:', len(W)); [print('  %-34s his %3.0f ours %3.0f  colour off by %.2f' % (r['n'], r['h'], r['m'], r['hue'])) for r in W[:40]]
T = []; seen = set()
for r in W + B:
    key = (r['c'], r['n'].rsplit('-', 1)[1], round(r['m']));
    if key in seen: continue
    seen.add(key); two = []
    for f, t in ((r['q'], 'HIS ' + r['n'].replace('phase_', '')), (r['f'], 'NEW')): a = cv2.resize(cv2.imread(f), (150, 325), interpolation=cv2.INTER_AREA); cv2.putText(a, t, (3, 12), 0, .33, (0, 255, 255), 1, cv2.LINE_AA); two.append(a)
    T.append(np.hstack(two + [np.zeros((325, 6, 3), np.uint8)]))
    if len(T) == 12: break
if T:
    while len(T) % 4: T.append(T[0] * 0)
    cv2.imwrite('/root/playround.jpg', np.vstack([np.hstack(T[i:i + 4]) for i in range(0, len(T), 4)]), [1, 88])
