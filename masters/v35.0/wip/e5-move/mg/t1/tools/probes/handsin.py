"""v29.1 (R124, from R117's desktop pass: Grandmaster Pho's hand at a desk's edge in ending B's last talk, read as a mitten):
EVERY HAND INSIDE A FILM'S PICTURE, read from a film probe's rows (tools/probes/e5c1films.mjs or e5c1ends.mjs, MODE=seek;
rows = a phone's shape, rowsD = a desk's). For every row with the picture up (the film's fade under 0.5), each visible
person's two hand bones (the wrist: a Mixamo hand bone) carried through that row's own lens (eye, yaw, pitch, fov, aspect,
no roll), and flagged where the wrist stands inside the picture (|x| under 1.0 of the half-width, y inside the bars at 0.78),
or within REACH of it (the fingers reach about 0.18 m past the wrist: a wrist just outside can still put the hand in). Rows
are joined into stretches with the shot's name, so a hand on screen is a list of times to look at, never a guess.
Usage: python3 tools/probes/handsin.py <run dir> [WHO=regex] [MIN=0.2]"""
import json, math, os, sys, glob, re
D = sys.argv[1]; WHO = re.compile(sys.argv[2]) if len(sys.argv) > 2 else re.compile('.'); MIN = float(sys.argv[3]) if len(sys.argv) > 3 else 0.2
REACH = 0.18
def proj(L, p):
    t, fov, asp, ex, ey, ez, yaw, pitch = L[:8]
    ps, th = math.radians(yaw), math.radians(pitch)
    d = (-math.sin(ps) * math.cos(th), math.sin(th), -math.cos(ps) * math.cos(th))
    r = (math.cos(ps), 0.0, -math.sin(ps))
    u = (r[1]*d[2]-r[2]*d[1], r[2]*d[0]-r[0]*d[2], r[0]*d[1]-r[1]*d[0])
    v = (p[0]-ex, p[1]-ey, p[2]-ez)
    zc = sum(a*b for a, b in zip(v, d))
    if zc <= 0.05: return None
    tv = math.tan(math.radians(fov) / 2)
    return (sum(a*b for a, b in zip(v, r)) / (zc * tv * asp), sum(a*b for a, b in zip(v, u)) / (zc * tv), zc, tv)
for f in sorted(glob.glob(os.path.join(D, '*-seek-*.json'))):
    J = json.load(open(f)); labels = J.get('labels') or []
    for key, shape in (('rows', J.get('view') == 'desktop' and 'desk' or 'phone'), ('rowsD', 'desk')):
        R = J.get(key) or []
        if not R: continue
        runs = {}
        for row in R:
            L = row['L']
            if (L[8] or 0) >= 0.5: continue
            for i, P in enumerate(row.get('P') or []):
                if not P or not P[0]: continue
                lab = labels[i] if i < len(labels) else str(i)
                if not WHO.search(lab): continue
                for side, hi in (('left', 7), ('right', 8)):
                    h = P[hi] if len(P) > hi else None
                    if not h: continue
                    q = proj(L, h)
                    if not q: continue
                    x, y, zc, tv = q
                    m = REACH / (zc * tv)                      # the fingers' reach in the half-height's units at that depth
                    inside = abs(x) < 1.0 and abs(y) < 0.78
                    near = not inside and abs(x) < 1.0 + m / L[2] and abs(y) < 0.78 + m
                    if not (inside or near): continue
                    k = (lab, side)
                    rr = runs.setdefault(k, [])
                    if rr and L[0] - rr[-1]['t1'] < 0.25: rr[-1]['t1'] = L[0]; rr[-1]['in'] |= inside; rr[-1]['shots'].add(L[9]); rr[-1]['x'] = (min(rr[-1]['x'][0], x), max(rr[-1]['x'][1], x)); rr[-1]['y'] = (min(rr[-1]['y'][0], y), max(rr[-1]['y'][1], y))
                    else: rr.append({ 't0': L[0], 't1': L[0], 'in': inside, 'shots': {L[9]}, 'x': (x, x), 'y': (y, y) })
        name = os.path.basename(f).replace('.json', '')
        out = []
        for (lab, side), rr in runs.items():
            for r in rr:
                if r['t1'] - r['t0'] < MIN: continue
                out.append((r['t0'], '%7.1f-%6.1fs %-16s %-5s %s x %+.2f..%+.2f y %+.2f..%+.2f  %s' % (r['t0'], r['t1'], lab, side, 'IN  ' if r['in'] else 'edge', r['x'][0], r['x'][1], r['y'][0], r['y'][1], ', '.join(sorted(s for s in r['shots'] if s))[:90])))
        print('==', name, shape + ':', len(out), 'stretches of', MIN, 's or more')
        for _, s in sorted(out): print('  ', s)
