#!/usr/bin/env python3
"""surfwant.py <folder of an ask's surf_<chapter> folders> <out.jpg> [chapter ...] · WHAT EACH PLAIN PAINT IS (31 Dec 2026, Chad's R366): every paint that is still one flat colour, or a drawn pattern without relief or shine (surfaces.py: bare, thin), cut out of the picture it fills most of, with its number, how much of its chapter's pictures it fills, and its key: so that each can be given what the real thing is made of. FROM=<number to begin at> N=<how many, 40> LEAST=<hundredths of a chapter's pictures, .5>"""
import sys, json, glob, os, collections, numpy as np, cv2
D, O, *WANT = sys.argv[1:]; R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); src = open(R + '/tools/place/surfaces.py').read(); SK = json.load(open(R + '/src/place/skins.json'))['chapters']; ns = {'SK': SK}; exec(src[src.index('def kind('):src.index("for f in sorted(glob")], ns); kind = ns['kind']; L = []
for d in sorted(glob.glob(D + '/surf_*')):
    c = os.path.basename(d)[5:]
    if WANT and c not in WANT or not os.path.exists(d + '/surf.txt'): continue
    P = []; last = None
    for l in open(d + '/surf.txt', errors='ignore'):
        if 'JS {' in l: last = json.loads(l[l.index('JS {') + 3:])
        elif last and ' place ' in l: P.append((l.split()[1], last)); last = None
    W = collections.defaultdict(lambda: [0, 0, None, None])
    for n, p in P:
        for r in p['rows']:
            k = kind(c, r)
            if k not in ('bare', 'thin'): continue
            q = W[r['k'] + '|' + r['on'][:30]]; q[0] += r['s'] / len(P)
            if r['s'] > q[1] and r.get('at'): q[1:] = [r['s'], n, dict(r, kind=k)]
    L += [(q[0], c, d, *q[1:]) for q in W.values() if q[2] and q[0] * 100 >= float(os.environ.get('LEAST', .5))]
L.sort(key=lambda x: -x[0]); print(len(L), 'plain paints'); a0, n0 = int(os.environ.get('FROM', 0)), int(os.environ.get('N', 40)); T = []
for i, (s, c, d, m, n, r) in list(enumerate(L))[a0:a0 + n0]:
    print(i, c, r['k'], r['ty'], 'on', r['on'][:50], r['kind'], round(s * 100, 1), 'map', r['map'], 'px/m', r['px'], 'rough', r['rough'], 'tri', r['tri'], n, r['at'])
    f = f'{d}/{n}-1.jpg'
    if not os.path.exists(f): continue
    im = cv2.imread(f); H, W0 = im.shape[:2]; x, y = int(r['at'][0] * W0), int(r['at'][1] * H); w = int(W0 * .30); x0, y0 = min(max(0, x - w), W0 - 2 * w), min(max(0, y - w), H - 2 * w); q = im[y0:y0 + 2 * w, x0:x0 + 2 * w].copy(); cv2.drawMarker(q, (x - x0, y - y0), (0, 255, 255), cv2.MARKER_CROSS, 34, 3); q = cv2.resize(q, (230, 230), interpolation=cv2.INTER_AREA); cv2.putText(q, f'{i} {c} {s * 100:.1f}', (4, 14), 0, .45, (0, 255, 255), 1, cv2.LINE_AA); T.append(np.pad(q, ((0, 4), (0, 4), (0, 0))))
C = 10; im = np.vstack([np.hstack(T[i:i + C] + [np.zeros_like(T[0])] * (C - len(T[i:i + C]))) for i in range(0, len(T), C)]); cv2.imwrite(O, im, [1, 88]); print(im.shape)
