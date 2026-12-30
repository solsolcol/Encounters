"""gaffer.py <chapter> [<place.hour> ..]: THE LAMPS OF A SCENE'S LIGHTING DESIGN HUNG IN THE ROOM (Chad's R358, R359, 30 Dec 2026: "Cant you add more atmsopheric lighting to elevate the look? Like a wong kar wai movie"; "If the look is not significantly upgraded, you are just wasting time").
   What a scene should feel like is written by hand, place by place and hour by hour, in tools/place/gaffer/designs.json: a mood (moods.json: which colour the key, the edge behind a person, the walls, the sky, the shade are, how dark it is, how thick the air) and what hangs there because the story has it there (`lamps`). What follows from his own
   shots is worked out here: for every shot of his (tools/place/storyboard.py photographed them all, and noted where his lens and everybody's heads stood: <SB>/<chapter>/log.txt) who it looks at; where, in that very room, a lamp can hang that lights the face from the side the room's own light comes from (three quarters round, above the eyes, nothing in the
   way), and another behind them on the other side; which walls stand behind them, and a pool of light down each of a few; the rest is left dark. No lens is touched. Written: tools/place/gaffer/<chapter>.json, every lamp in it a thing that can be moved by hand (`keep`: true on a design: this never writes it again).
   Strengths are told by what they give where they fall: 1 stands as `mid` says on a grey card; a key is about 2.5, an edge 2, a wall 1.5, the shade .07.
     /root/bpyenv/bin/python tools/place/gaffer.py e5c1      (F: where take.mjs and filmroom.py left the places; SB: the photographs' notes)"""
import sys, os, json, re, math, runpy, numpy as np, bpy; from mathutils.bvhtree import BVHTree; from mathutils import Vector
CH = sys.argv[1]; WANT = sys.argv[2:]; R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); D = (os.environ.get('F') or '/root/film3') + '/' + CH; SB = (os.environ.get('SB') or '/root/sb') + '/' + CH + '/log.txt'; GD = R + '/tools/place/gaffer/'; A = np.array
MOOD = json.load(open(GD + 'moods.json')); DES = json.load(open(GD + 'designs.json')).get(CH, {}); OUT = GD + CH + '.json'; was = json.load(open(OUT)) if os.path.exists(OUT) else {}
FILM = {'opening': 'intro', 'A': 'endA', 'B': 'endB', 'C': 'endC', 'D': 'endD'}; SHOTS = {}; js = None
for l in open(SB):
    m = re.search(r'JS (\{.*)', l)
    if m:
        try: js = json.loads(m[1].strip())
        except Exception: js = None
    m = re.search(CH + r'-(.+)-phone-([\d.]+) place (-?\d+) hour (\d+)', l)
    if m and js: SHOTS.setdefault((m[3], (DES.get('hours') or {}).get(m[3] + '.' + m[4], m[4])), []).append({'film': FILM.get(m[1], m[1]), 't': float(m[2]), 'cam': A(js['cam'], float), 'look': A(js['look'], float), 'fov': js['fov'], 'who': [A(w, float) for w in js['who']]}); js = None
# which part of his film each photographed moment speaks for: its own shot, or, in a long one, as far as half way to the next
sys.path.insert(0, R + '/tools/place'); from shotlist import shots as his_shots
try: HIS = his_shots(CH)
except Exception as e: HIS = {}; print(CH, 'no record of his shots:', e)
for v in SHOTS.values():
    for s in v:
        if s['film'] not in HIS: s['on'] = ['play', -9, 1e6] if s['film'] == 'play' else [s['film'], -9, 1e6]; continue
        q = next((q for q in HIS[s['film']] if q['from'] <= s['t'] < q['to']), HIS[s['film']][-1]); T_ = sorted(o['t'] for w in SHOTS.values() for o in w if o['film'] == s['film'] and q['from'] <= o['t'] < q['to']); i = T_.index(s['t']) if s['t'] in T_ else 0; s['on'] = [s['film'], round(q['from'] - .05 if i == 0 else (T_[i - 1] + T_[i]) / 2, 2), round(q['to'] - .02 if i == len(T_) - 1 else (T_[i] + T_[i + 1]) / 2, 2), (1 if i == 0 else 0) + (2 if i == len(T_) - 1 else 0)]      # (1: it begins at a cut of his, 2: it ends at one)
unit = lambda v: v / max(1e-9, float(np.linalg.norm(v))); UP = A([0, 1.0, 0]); ang = lambda a, b: math.degrees(math.acos(max(-1, min(1, float(unit(a) @ unit(b))))))
def turn(v, deg): a = math.radians(deg); return A([v[0] * math.cos(a) + v[2] * math.sin(a), v[1], -v[0] * math.sin(a) + v[2] * math.cos(a)])
def deep(a, b):
    o = json.loads(json.dumps(a))
    for k, v in b.items(): o[k] = {**o[k], **v} if isinstance(v, dict) and isinstance(o.get(k), dict) else v
    return o
def mood(name):
    m = MOOD[name]; return deep(mood(m['of']), m) if 'of' in m else json.loads(json.dumps(m))
places = {}
def place(n):
    if n in places: return places[n]
    keep = sys.argv; sys.argv = ['x', D, n]; G = runpy.run_path(R + '/tools/stage/filmroom.py', run_name='x'); sys.argv = keep; T = G['T']; P = T[:, :9].reshape(-1, 3); tree = BVHTree.FromPolygons([tuple(map(float, v)) for v in P], [(i * 3, i * 3 + 1, i * 3 + 2) for i in range(len(T))], epsilon=0.0); F = np.load(f'{D}/{n}.film.npz') if os.path.exists(f'{D}/{n}.film.npz') else None
    def hit(o, d, far=60.0): d = unit(d); q = tree.ray_cast(Vector(o), Vector(d), far); hit.alb = float(T[q[2], 10:13] @ A([.2126, .7152, .0722])) if q[0] is not None else .3; return (None, None, None) if q[0] is None else (A(q[0]), A(q[1]), float(q[3]))
    def free(a, b): v = b - a; L = float(np.linalg.norm(v)); q = hit(a, v, L - .04); return q[0] is None
    def comes(p):                                                                            # where the room's own light comes from at a point (his lamps, what is drawn lit, the sky)
        if F is None: return np.zeros(3)
        nx, ny, nz = (int(v) for v in F['n3']); i = np.clip(((p - F['lo']) / float(F['c3'])).astype(int), 0, A([nx - 1, ny - 1, nz - 1])); k = (i[2] * ny + i[1]) * nx + i[0]; s = np.zeros(3)
        for q in F.files:
            if q.endswith('|air'): l = F[q][k].astype(float) @ A([.2126, .7152, .0722]); s += (l[:, None] * G['WAY']).sum(0) / max(1e-6, l.sum() ** .5)
        return s
    places[n] = {'hit': hit, 'free': free, 'comes': comes, 'LV': G['LV'], 'lo': G['lo'], 'hi': G['lo'] + G['E3'], 'T': T}; return places[n]
r3 = lambda v: [round(float(x), 3) for x in v]
def faces(S, Q, M):
    """a key and an edge for whoever each of his shots looks at"""
    K, E = [], []
    for s in S:
        cand = sorted([(ang(w - s['cam'], s['look']), float(np.linalg.norm(w - s['cam'])), i) for i, w in enumerate(s['who'])]); got = 0
        for a, d, i in cand:
            w = s['who'][i]
            if a > 27 or d < .35 or d > 8.5 or got >= 2 or not Q['free'](s['cam'], w + (s['cam'] - w) * min(.4, .16 / d)): continue
            if any(np.linalg.norm(w - s['who'][j]) < .18 for _, _, j in cand[:cand.index((a, d, i))]): continue
            got += 1; c = s['cam'] - w; c[1] = 0; c = unit(c) if np.linalg.norm(c) > .05 else -unit(A([s['look'][0], 0, s['look'][2]])); m = Q['comes'](w); sd = 1 if float(np.cross(c, m)[1]) >= 0 else -1; near = [k for k in K if np.linalg.norm(k['p'] - w) < .42]
            old = next((k for k in near if ang(k['c'], c) < 40), None)
            if old is not None: old['on'].append(s['on']); (old['rim'] or {'on': []})['on'].append(s['on']); continue
            base = w + A([0, .02, 0]); start = lambda v: base + v * .17; pick = None
            for side in (sd, -sd):
                for el in (34, 44, 24):
                    for az in (52, 66, 38, 80):
                        for ds in (2.1, 1.7, 1.35, 1.05):
                            h = turn(c, az * side); v = h * math.cos(math.radians(el)) + UP * math.sin(math.radians(el)); q = base + v * ds
                            if Q['free'](start(v), q + v * .06): pick = (q, side, ds); break
                        if pick: break
                    if pick: break
                if pick: break
            if not pick: continue
            q, side, ds = pick; K.append({'p': w, 'c': c, 'at': q, 'd': ds, 'film': s['film'], 't': s['t'], 'on': [s['on']], 'rim': None}); rp = None
            for el in (32, 46, 20):
                for az in (142, 156, 126):
                    for de in (1.9, 1.5, 1.2, .95):
                        h = turn(c, -az * side); v = h * math.cos(math.radians(el)) + UP * math.sin(math.radians(el)); z = base + v * de
                        if Q['free'](start(v), z + v * .06): rp = (z, de); break
                    if rp: break
                if rp: break
            if rp: E.append({'p': w, 'at': rp[0], 'd': rp[1], 'film': s['film'], 't': s['t'], 'on': [s['on']]}); K[-1]['rim'] = E[-1]
    return K, E
def things(S, Q, K):
    """a shot with nobody in it looks at a thing: a lamp of its own over whatever stands in the middle of it"""
    out = []
    for s in S:
        if any(ang(w - s['cam'], s['look']) < 20 and np.linalg.norm(w - s['cam']) < 6 for w in s['who']): continue
        p, nn, d = Q['hit'](s['cam'], s['look'], 7)
        if p is None or d < .25 or any(np.linalg.norm(p - q['p']) < 1.0 for q in out): continue
        al = Q['hit'].alb; nn = nn if nn @ (s['cam'] - p) > 0 else -nn; b = p + nn * .06; back = unit(A([s['cam'][0] - p[0], 0, s['cam'][2] - p[2]]) + 1e-6); m = Q['comes'](b); sd = 1 if float(np.cross(back, m)[1]) >= 0 else -1; pick = None
        for side in (sd, -sd):
            for up_ in (1.0, .7, 1.6):
                for ds in (1.8, 1.4, 1.0, .7):
                    v = unit(turn(back, 48 * side) * .8 + UP * up_); q = b + v * ds
                    if v @ nn > .15 and Q['free'](b, q + v * .06): pick = (q, ds); break
                if pick: break
            if pick: break
        if pick: out.append({'p': p, 'at': pick[0], 'd': pick[1], 'alb': al, 'film': s['film'], 't': s['t']})
    return out
def walls(S, Q, n, apart=2.4):
    """pools of light on what stands behind them: where his pictures see the most wall"""
    H = []
    for s in S:
        f = unit(s['look']); rt = unit(np.cross(f, UP)); u = np.cross(rt, f); tv = math.tan(math.radians(s['fov'] / 2))
        for x in (-.42, -.25, -.08, .08, .25, .42):
            for y in (.62, .38, .14, -.1):
                p, nn, d = Q['hit'](s['cam'], f + rt * x * tv + u * y * tv, 24)
                if p is None or d < 1.3: continue
                nn = nn if nn @ (s['cam'] - p) > 0 else -nn
                if abs(nn[1]) < .35: H.append((p, nn, 1 / (1 + abs(d - 4) * .25) / len(S), Q['hit'].alb))
    out = []
    while H and len(out) < n:
        sc = [sum(w for p, nn, w, _ in H if np.linalg.norm(p - q[0]) < 1.1 and nn @ q[1] > .7) for q in H]; i = int(np.argmax(sc)); p, nn, _, al = H[i]; H = [h for h in H if np.linalg.norm(h[0] - p) > apart]; b = p + nn * .5; up_, _, dt = Q['hit'](b, UP, 6); top = min(p[1] + 1.4, b[1] + (dt - .16 if dt is not None else 1.4)); at = A([b[0], max(top, p[1] + .35), b[2]])
        if Q['free'](b, at): out.append({'at': at, 'to': p + nn * .06 - UP * .9, 'p': p, 'alb': al})
    return out
def shaft(S, Q, el0):
    """the sun, or the moon, let in by the place's own windows: from where its patches fall where his pictures look, neither everywhere nor nowhere"""
    H, W = [], []
    for s in S:
        f = unit(s['look']); rt = unit(np.cross(f, UP)); u = np.cross(rt, f); tv = math.tan(math.radians(s['fov'] / 2))
        for x in np.linspace(-.5, .5, 7):
            for y in np.linspace(-.85, .75, 9):
                p, nn, d = Q['hit'](s['cam'], f + rt * x * tv + u * y * tv, 20)
                if p is not None and d > .6: nn = nn if nn @ (s['cam'] - p) > 0 else -nn; H.append((p + nn * .03, nn)); W.append(1.0 / len(S))
    if len(H) < 20 or sum(Q['free'](s['cam'], s['cam'] + UP * 7) for s in S) > len(S) * .4: return None      # (under the open sky: his own sun stands there)
    best = None; tot = sum(W)
    for el in (el0, el0 - 10, el0 + 12):
        for az in range(0, 360, 15):
            v = turn(A([1.0, 0, 0]), az) * math.cos(math.radians(el)) + UP * math.sin(math.radians(el)); g = sum(w for (p, nn), w in zip(H, W) if nn @ v > .12 and Q['free'](p, p + v * 45)) / tot
            if .025 < g < .5: k = g * (1 if g < .2 else .2 / g) * (1.15 if el == el0 else 1); best = (k, g, v, az, el) if best is None or k > best[0] else best
    return best
def hangs(S, Q, n, drop, apart=2.8):
    """lamps that are seen, hung from the ceiling over the floor his pictures look along"""
    H = []
    for s in S:
        f = unit(s['look']); rt = unit(np.cross(f, UP)); u = np.cross(rt, f); tv = math.tan(math.radians(s['fov'] / 2))
        for x in (-.3, -.1, .1, .3):
            for y in (-.12, -.25, -.4, -.6):
                p, nn, d = Q['hit'](s['cam'], f + rt * x * tv + u * y * tv, 22)
                if p is not None and d > 2.2 and abs(nn[1]) > .8 and p[1] < s['cam'][1] - .6: H.append((p, 1 / len(S)))
    out = []
    while H and len(out) < n:
        sc = [sum(w for p, w in H if np.linalg.norm(p - q[0]) < 1.2) for q in H]; i = int(np.argmax(sc)); p = H[i][0]; H = [h for h in H if np.linalg.norm(h[0] - p) > apart]; c, nn, d = Q['hit'](p + UP * .1, UP, 6)
        if c is not None and 2.1 < d < 4.6 and not any(np.linalg.norm((s['cam'] - A([p[0], s['cam'][1], p[2]]))) < .7 for s in S): out.append({'at': c - UP * drop, 'floor': p, 'up': drop})
    return out
def lamps_of(S, Q, M, k):
    L = []
    if M.get('key') or M.get('rim'):
        K, E = faces(S, Q, M)
        if M.get('key'):
            for a in K[:M.get('most', 9)]: L.append({'g': 'key', 'k': 'spot', 'at': r3(a['at']), 'to': r3(a['p'] - UP * .06), 'deg': 58, 'blend': .85, 'r': .1, 'c': M['key'][0], 'w': round(M['key'][1] * a['d'] ** 2, 3), 'see': 'none', 'air': 0, 'on': [o for i, o in enumerate(a['on']) if o not in a['on'][:i]], 'for': '%s %g' % (a['film'], a['t'])})
        if M.get('rim'):
            for a in E[:M.get('most', 9)]: L.append({'g': 'rim', 'k': 'spot', 'at': r3(a['at']), 'to': r3(a['p'] - UP * .1), 'deg': 62, 'blend': .85, 'r': .07, 'c': M['rim'][0], 'w': round(M['rim'][1] * a['d'] ** 2, 3), 'see': 'none', 'air': 0, 'on': [o for i, o in enumerate(a['on']) if o not in a['on'][:i]], 'for': '%s %g' % (a['film'], a['t'])})
    if M.get('thing', 2.2):
        for a in things(S, Q, L)[:M.get('most', 9)]: L.append({'g': 'thing', 'k': 'spot', 'at': r3(a['at']), 'to': r3(a['p']), 'deg': 42, 'blend': .95, 'r': .08, 'c': (M.get('key') or M.get('rim') or ['#ffd0a0'])[0], 'w': round(M.get('thing', 2.2) * float(np.clip(.32 / max(.08, a['alb']), .62, 1.7)) * a['d'] ** 2, 3), 'see': 'none', 'air': 0, 'far': 1, 'for': '%s %g' % (a['film'], a['t'])})
    for g in ('wash', 'wash2'):
        if M.get(g) and M[g][2] > 0:
            W = walls(S, Q, M['wash'][2] + (M.get('wash2') or [0, 0, 0])[2]) if g == 'wash' else W
            for a in (W[:M['wash'][2]] if g == 'wash' else W[M['wash'][2]:]): L.append({'g': g, 'k': 'spot', 'at': r3(a['at']), 'to': r3(a['to']), 'deg': 92, 'blend': .9, 'r': .05, 'c': M[g][0], 'w': round(M[g][1] * .42 * float(np.clip(.32 / max(.08, a['alb']), .42, 1.7)), 3), 'see': 'none', 'air': 0, 'far': 1})
    if M.get('shaft'):
        z = shaft(S, Q, M['shaft'][2] if len(M['shaft']) > 2 else 30)
        if z: c_ = np.mean([s['cam'] for s in S], 0); L.append({'g': 'shaft', 'k': 'sun', 'at': r3(c_ + z[2] * 40), 'to': r3(c_), 'soft': 1.2, 'c': M['shaft'][0], 'w': M['shaft'][1], 'see': 'none', 'far': 1}); print('   ', CH, k, 'light by the window from', z[3], 'degrees round,', z[4], 'up: on %.0f in a hundred of what his pictures see' % (z[1] * 100))
    if M.get('hang'):
        for a in hangs(S, Q, M['hang'][2], M['hang'][3] if len(M['hang']) > 3 else .55): L.append({'g': 'hang', 'k': 'spot', 'at': r3(a['at']), 'to': r3(a['floor']), 'deg': 148, 'blend': .7, 'r': .05, 'c': M['hang'][0], 'w': round(M['hang'][1] * max(1.2, float(a['at'][1] - a['floor'][1])) ** 2 * .6, 3), 'see': 'shade', 'up': round(a['up'], 3)})
    return L
ALL = {'.'.join(k): v for k, v in SHOTS.items()}
for k, d in DES.items():      # (`0+home`: a design for one film of a place alone, or a part of it)
    if '+' in k: ALL[k] = [s for q, v in SHOTS.items() if q[0] == k.split('+')[0] for s in v if s['film'] in d['films'] and (not d.get('t') or d['t'][0] <= s['t'] < d['t'][1])]
for k, S in sorted(ALL.items()):
    spec = DES.get(k)
    if spec is None or (WANT and k not in WANT): continue
    if was.get(k, {}).get('keep'): print(CH, k, 'kept as it was set by hand'); continue
    M = deep(mood(spec['mood']), {a: b for a, b in spec.items() if a not in ('mood', 'lamps')})
    if os.environ.get('REMOOD') and k in was:      # (the lamps stay where they hang: only the mood's own numbers are told again, and each group's colour: nothing for Blender to work out)
        PM = {n9: deep(mood(q['mood']), {a: b for a, b in q.items() if a not in ('mood', 'lamps')}) for n9, q in (spec.get('parts') or {}).items()}; o = was[k]; L = o['lamps']; mo = lambda g: (PM.get(g.split('@')[1], {}) if '@' in g else M).get(g.split('@')[0]); [q.__setitem__('c', mo(q['g'])[0]) for q in L if isinstance(mo(q['g']), list)]; was[k] = {'mood': spec['mood'], **{a: M[a] for a in ('base', 'mid', 'pale', 'fill', 'knee', 'haze', 'fog', 'folk', 'wet', 'floor', 'grade', 'pho', 'sky', 'spill', 'x', 'films', 't', 's', 'free') if a in M}, **({'parts': {n9: {a: m[a] for a in ('box',) + ('base', 'mid', 'pale', 'fill', 'knee', 'haze', 'fog', 'folk', 'wet', 'floor', 'grade', 'pho', 'sky', 'spill', 'x', 'films', 't', 's', 'free') if a in m} for n9, m in PM.items()}} if PM else {}), 'lamps': L}; continue
    Q = place(re.split('[.+]', k)[0]); PS = {n9: deep(mood(q['mood']), {a: b for a, b in q.items() if a not in ('mood', 'lamps')}) for n9, q in (spec.get('parts') or {}).items()}; inb = lambda c, bx: bx[0] <= c[0] <= bx[2] and bx[1] <= c[2] <= bx[3]
    L = lamps_of([s for s in S if not any(inb(s['cam'], m['box']) for m in PS.values())] if PS else S, Q, {a: b for a, b in M.items() if a != 'parts'}, k)
    for q in spec.get('lamps', []): L.append({'g': 'own%d' % len(L), **q})
    for n9, m in PS.items():      # (a scene of its own in the same place: its own shots, its own mood, its own lamps: `key@temple`)
        L += [{**q, 'g': q['g'] + '@' + n9} for q in lamps_of([s for s in S if inb(s['cam'], m['box'])], Q, m, k + ' ' + n9) + [{'g': 'own%d' % i, **q} for i, q in enumerate(spec['parts'][n9].get('lamps', []))]]
    was[k] = {'mood': spec['mood'], **{a: M[a] for a in ('base', 'mid', 'pale', 'fill', 'knee', 'haze', 'fog', 'folk', 'wet', 'floor', 'grade', 'pho', 'sky', 'spill', 'x', 'films', 't', 's', 'free') if a in M}, **({'parts': {n9: {a: m[a] for a in ('box',) + ('base', 'mid', 'pale', 'fill', 'knee', 'haze', 'fog', 'folk', 'wet', 'floor', 'grade', 'pho', 'sky', 'spill', 'x', 'films', 't', 's', 'free') if a in m} for n9, m in PS.items()}} if PS else {}), 'lamps': L}; print(CH, k, spec['mood'], len(S), 'shots;', {g: sum(1 for q in L if q['g'].rstrip('0123456789') == g) for g in sorted({q['g'].rstrip('0123456789') for q in L})}, 'box', Q['lo'].round(1).tolist(), Q['hi'].round(1).tolist(), flush=True)
json.dump(was, open(OUT, 'w'), indent=1, ensure_ascii=False)
