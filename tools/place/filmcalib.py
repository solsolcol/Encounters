"""filmcalib.py <told.json of filmpairs.py> <folder of folders of take.mjs> [write] [how much of what is off, 1]: EVERY ROOM AS BRIGHT, AND OF THE COLOUR, HE HAD IT, by measure (R348, 30 Dec 2026: "Dont be half assed"): filmpack.py sets a place by what its light should come to; here the pictures themselves are read, before and now, and each place, each of its hours, is moved to where his picture of it stood (a bright one a little less, so that nothing of it is burnt),
three quarters of the way to its colour (a green gloom stays green; what is warm near a lamp and cool by a window stays so), and one whose dark corners sank to black is given more of what is thrown back. Written into tools/place/lamps.json ("film": {"<place>[.<hour>]": {"bright", "fill", "tint"}}); then filmpack.py again, pictures again, and here again, until nothing is far off (it says how far)."""
import sys, json, os, numpy as np; R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); T = json.load(open(sys.argv[1])); D = sys.argv[2]; STEP = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0; F = R + '/tools/place/lamps.json'; J = json.load(open(F)); far = 0; W = np.array([.2126, .7152, .0722])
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
            v = np.average([x[2:20] for x in X], 0, weights=[x[1] for x in X]); b, n = v[0], v[9]; want = b if b < .3 else .3 + (b - .3) * .92; k = f'{p}.{h}' if h else p; Q = J.setdefault(c, {}).setdefault('film', {}); own = Q.get(p, {}) if h else {}; q = Q.setdefault(k, {}); m = float(np.clip((want / max(n, .01)) ** (1.05 * STEP), .4, 2.5)); burnt, black = v[11] - v[2], v[12] - v[3]
            if burnt > .02: m = min(m, .88)
            w0, f0, t0 = q.get('bright', own.get('bright', 1)), q.get('fill', own.get('fill', .17)), np.array(q.get('tint', own.get('tint', [1, 1, 1])), float); q['bright'] = round(float(np.clip(w0 * m, .25, 5)), 3)
            if black > .05: q['fill'] = round(min(.6, f0 * (1.5 if black > .12 else 1.25)), 3)
            cb, cn = v[6:9] / max(1e-5, v[6:9] @ W), v[15:18] / max(1e-5, v[15:18] @ W); t = t0 * (np.maximum(cb, .02) / np.maximum(cn, .02)) ** (.75 * STEP); t = np.clip(t / (t @ W), .45, 2.2); q['tint'] = [round(float(z), 3) for z in t / (t @ W)]
            off = abs(np.log(max(n, .01) / want)); hue = float(np.abs(np.log(np.maximum(cn, .02) / np.maximum(cb, .02))).max()); far += off > .15 or hue > .3; print(c, k, '%d pictures' % len(X), 'his %.2f, wanted %.2f, now %.2f' % (b, want, n), 'burnt %+.0f%% black %+.0f%%' % (burnt * 100, black * 100), 'colour his', cb.round(2).tolist(), 'now', cn.round(2).tolist(), 'bright %.2f -> %.2f' % (w0, q['bright']), 'fill %.2f -> %.2f' % (f0, q.get('fill', f0)), 'tint', q['tint'], '' if off < .15 and hue < .3 else '<<')
if 'write' in sys.argv: json.dump(J, open(F, 'w'), indent=1, ensure_ascii=False)
print(far, 'still far off')
