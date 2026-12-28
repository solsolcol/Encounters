# heads.py <chapter> <film> <from> <to> [name part] : where a person's eyes stand in the world, second by second, from my frame records (the lens and the head's place on the page undone back to metres): for aiming a lens by arithmetic
import json, sys, math
F = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/fr/'
def world(D, film, a, b, who=''):
    f = D[film]; R = {r[0]: r for r in f['rows']}; out = {}
    for h in f['heads']:
        t = h[0]
        if t < a or t > b: continue
        n = f['names'][h[1]]
        if who and who not in n: continue
        r = R[t]; ex, ey, ez, dx, dy, dz, fov = r[1:8]; th = math.tan(math.radians(fov / 2)); x, y, z = h[2], h[3], h[5]
        fw = (dx, dy, dz); rl = math.hypot(dx, dz); rt = (-dz / rl, 0.0, dx / rl); up = (rt[1] * fw[2] - rt[2] * fw[1], rt[2] * fw[0] - rt[0] * fw[2], rt[0] * fw[1] - rt[1] * fw[0])
        X, Y = x * z * th * f['aspect'], y * z * th; out.setdefault(n, []).append((t, *[round(e + fw[i] * z + rt[i] * X + up[i] * Y, 3) for i, e in enumerate((ex, ey, ez))], h[4], h[5], h[6:]))
    return out
if __name__ == '__main__':
    k, film, a, b, *w = sys.argv[1:]; D = json.load(open(f'{F}{k}-1280x720.json')); f = D[film]; print('a head as recorded:', f['heads'][len(f['heads']) // 2], 'names', f['names'])
    for n, L in world(D, film, float(a), float(b), w[0] if w else '').items():
        print(n, len(L)); step = max(1, len(L) // 14)
        for q in L[::step]: print('  ', q)
