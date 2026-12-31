"""cuts.py <chapter> [chapter ..]: HIS CUTS TO THE THOUSANDTH OF A SECOND (31 Dec 2026). docs/lens/his keeps his cameras ten a second: a cut was known to a tenth, and all of mine that changes at his cuts (a room's level, its colour, a lamp hung for one shot) changed up to six pictures before the picture did: one bright flash ahead of a cut, which no still shows (flicker.mjs, strip.py).
   The films are stepped again, half a thousandth at a time round each cut, in plain Node (tools/lens/walk.mjs FINE=), the roundest number inside the step taken (a cue is a number somebody wrote), and written to docs/lens/his/cuts.json, which shotlist.py reads for every shot's beginning and end. A cut that is none (null: he turns his head fast, ten degrees in a tenth of a second) is no place for anything to change at once.
     ENC_DIST=<build> python3 tools/place/cuts.py e4c2 [..]        [OUT=<another file>] """
import sys, os, json, subprocess, tempfile; R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, R + '/tools/place'); from shotlist import shots
OUT = os.environ.get('OUT') or R + '/docs/lens/his/cuts.json'
def roundest(a, b):
    for g in (1, .5, .25, .2, .1, .05, .02, .01, .005, .002, .001, .0005):
        k = int(b / g + 1e-7) * g
        if k > a - 1e-7: return round(k, 4)
    return round(b, 4)
for ch in sys.argv[1:]:
    S = shots(ch, exact=False); want = {f: [(round(q['from'], 3), round(q['i'] * .1 - .072, 3), round(q['i'] * .1 + .04, 3)) for q in v[1:]] for f, v in S.items()}; d = tempfile.mkdtemp(); f1, f2 = d + '/want.json', d + '/cuts.json'; json.dump({f: [[a, b] for _, a, b in v] for f, v in want.items()}, open(f1, 'w'))      # (row i of the kept cameras is the picture at i / 10 + 1 / 30 s)
    r = subprocess.run(['node', R + '/tools/lens/walk.mjs', ch], cwd=R, env={**os.environ, 'FINE': f1, 'CUTSOUT': f2, 'BONES': '0', 'ROWS': '0'}, capture_output=True, text=True)
    if not os.path.exists(f2): print(ch, 'could not be stepped:', (r.stdout + r.stderr)[-400:]); continue
    C = json.load(open(f2)); got = {}; n = m = 0; off = []
    for f, w in want.items():
        L = []
        for c, a9, b9 in w:
            near = sorted((q for q in C.get(f, []) if q[0] > a9 - .04 and q[1] < b9 + .04), key=lambda q: -(q[2] * 3 + q[3] / 10 + q[4] / 20)); n += 1
            if not near: L.append(None); m += 1; continue
            x = roundest(near[0][0], near[0][1]); L.append(x); off.append(x - c)
        got[f] = [[c, x] for (c, _, _), x in zip(w, L)]
    J = json.load(open(OUT)) if os.path.exists(OUT) else {}; J[ch] = got; json.dump(J, open(OUT, 'w'), separators=(',', ':')); print('CUTS', ch, n, 'cuts,', m, 'of them no cut but a quick turn of the lens (what changes there must ease); the list was off by', '%.3f to %.3f s' % (min(off), max(off)) if off else '-', [f'{f}:{c}' for f, L in got.items() for c, x in L if x is None][:8])
