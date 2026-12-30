#!/usr/bin/env python3
"""evens.py <his moments, each with its lamps> <the same moments of a build, each with its place and hour> <the folder of the places' light> · THE COLOUR OF EVERY HOUR'S OWN SKY AND LAMPS (30 Dec 2026, R360). A place's light was worked out with one colour of its even light and of each lamp, taken at one moment of the chapter (take.mjs); at another hour, a warm evening whose sums were
   taken at night, the whole room was then multiplied by one average colour, where his own game has each wall and ceiling in its own: a corridor's beige wall stood lavender, its ceiling olive, and the shot by shot correction (hisfilm.py) fought it for five rounds. Here each of the 1,024 moments, photographed in his own game with every lamp in full colour written beside it
   (lamps.sh: `lq`), is put with the place and the hour it is drawn in now, and each hour gets its own: evens.json: { "<place>.<hour>": { he: six numbers, up and down, without the grey studio, lamps: { <its number in the place's list>: [r, g, b] } } }, read by filmpack.py"""
import sys, os, re, json, glob, numpy as np
HIS, NOW, FLD = sys.argv[1:4]; W = np.array([.2126, .7152, .0722]); lum = lambda c: float(np.dot(c, W)); tot = 0
for d in sorted(glob.glob(HIS + '/*/log.txt')):
    c = d.split('/')[-2]; Q = {}; j = None
    for l in open(d):
        m = re.search(r'JS (\{.*\})', l)
        if m:
            try: j = json.loads(m[1])
            except Exception: j = None
            continue
        m = re.search(r'(' + c + r'-.+-phone-[\d.]+) place', l)
        if m and j: Q[m[1]] = j; j = None
    fj = f'{FLD}/{c}/fine.json'
    if not os.path.exists(fj): continue
    J = json.load(open(fj)); by = {}
    for l in open(f'{NOW}/{c}/log.txt'):
        m = re.search(r'(' + c + r'-.+-phone-[\d.]+) place (-?\d+) hour (\d+)', l)
        if m and m[1] in Q and m[2] != '-1': by.setdefault((m[2], m[3]), []).append(Q[m[1]])
    out = {}
    for (p, h), L in by.items():
        F = (J.get(p) or {}).get('film')
        if not F: continue
        he = []; lm = {}
        for q in L:
            u, g = np.zeros(3), np.zeros(3)
            for k, C, G, P in q['lq']:
                if k == 3: u += C; g += G
                elif k == 4: u += C; g += C
                else:
                    best, bd = None, .6
                    for i, o in enumerate(F['own']):
                        if o['k'] != k: continue
                        dd = 1 - float(np.dot(G, o['d'])) if k == 0 else float(np.linalg.norm(np.array(P) - np.array(o['p'])))
                        if dd < bd: bd, best = dd, i
                    if best is not None: lm.setdefault(best, []).append(C)
            he.append(np.concatenate([u, g]))
        he.sort(key=lambda v: lum(v[:3])); m = he[len(he) // 2]; o = {'he': [round(float(v), 4) for v in m], 'n': len(L), 'lamps': {}}
        for i, C in lm.items(): C.sort(key=lum); o['lamps'][str(i)] = [round(float(v), 4) for v in C[len(C) // 2]]
        out[f'{p}.{h}'] = o; tot += 1
    json.dump(out, open(f'{FLD}/{c}/evens.json', 'w'), separators=(',', ':'))
    for k, o in out.items():
        b = np.array(J[k.split('.')[0]]['film']['he'][:3]); a = np.array(o['he'][:3]); x, y = a / max(1e-6, lum(a)), b / max(1e-6, lum(b))
        if np.abs(np.log((x + .02) / (y + .02))).max() > .18: print(c, k, 'its sky light stood', np.round(y, 2), 'and is', np.round(x, 2), f"({o['n']} moments)")
print('EVENS', tot, 'hours of places')
