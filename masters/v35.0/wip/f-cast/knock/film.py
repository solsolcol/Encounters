# film.py <c_yfilm.js> : her first sight at his door
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:110]); s=s.replace(a,b)
one("    function herEyes(t, lines, base = 0, baseReach = 0.8) {","    function herEyes(t, lines, base = 0, baseReach = 0.8, low = 0.03) {")
one("      if (base >= k && base > 1e-3) lookNow(P, 'lens', base, reach, 0.03);","      if (base >= k && base > 1e-3) lookNow(P, 'lens', base, reach, low);")
one("(t) => { if (t < cA) walkBob(t, walks); if (t < cA || t >= bk) herEyes(t, [['ch55k0', T.ch55k0], ['ch55k1', T.ch55k1], ['ch55k2', T.ch55k2]]); }",
"""(t) => { if (t < cA) walkBob(t, walks);
        /* (25 Dec 2026, two judges who knew nothing of it, of the first one sees of her that night: "one eye turned in towards her nose, chin up, close to smiling: nobody who has just heard banging stands at a door like that") She has been listening at that door: as it opens her face is there already, on his, her chin a
           little down (the look is measured from the root of the head, a hand's width under her eyes: aimed at his own eyes from a step away it threw her chin up nine degrees), and it stays there until the picture is the corridor's */
        if (t < cA) herEyes(t, [], 1, 0.8, KNOCKLOW); else if (t >= bk) herEyes(t, [['ch55k0', T.ch55k0], ['ch55k1', T.ch55k1], ['ch55k2', T.ch55k2]]); }""")
one("    const KNK = { z:","    const KNOCKLOW = 0.19;\n    const KNK = { z:")
open(p,'w',encoding='utf-8').write(s)
