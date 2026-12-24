# shots.py <track folder> <phone|desk> [film ...] : every shot of our films from the lens itself: how long, what it does, who speaks in it, how big the faces are and whether one is cut, how the focus lies
import json, sys, os, numpy as np
D, N = (sys.argv + ["", ""])[1:3]; only = sys.argv[3:]; LN = {r['key']: r for r in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../masters/v33.0/script/lines.json')))['lines']}
def load(f): return json.load(open(os.path.join(D, f)))
def shots(d):
    R = d['rows']; seg = np.array([r[1] for r in R]); st = [0] + list(np.flatnonzero(np.diff(seg)) + 1) + [len(R)]; o = []
    for a, b in zip(st, st[1:]):
        r = R[a:b]; A = np.array([x[:9] for x in r], float); t0, t1 = A[0, 0], A[-1, 0]; k = d['keys'][int(seg[a])] if int(seg[a]) < len(d['keys']) else ['?', '?']
        F = {}
        for w in ('cheryl', 'zavier', 'clerk'):
            h = np.array([x[10][w] for x in r if w in x[10]], float)
            if len(h) > 0.4 * len(r): F[w] = h
        L = [(q, d['T'][q], LN[q].get('secs', 2)) for q in d['T'] if q in LN and d['T'][q] < t1 and d['T'][q] + LN[q].get('secs', 2) > t0]; foc = [x[9] for x in r if x[9]]
        o.append(dict(film=d['film'], name=k[1], t0=t0, t1=t1, dur=t1 - t0, A=A, F=F, L=sorted(L, key=lambda q: q[1]), foc=foc, r=r))
    return o
if __name__ == '__main__':
    for f in sorted(os.listdir(D)):
        if not f.endswith('.' + N + '.json') or (only and f.split('.')[0] not in only): continue
        d = load(f); print('==', d['film'], N, 'ends', round(d['end'], 1))
        for s in shots(d):
            A = s['A']; mv = np.linalg.norm(A[-1, 2:5] - A[0, 2:5]); tn = np.degrees(np.hypot(A[-1, 5] - A[0, 5], A[-1, 6] - A[0, 6])); asp = d['asp']
            fc = ' '.join('%s %.0f%%w%s' % (w[:3], 100 * np.median(h[:, 3]) * 0.65 / asp, '' if (np.abs(h[:, 0]) + h[:, 3] * 0.75 / asp < 1).mean() > 0.97 and (np.abs(h[:, 1]) + h[:, 3] < 0.84).mean() > 0.9 else '(edge)') for w, h in s['F'].items() if np.median(h[:, 3]) > 0.045 and (np.abs(h[:, 0]) < 1.05).mean() > 0.6)
            print('  %7.2f %5.1fs %-9s fov %2.0f>%2.0f moves %.2f m turns %4.1f° | %s | %s | %s' % (s['t0'], s['dur'], s['name'][:9], A[0, 8], A[-1, 8], mv, tn, ('focus %.1f m' % np.median([q[0] for q in s['foc']]) if s['foc'] else 'sharp').ljust(11), fc or 'no face', ' '.join('%s' % q[0].replace('55', '') for q in s['L'])))
