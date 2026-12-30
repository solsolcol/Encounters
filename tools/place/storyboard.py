# storyboard.py <chapter>: the words see.mjs is to be given for every shot of every film of a chapter: its middle, and for a long one its beginning and end too (shotlist.py)
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from shotlist import shots
N = {'intro': 'opening', 'endA': 'A', 'endB': 'B', 'endC': 'C', 'endD': 'D'}; W = []
for f, S in shots(sys.argv[1]).items():
    T = []
    for s in S:
        L = s['to'] - s['from']
        if L < .9: continue
        T += [s['from'] + L * k for k in ((.5,) if L < 11 else (.22, .8) if L < 40 else (.12, .4, .68, .93))]
    T = sorted({round(t, 1) for t in T if t > 1.2 and t < S[-1]['to'] - .8}); W.append(N.get(f, f) + '=' + ','.join(map(str, T)))
print(' '.join([w for w in W if not w.endswith('=')] + ['play=1']))
