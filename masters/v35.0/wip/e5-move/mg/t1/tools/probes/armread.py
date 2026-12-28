"""v31.0 (e5c3, R7) · THE ARMS' FINDINGS AS STRETCHES TO LOOK AT. Reads the rows tools/probes/e5c3arms.mjs wrote (one per
film, screen and moment: every shown arm's skin read against the skin it must not go into, tools/probes/armclip.js) and
joins the moments where an arm stands inside skin IN THE PICTURE (at least MINSEEN of its sampled vertices inside the frame,
deeper than MINDEPTH) into stretches: the film, the screen, from and to, the shot, who and which arm, what it goes into,
the deepest and where on the screen (NDC: x right, y up). A stretch is a LEAD: photographed full size at its middle and read
as a touch or a clip before anything moves (v12.3). Exits 1 if any stretch is found, so a run that finds none is a pass.
Usage: python3 -I tools/probes/armread.py <dir or .jsonl> [MINSEEN=3] [MINDEPTH=0.015]"""
import json, os, sys, glob
src = sys.argv[1]
MINSEEN = int(sys.argv[2]) if len(sys.argv) > 2 else 3
MINDEPTH = float(sys.argv[3]) if len(sys.argv) > 3 else 0.015
files = sorted(glob.glob(os.path.join(src, 'arms-*.jsonl'))) if os.path.isdir(src) else [src]
rows = []
for f in files:
    for line in open(f, encoding='utf-8'):
        line = line.strip()
        if line: rows.append(json.loads(line))
# the step each film was sampled at, to join neighbours
open_ = {}
stretches = []
key = lambda r, x: (r['film'], r['screen'], x['who'], x['arm'], x['into'])
last_t = {}
for r in rows:
    for x in r['f']:
        if x['seen'] < MINSEEN or x['depth'] < MINDEPTH: continue
        k = key(r, x)
        s = open_.get(k)
        if s and r['t'] - s['t1'] <= 0.6:
            s['t1'] = r['t']; s['depth'] = max(s['depth'], x['depth']); s['seen'] = max(s['seen'], x['seen'])
            if r['shot'] not in s['shots']: s['shots'].append(r['shot'])
            if x['ndc']: s['ndc'].append(x['ndc'])
        else:
            s = { 'film': r['film'], 'screen': r['screen'], 't0': r['t'], 't1': r['t'], 'who': x['who'], 'arm': x['arm'], 'into': x['into'],
                  'depth': x['depth'], 'seen': x['seen'], 'shots': [r['shot']], 'ndc': [x['ndc']] if x['ndc'] else [] }
            open_[k] = s; stretches.append(s)
# (and every head the picture shows part of and cuts: a face at the frame's edge)
cuts = []; openc = {}
for r in rows:
    for h in r.get('heads') or []:
        if not h[4]: continue
        k = (r['film'], r['screen'], h[0]); c = openc.get(k)
        if c and r['t'] - c['t1'] <= 0.6:
            c['t1'] = r['t']; c['xy'].append((h[1], h[2]))
            if r['shot'] not in c['shots']: c['shots'].append(r['shot'])
        else:
            c = { 'film': r['film'], 'screen': r['screen'], 'who': h[0], 't0': r['t'], 't1': r['t'], 'xy': [(h[1], h[2])], 'shots': [r['shot']] }
            openc[k] = c; cuts.append(c)
n_rows = len(rows)
print(f'{n_rows} rows read from {len(files)} file(s); {len(stretches)} stretches with an arm inside skin in the picture '
      f'(at least {MINSEEN} sampled vertices seen, deeper than {MINDEPTH * 100:.1f} cm)')
for s in sorted(stretches, key=lambda s: (s['film'], s['screen'], s['t0'])):
    nx = sum(p[0] for p in s['ndc']) / len(s['ndc']) if s['ndc'] else 0
    ny = sum(p[1] for p in s['ndc']) / len(s['ndc']) if s['ndc'] else 0
    print(f"{s['film']:6} {s['screen']:5} {s['t0']:6.2f}-{s['t1']:6.2f}  {s['who'][:22]:22} arm {s['arm']} into {s['into']:22} "
          f"deepest {s['depth'] * 100:4.1f} cm, seen {s['seen']:4}, at ({nx:+.2f},{ny:+.2f})  shots {','.join(map(str, s['shots']))[:60]}")
print(f'{len(cuts)} stretches with a head cut by the frame\'s edge')
for c in sorted(cuts, key=lambda c: (c['film'], c['screen'], c['t0'])):
    xs = [p[0] for p in c['xy']]; ys = [p[1] for p in c['xy']]
    print(f"{c['film']:6} {c['screen']:5} {c['t0']:6.2f}-{c['t1']:6.2f}  {c['who']:10} head cut, its middle at x {min(xs):+.2f}..{max(xs):+.2f}, y {min(ys):+.2f}..{max(ys):+.2f}  shots {','.join(map(str, c['shots']))[:60]}")
sys.exit(1 if stretches or cuts else 0)
