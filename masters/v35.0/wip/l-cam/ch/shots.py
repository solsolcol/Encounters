# shots.py <walk.json> ...: every added picture as it was taken: which of its places, how much of anybody else its edges cut, where they stand in it; and how much each film was turned to bring a face in
import sys, json, math
for f in sys.argv[1:]:
    D = json.load(open(f))
    for k, F in D['films'].items():
        last = None; far = [0, 0]; T = 0; E = {}
        for r in F.get('rows') or []:
            L = r[5] if len(r) > 5 else 0
            sh = dict(L[9]) if L and L[9] else None
            if L and L[8]:
                a = max(abs(L[8][0]), abs(L[8][1])) * 57.3
                if a > 0.3: T += 1 / 30
                far = [max(far[0], abs(L[8][0]) * 57.3), max(far[1], abs(L[8][1]) * 57.3)]
            eye = sh.pop('eye', None) if sh else None
            key = json.dumps(sh) if sh else None
            if eye: E.setdefault((sh['on'], sh['how'][1], key), []).append((r[0], eye[0], eye[1]))
            if key != last and sh: print(f.split('/')[-1], k, '%.2f' % r[0], sh)
            last = key
        for q, v in E.items(): print(f.split('/')[-1], k, q[0], 'his eyes stand across %.2f to %.2f, up %.2f to %.2f, between %.1f and %.1f s; the most in a tenth of a second %.3f' % (min(a[1] for a in v), max(a[1] for a in v), min(a[2] for a in v), max(a[2] for a in v), v[0][0], v[-1][0], max([math.hypot(v[i + 3][1] - v[i][1], v[i + 3][2] - v[i][2]) for i in range(len(v) - 3)] or [0])))
        print(f.split('/')[-1], k, 'turned to bring a face in: %.1f s of %.1f, at most %.1f across, %.1f up or down' % (T, F['dur'], far[0], far[1]))
