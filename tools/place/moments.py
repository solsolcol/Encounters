"""moments.py <folder of folders of take.mjs> <out folder> [how many a place]: THE MOMENTS THAT SHOW EVERY PLACE OF EVERY CHAPTER, chosen from where the lens really is (places.json, `when`): a few a place, spread over all the films that look at it, written as see.mjs takes them, the opening first (it cannot be had again once play has begun), a line a chapter: <out>/<chapter>.txt"""
import sys, os, json, glob
D, O = sys.argv[1:3]; K = int(sys.argv[3]) if len(sys.argv) > 3 else 5; os.makedirs(O, exist_ok=True); N = {'intro': 'opening', 'endA': 'A', 'endB': 'B', 'endC': 'C', 'endD': 'D'}; tot = 0
for f in sorted(glob.glob(f'{D}/*/places.json')):
    c = f.split('/')[-2]; W = {}
    for p in json.load(open(f)):
        w = p.get('when') or []; k = min(len(w), max(2, min(K + 3, round(K * (len(w) / 60) ** .35)) if w else 0)); by = {}
        for i, (a, t) in enumerate(w): by.setdefault(a, []).append(t)
        # (one a film first, its middle; then more of the long ones)
        order = sorted(by, key=lambda a: -len(by[a])); pick = []
        for r in range(4):
            for a in order:
                if len(pick) >= k: break
                t = by[a]; q = [.5, .2, .8, .35][r]; x = t[min(len(t) - 1, int(q * len(t)))]
                if (a, x) not in pick and (r == 0 or len(t) > 6 * r): pick.append((a, x))
        for a, x in pick: W.setdefault(N.get(a, a), set()).add(x)
    s = ' '.join(a + '=' + ','.join('%g' % x for x in sorted(v)) for a, v in sorted(W.items(), key=lambda q: {'opening': 0, 'play': 1}.get(q[0], 2))); n = sum(len(v) for v in W.values()); tot += n; open(f'{O}/{c}.txt', 'w').write(s); print(c, n, s)
print(tot, 'moments')
