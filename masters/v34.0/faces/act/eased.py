# masters/v34.0/faces/act/eased.py <acts .json|.json.gz> <out .json> [most a second: 1.45] · A PERFORMER'S BROWS NO FASTER THAN A FACE HERE MAY MOVE THEM (29 Dec 2026). The recorded people throw their brows now and then at two and more of their whole way a second; on these faces that reads as a twitch ("overly twitchy",
#   Chad, R185), and the motion check calls it thrown (1.7). Only where a brow goes faster than that is it drawn out, a tenth of a second at a time, until it does not: the same rise and fall at the same word, begun a little sooner and ended a little later. Everything else of every line is as it was
import gzip, json, re, sys, os, numpy as np
A, OUT = sys.argv[1:3]; TOP = float(sys.argv[3]) if len(sys.argv) > 3 else 1.45; H = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(H, '..', '..', '..', '..')
P = re.search(r"PLAYED = \((.*?)\)\.split", open(os.path.join(R, 'src/faces/mix.mjs'), encoding='utf-8').read(), re.S)[1]; N = [n for n in re.findall(r'\w+', P)]; BR = [i for i, n in enumerate(N) if n.startswith('brow')]
d = json.load(gzip.open(A) if A.endswith('.gz') else open(A)); K = np.exp(-0.5 * (np.arange(-4, 5) / 1.5) ** 2); K /= K.sum(); told = []
for k in d:
    for part in ('a', 'h'):
        for q in ([d[k][part]] if part == 'a' and 'a' in d[k] else list((d[k].get('h') or {}).values()) if part == 'h' else []):
            if not isinstance(q, dict) or 'v' not in q: continue
            v = np.array(q['v'], float); r = q['rate']; was = np.abs(np.diff(v[:, BR], axis=0)).max() * r if len(v) > 1 else 0
            for i in BR:
                for _ in range(60):
                    f = np.abs(np.diff(v[:, i])) * r; hot = np.where(f > TOP)[0]
                    if not len(hot): break
                    w = np.zeros(len(v)); w[hot] = 1; w[np.minimum(hot + 1, len(v) - 1)] = 1; w = np.clip(np.convolve(np.pad(w, 4, 'edge'), np.ones(5), 'same')[4:-4], 0, 1); s = np.convolve(np.pad(v[:, i], 4, 'edge'), K, 'valid'); v[:, i] = v[:, i] * (1 - w) + s * w
            if was > TOP: told.append('%s %.1f' % (k, was)); q['v'] = np.round(v, 4).tolist()
json.dump(d, open(OUT, 'w')); print('%d of %d lines had a brow faster than %.2f a second, drawn out: %s' % (len(told), len(d), TOP, ', '.join(told[:24])))
