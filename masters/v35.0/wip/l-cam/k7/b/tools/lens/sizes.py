# sizes.py <track folder> <film> <phone|desk> [q] : a film's CURVE OF SIZES, read off track.mjs: every picture, how long, its lens; each face in it: how much of the seen picture's height it fills (brow to chin; the seen picture is the middle 78 %), its eyes from the top of
#   that, the two eyes across it (-1 .. 1), which way the head is turned and the eyes look (+ to the right); the first third of the picture and its last where they differ; `!` an eye outside 0.8. With `q` the lines' words are left out. (docs/research/V34.0-LENS.md section 5)
import sys, json, numpy as np
D, F, N = sys.argv[1:4]; d = json.load(open(f'{D}/{F}.{N}.json')); R = d['rows']; K = [k for k in d['keys'] if k[2]] if d['keys'][0][2] else [d['keys'][0]] + [k for k in d['keys'][1:] if k[2]]; quiet = len(sys.argv) > 4
LN = {r['key']: r for r in json.load(open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)), '../../masters/v33.0/script/lines.json')))['lines']}; L = sorted([(v, k) for k, v in d['T'].items() if k in LN])
for i, k in enumerate(K):
    t0 = k[0]; t1 = K[i + 1][0] if i + 1 < len(K) else d['end']; rs = [r for r in R if t0 + 0.03 <= r[0] < t1 - 0.03]; o = []
    if not rs: continue
    for w in ('cheryl', 'zavier', 'clerk'):
        H = [(r[0], r[10][w]) for r in rs if w in r[10] and len(r[10][w]) >= 11]
        if len(H) < max(3, 0.3 * len(rs)): continue
        q = np.array([h[1] for h in H], float); s = q[:, 3] / 0.115 * 0.19 / 2 / 0.78
        if np.median(np.abs(q[:, 6] + q[:, 7]) / 2) > 1.15: continue
        n = max(1, len(q) // 3); e = lambda z: '%2.0f%% eyes %.2f at %+.2f %+.2f' % (100 * np.median(z[:, 3]) / 0.115 * 0.19 / 2 / 0.78, 0.5 - np.median(z[:, 8]) / 2 / 0.78, np.median(z[:, 6]), np.median(z[:, 7]))
        a, b = q[:n], q[-n:]; out = (np.abs(q[:, 6:8]).max(1) > 0.8).mean(); big = np.median(s) > 0.1
        o.append('%s %s%s turn %+.1f look %+.1f%s' % (w[:3], e(a), '' if e(a) == e(b) else ' > ' + e(b), np.median(q[:, 9]), np.median(q[:, 10]), ' !%.0f%%' % (100 * out) if out > 0.03 and big else ''))
    print('%7.2f %4.1fs %-9s fov %4.1f>%4.1f | %s' % (t0, t1 - t0, k[1], rs[0][8], rs[-1][8], ' ; '.join(o)))
    if not quiet:
        for v, key in L:
            if t0 <= v < t1: print('            %6.2f %-7s %s' % (v, key, LN[key]['text'][:150]))
