# shotlist.py <chapter> [<film> ..]: EVERY SHOT OF A FILM AS CHAD MADE IT, from the kept record of his cameras (docs/lens/his): when it begins and ends, where the lens stands and looks at each end, how wide. For lighting a scene (tools/place/gaffer): a design changes on a cut, a lamp hangs outside the frame or in it on purpose
import sys, json, gzip, os, numpy as np; R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
# WHAT CHAD ASKED TO HAVE CHANGED (R319 to R328, R356, R363): the ferry, the terminal, the parade square, the Golden Mile, the car park, the block's front: another place now, so his old picture is no measure of it: { chapter: [(film, from, to)] }
ASKED = {'e2c1': [('opening', 0, 50)], 'e3c3': [('opening', 0, 60), ('trance', 0, 99), ('C', 0, 99)], 'e3c4': [('opening', 0, 60), ('runout', 0, 99)], 'e3c5': [('opening', 0, 30), ('card', 0, 99)], 'ch1': [('opening', 0, 44)], 'ch3': [('opening', 0, 99)]}
NM = {'opening': 'intro', 'A': 'endA', 'B': 'endB', 'C': 'endC', 'D': 'endD', 'E': 'endE', 'ending_A': 'endA', 'ending_B': 'endB', 'ending_C': 'endC', 'ending_D': 'endD', 'ending_E': 'endE'}
def asked(ch, film, t): return any(NM.get(f, f) == NM.get(film, film) and a <= t <= b for f, a, b in ASKED.get(ch, []))
def shots(ch, want=(), exact=True):
    X = json.load(open(f'{R}/docs/lens/his/cuts.json')).get(ch, {}) if exact and os.path.exists(f'{R}/docs/lens/his/cuts.json') else {}
    J = json.loads(gzip.decompress(open(f'{R}/docs/lens/his/{ch}.json.gz', 'rb').read())); J = J.get('films', J); out = {}; ag = f'{R}/docs/lens/his/asked/{ch}.json.gz'; W = json.load(open(f'{R}/docs/lens/his/asked.json')) if os.path.exists(f'{R}/docs/lens/his/asked.json') else {}; N = json.loads(gzip.decompress(open(ag, 'rb').read())) if os.path.exists(ag) else {}; J = {**J, **{f: v for f, v in N.items() if f'{ch}/{f}' in W}}      # (a film he asked to have shot again, R398: its new cameras, and its cuts as they are written there: a lens that flies ten metres a second cuts nowhere)
    for f, v in J.items():
        if want and f not in want: continue
        a = np.cumsum(np.array(v['r'], float), 0); T9 = v['n'] / len(a); e, l, fov = a[:, 0:3] / 1000, a[:, 3:6] / 1000, a[:, -1] / 10; d = l - e if np.abs(l).max() > 1.5 else l; w = d / np.maximum(np.linalg.norm(d, axis=1), 1e-6)[:, None]; jump = (np.linalg.norm(np.diff(e, axis=0), axis=1) > .28) | ((w[1:] * w[:-1]).sum(1) < .985); c = [0] + [i + 1 for i in np.nonzero(jump)[0]] + [len(a)]; S = []; mine = f in N and W.get(f'{ch}/{f}', {}).get('cuts'); c = [0] + [int(np.ceil(t * 30 / T9)) for t in mine] + [len(a)] if mine else c
        for i, k in zip(c, c[1:]):
            if k - i < 8 and S: S[-1]['to'] = k * T9 / 30; continue
            S.append({'i': i, 'from': i * T9 / 30, 'to': k * T9 / 30, 'eye': e[i].round(2).tolist(), 'eye2': e[k - 1].round(2).tolist(), 'way': w[min(i + 2, k - 1)].round(2).tolist(), 'way2': w[k - 1].round(2).tolist(), 'fov': round(float(fov[min(i + 2, k - 1)]))})
        # (each cut to the thousandth where cuts.py has stepped it: the kept cameras are ten a second; and one that is none, a quick turn of the lens, parts nothing)
        if mine:
            for q, t9, z9 in zip(S, [0] + mine, mine + [v['n'] / 30]): q['from'], q['to'] = t9, z9
        elif len(X.get(f, [])) == len(S) - 1:
            Z = [S[0]]
            for q, (c9, x9) in zip(S[1:], X[f]):
                if x9 is None: Z[-1].update({k: q[k] for k in ('to', 'eye2', 'way2')}); continue
                Z[-1]['to'] = q['from'] = x9; Z.append(q)
            S = Z
        out[f] = S
    return out
if __name__ == '__main__':
    for f, S in shots(sys.argv[1], sys.argv[2:]).items():
        print(f, '%.1f s, %d shots' % (S[-1]['to'], len(S)))
        for s in S: print('  %5.1f to %5.1f  lens %s -> %s  looks %s -> %s  %d degrees' % (s['from'], s['to'], s['eye'], s['eye2'], s['way'], s['way2'], s['fov']))
