# room.py <track folder> <phone|desk> : how much nearer each shot of a face could come before that face touches the picture's side, or the top bar
import sys, os, numpy as np; import shots as SH; SH.D = sys.argv[1]; from shots import load, shots
N = sys.argv[2]; T = {}
for f in sorted(os.listdir(sys.argv[1])):
    if not f.endswith('.' + N + '.json') or f.startswith(('glimpse', 'mirrorHeld')): continue
    d = load(f); asp = d['asp']
    for s in shots(d):
        if not s['foc'] or s['name'] in ('held', 'home', 'fall', 'back', 'ask'): continue
        fd = np.median([q[0] for q in s['foc']]); best = None
        for w, h in s['F'].items():
            if abs(np.median(h[:, 2]) - fd) < 0.35 and np.median(h[:, 3]) > 0.06: best = (w, h)
        if not best: continue
        w, h = best; z = np.tan(np.radians(s['A'][-len(h):, 8]) / 2); side = np.abs(h[:, 0]) + 0.80 * h[:, 3] / asp; top = h[:, 1] + 1.15 * h[:, 3]; low = -(h[:, 1] - 0.95 * h[:, 3]); T.setdefault(s['name'], []).append((d['film'], round(s['t0'], 1), w[:3], 100 * np.median(h[:, 3]) * 0.65 / (asp if N == 'phone' else 1), np.percentile(side, 98), np.percentile(top, 98) / 0.80, np.percentile(low, 98) / 0.80, round(float(np.median(s['A'][:, 8])), 1)))
for n, q in sorted(T.items()): print(n.ljust(9), ' '.join('%s@%s %s %.0f%%%s side%.2f top%.2f low%.2f fov%.0f |' % (a, b, w, g, 'W' if N == 'phone' else 'H', s, t, l, fv) for a, b, w, g, s, t, l, fv in q))
