"""filmcalib.py <told.json of filmpairs.py> <folder of folders of take.mjs> [write] [how much of what is off, 1]: EVERY ROOM AS BRIGHT, AND OF THE COLOUR, HE HAD IT, by measure (R348, 30 Dec 2026: "Dont be half assed"): filmpack.py sets a place by what its light should come to; here the pictures themselves are read, before and now, and each place, each of its hours, is moved to where his picture of it stood (a bright one a little less, so that nothing of it is burnt; `up`: mine, after looking: a morning that read as an evening),
three quarters of the way to its colour (a green gloom stays green; what is warm near a lamp and cool by a window stays so), and one whose dark corners sank to black is given more of what is thrown back. Written into tools/place/lamps.json ("film": {"<place>[.<hour>]": {"bright", "fill", "tint", "sat"}}); then filmpack.py again, pictures again, and here again, until nothing is far off (it says how far)."""
import sys, json, os, numpy as np; R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); T = json.load(open(sys.argv[1])); D = sys.argv[2]; STEP = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0; F = R + '/tools/place/lamps.json'; J = json.load(open(F)); far = 0; GF = R + '/src/place/filmgain.json'; FG = json.load(open(GF)); NM = {'opening': 'intro', 'A': 'endA', 'B': 'endB', 'C': 'endC', 'D': 'endD'}; W = np.array([.2126, .7152, .0722])
if 'own' in sys.argv:      # ONLY EACH FILM'S OWN STRENGTH (30 Dec 2026): nothing packed again: how much brighter or darker a film of a place, or the playing between them, must stand to be as bright as he had it, into src/place/filmgain.json, which the game reads as it goes. Colour is left to the place itself: a film whose few pictures were full of a red altar was given a green tint for it, and its walls stood teal (R343: one look). SKIP="<picture> ..": taken in the blink of a flash
    skip = set(os.environ.get('SKIP', '').split())
    for c, P in sorted(T.items()):
        for p, L in sorted(P.items()):
            fs = {}
            for x in L:
                if x[1] > .12 and x[0] not in skip: f_ = x[0].split('-')[1]; fs.setdefault(NM.get(f_, f_) + ('.%d' % int(x[20]) if int(x[20]) else ''), []).append(x)
            for f_, Y in sorted(fs.items()):
                y = np.average([z[2:20] for z in Y], 0, weights=[z[1] for z in Y]); wf = (y[0] if y[0] < .3 else .3 + (y[0] - .3) * .92) * J.get(c, {}).get('film', {}).get(p, {}).get('up', 1); res = float(np.log(max(wf, .012) / max(y[9], .012))); o = (FG.get(c, {}).get(p, {}).get(f_) or FG.get(c, {}).get(p, {}).get(f_.split('.')[0]) or [1])[0]; far += abs(res) > .15
                g = 1.0 if abs(o - 1) < .06 and abs(res) < .08 else float(np.clip(o * np.clip(np.exp((1.6 if min(wf, y[9]) > .1 else .85) * STEP * (res if abs(res) > .05 else 0)), .3, 3), .1, 5)); FG.setdefault(c, {}).setdefault(p, {})[f_] = [round(g, 3), 1, 1, 1]
                if abs(res) > .15: print(c, p, f_, '%d pictures, his %.2f, now %.2f, its strength %.2f -> %.2f' % (len(Y), y[0], y[9], o, g))
    for c in list(FG):
        for p in list(FG[c]):
            FG[c][p] = {f_: v for f_, v in FG[c][p].items() if v[0] != 1 or (f_.split('.')[0] in FG[c][p] and FG[c][p][f_.split('.')[0]][0] != 1)}
            if not FG[c][p]: FG[c].pop(p)
        if not FG[c]: FG.pop(c)
    if 'write' in sys.argv: json.dump(FG, open(GF, 'w'), separators=(',', ':'))
    print(far, 'films further than a sixth off'); sys.exit(0)
for c, P in sorted(T.items()):
    try: fine = json.load(open(f'{D}/{c}/fine.json'))
    except Exception: continue
    for p, L in sorted(P.items()):
        if p not in fine or not fine[p] or not (fine[p].get('film') or {}).get('hours'): continue
        by = {}
        for x in L: by.setdefault(int(x[20]), []).append(x)
        for h, X in sorted(by.items()):
            X = [x for x in X if x[1] > .12]
            if not X: continue
            v = np.average([x[2:20] for x in X], 0, weights=[x[1] for x in X]); b, n = v[0], v[9]; want = b if b < .3 else .3 + (b - .3) * .92; k = f'{p}.{h}' if h else p; Q = J.setdefault(c, {}).setdefault('film', {}); own = Q.get(p, {}) if h else {}; q = Q.setdefault(k, {}); want *= q.get('up', own.get('up', 1)); m = float(np.clip((want / max(n, .01)) ** (1.05 * STEP), .4, 2.5)); burnt, black = v[11] - v[2], v[12] - v[3]
            if burnt > .02: m = min(m, .88)
            w0, f0, t0 = q.get('bright', own.get('bright', 1)), q.get('fill', own.get('fill', .17)), np.array(q.get('tint', own.get('tint', [1, 1, 1])), float); q['bright'] = round(float(np.clip(w0 * m, .25, 5)), 3)
            if black > .05: q['fill'] = round(min(.6, f0 * (1.5 if black > .12 else 1.25)), 3)
            cb, cn = v[6:9] / max(1e-5, v[6:9] @ W), v[15:18] / max(1e-5, v[15:18] @ W); t = t0 * (np.maximum(cb, .02) / np.maximum(cn, .02)) ** (.75 * STEP); t = np.clip(t / (t @ W), .45, 2.2); q['tint'] = [round(float(z), 3) for z in t / (t @ W)]
            # (one film, or the playing between them, may stand apart from the others of its hour, in brightness or in colour: what is left after the hour's own step goes into its own gain and tint)
            fs = {}; th = np.array(q['tint'], float) / np.maximum(t0, 1e-3)
            for x in X: fs.setdefault(NM.get(x[0].split('-')[1], x[0].split('-')[1]), []).append(x)
            for f_, Y in fs.items():
                if len(fs) < 2: continue
                y = np.average([z[2:20] for z in Y], 0, weights=[z[1] for z in Y]); wf = (y[0] if y[0] < .3 else .3 + (y[0] - .3) * .92) * q.get('up', own.get('up', 1)); res = float(np.log(max(wf, .012) / max(y[9], .012)) - np.log(want / max(n, .01))); o9 = FG.get(c, {}).get(p, {}).get(f_, [1, 1, 1, 1]); o9 = [o9, 1, 1, 1] if not isinstance(o9, list) else o9
                yb, yn = y[6:9] / max(1e-5, y[6:9] @ W), y[15:18] * th / max(1e-5, (y[15:18] * th) @ W); tf = np.array(o9[1:]) * (np.maximum(yb, .05) / np.maximum(yn, .05)) ** (.6 * STEP); tf = np.clip(tf / (tf @ W), .7, 1.45)
                if abs(res) < .14: res = 0
                if np.abs(np.log(tf)).max() < .07: tf = np.ones(3)
                if res or np.abs(tf - 1).max() > 0 or o9 != [1, 1, 1, 1]: g1 = [round(float(np.clip(o9[0] * np.exp(1.1 * STEP * res), .55, 1.6)), 3)] + [round(float(v), 3) for v in tf]; FG.setdefault(c, {}).setdefault(p, {})[f_] = g1; print('  ', c, p, f_, 'his %.2f, now %.2f: its own' % (y[0], y[9]), g1)
            s0 = q.get('sat', own.get('sat', 1)); q['sat'] = round(float(np.clip(s0 * ((v[1] * 1.08 + .004) / max(v[10], .004)) ** (.9 * STEP), .3, 1.35)), 3); off = abs(np.log(max(n, .01) / want)); hue = float(np.abs(np.log(np.maximum(cn, .02) / np.maximum(cb, .02))).max()); far += off > .15 or hue > .3; print(c, k, '%d pictures' % len(X), 'his %.2f, wanted %.2f, now %.2f' % (b, want, n), 'burnt %+.0f%% black %+.0f%%' % (burnt * 100, black * 100), 'colour his', cb.round(2).tolist(), 'now', cn.round(2).tolist(), 'bright %.2f -> %.2f' % (w0, q['bright']), 'fill %.2f -> %.2f' % (f0, q.get('fill', f0)), 'tint', q['tint'], 'how much colour %.2f, now %.2f: sat %.2f -> %.2f' % (v[1], v[10], s0, q['sat']), '' if off < .15 and hue < .3 else '<<')
if 'write' in sys.argv: json.dump(J, open(F, 'w'), indent=1, ensure_ascii=False); json.dump(FG, open(GF, 'w'), separators=(',', ':'))
print(far, 'still far off')
