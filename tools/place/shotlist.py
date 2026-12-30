# shotlist.py <chapter> [<film> ..]: EVERY SHOT OF A FILM AS CHAD MADE IT, from the kept record of his cameras (docs/lens/his): when it begins and ends, where the lens stands and looks at each end, how wide. For lighting a scene (tools/place/gaffer): a design changes on a cut, a lamp hangs outside the frame or in it on purpose
import sys, json, gzip, os, numpy as np; R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
def shots(ch, want=()):
    J = json.loads(gzip.decompress(open(f'{R}/docs/lens/his/{ch}.json.gz', 'rb').read())); J = J.get('films', J); out = {}
    for f, v in J.items():
        if want and f not in want: continue
        a = np.cumsum(np.array(v['r'], float), 0); T9 = v['n'] / len(a); e, l, fov = a[:, 0:3] / 1000, a[:, 3:6] / 1000, a[:, -1] / 10; d = l - e if np.abs(l).max() > 1.5 else l; w = d / np.maximum(np.linalg.norm(d, axis=1), 1e-6)[:, None]; jump = (np.linalg.norm(np.diff(e, axis=0), axis=1) > .28) | ((w[1:] * w[:-1]).sum(1) < .985); c = [0] + [i + 1 for i in np.nonzero(jump)[0]] + [len(a)]; S = []
        for i, k in zip(c, c[1:]):
            if k - i < 8 and S: S[-1]['to'] = k * T9 / 30; continue
            S.append({'from': i * T9 / 30, 'to': k * T9 / 30, 'eye': e[i].round(2).tolist(), 'eye2': e[k - 1].round(2).tolist(), 'way': w[min(i + 2, k - 1)].round(2).tolist(), 'way2': w[k - 1].round(2).tolist(), 'fov': round(float(fov[min(i + 2, k - 1)]))})
        out[f] = S
    return out
if __name__ == '__main__':
    for f, S in shots(sys.argv[1], sys.argv[2:]).items():
        print(f, '%.1f s, %d shots' % (S[-1]['to'], len(S)))
        for s in S: print('  %5.1f to %5.1f  lens %s -> %s  looks %s -> %s  %d degrees' % (s['from'], s['to'], s['eye'], s['eye2'], s['way'], s['way2'], s['fov']))
