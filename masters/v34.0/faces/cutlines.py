#!/usr/bin/env python3
# cutlines.py <cuts.json> <work folder> · A LINE MADE SHORTER BY CUTTING ITS OWN TAKE (25 Dec 2026, episode 5 chapter 5's ch55b7: "I was pulling your arm and calling your name" was said of a man nobody had touched): the voice is cut by its chain
# (masters/v33.0/voices/chain.py, by the same page, cuts.json), and here everything the project keeps of that line is cut with it, at the same moment and by the same whole number of thirtieths of a second: the moments of its words and sounds (rows.json), the lips as they
# were held (rows-held.json), the performer who says it and whoever listens (acts.json). data/ keeps them whole; chapter.sh runs this after it has laid them out.
#   the lips        joined where one mouth is like the other, a tenth of a second before the sound's own join (`lips`): between the z of "was" and the n of "and", never on the shut lips of the word that is gone
#   the performance one filmed stretch eased into the other over two thirds of a second, so that a brow or a head goes from where it was to where it will be and never springs; a blink inside what is gone goes with it; a look away keeps its own length
import json, os, sys, numpy as np
C = {k: v for k, v in json.load(open(sys.argv[1], encoding='utf-8')).items() if k != 'about'}; W = sys.argv[2]; EASE = 10                 # (frames of a thirtieth either side of the join)
def joined(x, at, n, h):                                     # x: a list of rows, a thirtieth of a second each; `n` of them out from `at`, the two sides laid over one another for `h` frames before and after
    x = np.asarray(x, float); j = np.arange(len(x) - n); u = np.clip((j - at + h) / (2 * h) if h else (j >= at), 0, 1); u = u * u * (3 - 2 * u); u = u.reshape(-1, *([1] * (x.ndim - 1))); return x[:len(x) - n] * (1 - u) + x[n:] * u
def file(n): return os.path.join(W, n + '.json')
J = {n: json.load(open(file(n))) if os.path.exists(file(n)) else {} for n in ('rows', 'rows-held', 'acts')}
for k, c in C.items():
    at, n, (w0, w1) = c['at'], c['frames'], c['words']; L = n / 30; r = J['rows'].get(k)
    if r:
        s = r['say']; gone = [q[0] for q in s['words'][w0:w1]]; assert gone == c['gone'], (k, 'the words that go are not', c['gone'], 'but', gone)
        s['p'] = [q if q['w'] < w0 else {**q, **{a: round(q[a] - L, 3) for a in ('t', 'a', 'b')}, 'w': q['w'] - (w1 - w0)} for q in s['p'] if not w0 <= q['w'] < w1]; s['words'] = s['words'][:w0] + [[q, round(a - L, 3), round(b - L, 3)] for q, a, b in s['words'][w1:]]
        t = [q['t'] for q in s['p']]; assert t == sorted(t), (k, 'its sounds are no longer one after another')
    for r in (r, J['rows-held'].get(k)):
        if r: r['w'] = np.round(joined(r['w'], round(c['lips'] * 30), n, 1), 4).tolist(); r['gap'] = np.round(joined(r['gap'], round(c['lips'] * 30), n, 1), 3).tolist()
    P = J['acts'].get(k) or {}
    for q in [P.get('a')] + list((P.get('h') or {}).values()):
        if not q: continue
        i = round((at + q['pre']) * q['rate'])
        for a, d in (('v', 4), ('head', 2), ('body', 3)):
            if q.get(a): q[a] = np.round(joined(q[a], i, n, EASE), d).tolist()
        q['blink'] = [b if b < at else round(b - L, 3) for b in q['blink'] if not at - 0.05 <= b < at + L]; q['look'] = [g if g[0] < at else [round(max(at, g[0] - L), 2)] + g[1:] for g in q.get('look') or []]
    print('%s: %.3f s out of it at %.3f (%s)' % (k, L, at, ' '.join(c['gone'])))
for n in J:
    if J[n]: json.dump(J[n], open(file(n), 'w'))
