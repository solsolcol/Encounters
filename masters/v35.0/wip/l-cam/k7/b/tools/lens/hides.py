# python3 hides.py <walk.mjs's json> ...: WHAT AN ADDED PICTURE LIES OVER (filmLife's `cut`; Chad's R241: "You should not remove or delete anything from the older chapters"): for each, what the film's own lens did under it. A long shot that goes on turning from one person to the next is only covered for those seconds;
# a cut of the film's own, or a turn away to another place, is a picture taken from him: the added one ends before it
import sys, json, math
for f in sys.argv[1:]:
    D = json.load(open(f)); T = D['ms'] / 1000
    for k, F in D['films'].items():
        R = F.get('rows') or []; run = None
        for r in R:
            if r[5] and r[5][9]: r[5][9].pop('eye', None)      # (where they stand in it now: not another picture)
        def look(r): return [-v for v in r[2][8:11]], r[2][12:15]
        def tell(run):
            a, b = R[run[0]], R[run[1]]; turn = went = fast = 0; at = None
            for p, q in zip(R[run[0]:run[1]], R[run[0] + 1:run[1] + 1]):
                (u, x), (v, y) = look(p), look(q); d = math.degrees(math.acos(max(-1, min(1, sum(i * j for i, j in zip(u, v)))))); m = math.dist(x, y); turn += d; went += m
                if (d > 4 + 200 * T or m > 0.12 + 9 * T) and at is None: at = q[0]
                fast = max(fast, d / T)
            net = math.degrees(math.acos(max(-1, min(1, sum(i * j for i, j in zip(look(a)[0], look(b)[0]))))))
            print('%-6s %-7s %6.2f to %6.2f  on %-9s under it the film turned %5.1f degrees in all (%4.1f from first to last, at most %3.0f a second) and went %.1f m%s' % (D['ch'], k, a[0], b[0], a[5][9].get('on') or '?', turn, net, fast, went, '   <-- HIDES A CUT OF ITS OWN at %.2f s' % at if at else '   <-- hides its going on to something else' if net > 40 or fast > 45 else ''))
        for i, r in enumerate(R):
            on = bool(r[5] and len(r[5]) > 9 and r[5][9])
            if on and run and json.dumps(R[run[0]][5][9]) == json.dumps(r[5][9]): run[1] = i
            else:
                if run: tell(run); run = None
                if on: run = [i, i]
        if run: tell(run)
