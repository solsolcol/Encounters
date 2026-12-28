# python3 closes.py <walk.mjs's json> ...: THE ADDED PICTURES AND THE TURNED ONES of a chapter that wears `filmLife` (src/films/over.mjs). For each close picture (`cut`): from which of its places it was taken, which it refused and how much of somebody else each would have cut, on which side of the picture they
# stand, how far their eyes wander in it (across and up: -1 and 1 are its edges). For each stretch where a film is turned to bring a face in (`place`): how far, and whose. Two readers of one walk: a phone's (walk.mjs) and a desktop's (VW=1280 VH=720)
import sys, json, math
for f in sys.argv[1:]:
    D = json.load(open(f)); w = f.split('/')[-1]
    for k, F in D['films'].items():
        last, E, st = None, {}, None
        for r in F.get('rows') or []:
            L = r[5]
            if not L: continue
            sh = dict(L[9]) if L[9] else None; eye = sh.pop('eye', None) if sh else None; key = json.dumps(sh) if sh else None
            if sh and key != last: print('%s %s %.2f s  close on %s from place %s, %s; tried %s' % (w, k, r[0], sh['on'], sh['how'][1], 'nobody cut' if sh['how'][3] < 0.02 else 'SOMEBODY CUT %.2f' % sh['how'][3], ' '.join('%s:%.2f' % (a[1], a[2]) for a in sh['tried'])))
            if eye: E.setdefault(key, []).append((r[0], eye[0], eye[1]))
            last = key; a = (abs(L[8][0]) + abs(L[8][1])) * 57.3 if L[8] else 0
            if a > 0.4 and st is None: st = [r[0], a, L[3], L[8]]
            elif a > 0.4:
                if a > st[1]: st[1:] = [a, L[3], L[8]]
            elif st: print('%s %s %.1f to %.1f s  turned %.1f degrees across, %.1f up or down for %s' % (w, k, st[0], r[0], st[3][0] * 57.3, st[3][1] * 57.3, st[2])); st = None
        for q, v in E.items(): print('%s %s %.1f to %.1f s  %s: eyes across %.2f to %.2f, up %.2f to %.2f' % (w, k, v[0][0], v[-1][0], json.loads(q)['on'], min(a[1] for a in v), max(a[1] for a in v), min(a[2] for a in v), max(a[2] for a in v)))
