#!/usr/bin/env python3
"""paintfit.py js <out.js>  |  paintfit.py read <words of see.mjs> <pictures>/<chapter> <his>/<chapter> [--all] · WHICH PAINT OF A PLACE HAS LEFT HIS COLOUR, AND BY HOW MUCH (2 Jan 2027, Chad's R360: "Some chapters look completely off from what i intended"). tint.py says what a whole shot asks; it cannot say that the ceiling is three times too bright while the floor is right.
   Here the running game is asked at every moment which paint stands at each small square of the picture (surfaces.js draws every paint as a number; `js` writes that question), and the same square is read in our picture and in his own of 26 December: paint by paint, by what each colour must be multiplied (as light, not as the screen's numbers) to stand in his. The middle over all moments;
   how far the moments disagree is said too: a paint that is right in one hour and wrong in another is the hour's fault, not the paint's. What it finds goes into `paints` of ctx.props.place (baked.mjs) or into the place's own set file.
     JSF=<out.js> JSALL=1 AS=1 K=1 node tools/place/see.mjs <chapter> <pictures>/<chapter> <moments>  > words.txt"""
import sys, os, re, json, glob
HERE = os.path.dirname(os.path.abspath(__file__)); GW, GH = 48, 84
if sys.argv[1] == 'js':
    s = open(HERE + '/surfaces.js', encoding='utf-8').read(); a = s.index('(() => {'); b = s.index('  const N = new Map(), AT = new Map();'); s = s[a:b]
    s += "const nm = [], ix = new Map(), g = []; for (let y = 0; y < %d; y++) for (let x = 0; x < %d; x++) { const X = Math.floor((x + 0.5) / %d * W), Y = H - 1 - Math.floor((y + 0.5) / %d * H), i = (Y * W + X) * 4, q = (v) => Math.round((v - 5) / 10), id = px[i] + px[i + 1] + px[i + 2] > 0 ? q(px[i]) + 25 * q(px[i + 1]) + 625 * q(px[i + 2]) : 0, e = id ? L[id - 1] : null; let k = -1; if (e) { const t = (e.r.k || e.r.c) + '@' + (e.r.on || '').split(' < ').pop() + (e.r.sk ? '*' : ''); if (!ix.has(t)) { ix.set(t, nm.length); nm.push(t); } k = ix.get(t); } g.push(k); } for (const e of L) e.m.dispose(); return 'PAINTMAP ' + JSON.stringify({ n: nm, g: g.join(' ') }); })()\n" % (GH, GW, GW, GH)
    open(sys.argv[2], 'w', encoding='utf-8').write(s); print('asked in', sys.argv[2]); sys.exit()
import cv2, numpy as np
words, mine, his = sys.argv[2:5]; ALL = '--all' in sys.argv; lin = lambda a: (np.clip(a, 0, 255) / 255.0) ** 2.2; D = {}; was = None
for l in open(words, encoding='utf-8', errors='replace'):      # (see.mjs says the answer first and the moment's name on the line of its picture after it)
    q = re.search(r'JS .*?PAINTMAP (\{.*\})', l)
    if q: was = q[1]; continue
    m = re.search(r's (\S+-(?:phone|desktop)-\S+) place', l)
    if not m or not was: continue
    m, was = (None, m[1], was), None; t = m[1]; F = sorted(glob.glob('%s/%s-*.jpg' % (mine, t))) or sorted(glob.glob('%s/%s.jpg' % (mine, t))); G = sorted(glob.glob('%s/%s-*.jpg' % (his, t))) or sorted(glob.glob('%s/%s.jpg' % (his, t)))
    if not F or not G: continue
    try: J = json.loads(m[2])
    except ValueError: continue
    a, b = cv2.imread(F[-1]), cv2.imread(G[-1])
    if a is None or b is None: continue
    sm = lambda p: cv2.resize(p, (GW * 4, GH * 4), interpolation=cv2.INTER_AREA).reshape(GH, 4, GW, 4, 3).mean((1, 3))[:, :, ::-1]; A, B = lin(sm(a)), lin(sm(b)); g = np.array([int(v) for v in J['g'].split()]).reshape(GH, GW)
    for k, n in enumerate(J['n']):
        if not ALL and not n.startswith('place:'): continue
        q = g == k; q[1:-1, 1:-1] &= (g[:-2, 1:-1] == k) & (g[2:, 1:-1] == k) & (g[1:-1, :-2] == k) & (g[1:-1, 2:] == k); q &= (A.max(2) > 2e-4) & (A.min(2) < .93) & (B.max(2) > 2e-4) & (B.min(2) < .93)      # (only squares that lie whole in that paint; nothing burnt, nothing black)
        if q.sum() < 8: continue
        D.setdefault(n, []).append((np.median(B[q] / np.maximum(A[q], 2e-4), 0), int(q.sum()), t, np.median(A[q], 0), np.median(B[q], 0)))
R = []
for n, L in D.items():
    r = np.array([v[0] for v in L]); w = np.array([v[1] for v in L], float); o = np.exp(np.median(np.log(np.maximum(r, 1e-3)), 0)); s = np.exp(np.abs(np.log(np.maximum(r, 1e-3)) - np.log(o)).mean()); R.append((w.sum() * float(np.abs(np.log(o)).mean()), n, o, s, len(L), int(w.sum()), L))
if '--each' in sys.argv:      # (one paint, moment by moment: a paint that is off alike in all is the paint's; one that is off in some is the light's)
    for z, n, o, s, k, w, L in R:
        if sys.argv[sys.argv.index('--each') + 1] in n: print(n[:44]); [print('   %-30s x %.2f %.2f %.2f  %4d squares' % (v[2], *v[0], v[1])) for v in sorted(L, key=lambda v: v[2])]
    sys.exit()
for z, n, o, s, k, w, L in sorted(R, reverse=True, key=lambda v: v[0])[:int(os.environ.get('TOP', 40))]:
    big = max(L, key=lambda v: v[1]); sc = lambda v: (np.clip(v, 0, 1) ** (1 / 2.2) * 255).round().astype(int).tolist()
    print('%-34s x %.2f %.2f %.2f   the moments differ by %.2f   %d moments, %d squares   e.g. %s ours %s his %s' % (n[:34], *o, s, k, w, big[2], sc(big[3]), sc(big[4])))
