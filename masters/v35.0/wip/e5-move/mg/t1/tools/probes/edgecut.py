"""v29.1 (R124, from R117's desktop pass): FACES AT THE FRAME'S EDGE OR UNDER THE BARS, read from a film probe's rows
(tools/probes/e5c1films.mjs or e4c5films.mjs, MODE=seek; rows = a phone's shape, rowsD = a desk's). For every row with the
picture up (the film's fade under 0.5): each visible person's head bone carried through that row's own lens (eye, yaw,
pitch, fov, aspect, no roll), and flagged where the head stands in the frame's side band (0.84 to 1.16 of the half-width:
a face cut by the edge) or at the top under the bars (0.70 to 1.10 of the half-height, the bars covering past 0.78) while
inside the width. Consecutive rows are joined into stretches with the shot's name; a stretch shorter than MIN seconds is a
pass-by (said, not counted). Usage: python3 tools/probes/edgecut.py <run dir> [MIN=0.6]"""
import json, math, os, sys, glob
D = sys.argv[1]; MIN = float(sys.argv[2]) if len(sys.argv) > 2 else 0.6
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
    return (sum(a*b for a, b in zip(v, r)) / (zc * tv * asp), sum(a*b for a, b in zip(v, u)) / (zc * tv), zc)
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
                if not P or not P[0] or not P[4]: continue
                q = proj(L, P[4])
                if not q: continue
                x, y, z = q
                side = 0.84 <= abs(x) <= 1.16 and -1.0 < y < 0.9
                top = abs(x) < 1.0 and 0.70 <= y <= 1.10
                if not (side or top): continue
                lab = labels[i] if i < len(labels) else str(i)
                k = (lab, 'side' if side else 'top')
                rr = runs.setdefault(k, [])
                if rr and L[0] - rr[-1]['t1'] <= 0.25: rr[-1]['t1'] = L[0]; rr[-1]['xs'].append(x); rr[-1]['ys'].append(y); rr[-1]['shots'].add(L[9])
                else: rr.append({'t0': L[0], 't1': L[0], 'xs': [x], 'ys': [y], 'shots': {L[9]}})
        name = os.path.basename(f).replace('.json', '')
        out = []
        for (lab, kind), rr in runs.items():
            for r in rr:
                dur = r['t1'] - r['t0']
                out.append((r['t0'], f"  {r['t0']:6.1f}-{r['t1']:6.1f}s {'' if dur >= MIN else '(pass-by) '}{lab:16s} {kind:4s} head x {min(r['xs']):+.2f}..{max(r['xs']):+.2f} y {min(r['ys']):+.2f}..{max(r['ys']):+.2f}  {', '.join(sorted(s for s in r['shots'] if s))[:60]}", dur >= MIN))
        out.sort()
        print(f"== {name} {shape}: {sum(1 for o in out if o[2])} stretches of {MIN}s or more, {sum(1 for o in out if not o[2])} pass-bys")
        for o in out:
            if o[2]: print(o[1])
