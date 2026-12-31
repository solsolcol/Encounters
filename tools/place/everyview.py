#!/usr/bin/env python3
"""everyview.py <out folder> · A PICTURE OF EVERY VIEW HIS FILMS HOLD, NONE TWICE (31 Dec 2026, Chad's R386: "I wonder how many more bugs and issues and problems there are if i didnt look for it"): from where his lens stood ten times a second in every film (docs/lens/his): one moment for each view that is really another (the lens 2.4 m on, turned a third of a right angle and more, or much wider), and one more where a shot is held long; a view another film of the chapter has already shown (the same place, the same way) is not taken again.
   Writes <out>/<chapter>.txt as see.mjs takes them; the pictures are then LOOKED AT, each for what is in it (sheets: rowsheet.py), never measured."""
import json, gzip, math, glob, os, sys
O = sys.argv[1]; os.makedirs(O, exist_ok=True); R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); N = {'intro': 'opening', 'endA': 'A', 'endB': 'B', 'endC': 'C', 'endD': 'D'}; tot = 0; say = []
CUT = json.load(open(R + '/docs/lens/his/cuts.json'))
for f in sorted(glob.glob(R + '/docs/lens/his/*.json.gz')):
    c = os.path.basename(f)[:-8]; H = json.loads(gzip.open(f).read()); had = []; W = {}; n = 0
    for k in sorted(H, key=lambda k: (k != 'intro', k.startswith('end'), k)):
        p = None; T = []
        for q in H[k]['r']: p = [v + (p[i] if p else 0) for i, v in enumerate(q)]; T.append(p)
        turn = lambda a, b: math.degrees(math.acos(max(-1, min(1, sum(x * y for x, y in zip(a[3:6], b[3:6])) / 1e8)))); far = lambda a, b: math.dist(a[:3], b[:3]) / 1000; cuts = [q[0] for q in CUT.get(c, {}).get(k, [])]
        i = 0; L = []; end = len(T); last = None; tl = -99
        while i < end:
            t = i / 10; r = T[i]; new = last is None and t >= .9 or last is not None and (far(r, last) > 2.4 or turn(r, last) > 32 or abs(r[9] - last[9]) / 10 > 20 or t - tl > 15)
            if new and any(-.12 < t - x < .35 for x in cuts): i += 4; continue      # (never on a cut: half a second into the shot)
            if new and t < end / 10 - .7:
                j = min(end - 1, i + 4); q = T[j]
                if far(q, r) < 2 and turn(q, r) < 25: r = q; t = j / 10
                if not any(far(r, h) < .6 and turn(r, h) < 14 and abs(r[9] - h[9]) < 120 and t - tl <= 15 for h in had): L.append(t); had.append(r)
                last = r; tl = t; i = int(t * 10) + 1; continue
            i += 1
        if L: W[N.get(k, k)] = L; n += len(L)
    open(f'{O}/{c}.txt', 'w').write('\n'.join(f'{k}=' + ','.join(f'{t:.1f}' for t in W[k]) for k in W) + '\n'); tot += n; say.append(f'{c} {n}')
print(' '.join(say), '| all', tot)
