# a lens tried by its numbers alone: where each sign, clock and lamp stands in the picture (share of the seen height from its top, of its width from its left)
import math, importlib.util, sys
src = open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)), 'signs.py'), encoding='utf-8').read().split("V = 0.78")[0].replace("D = sys.argv[1]; FL = sys.argv[2:] or sorted({f.rsplit('.', 2)[0] for f in os.listdir(D) if f.endswith('.json')})", '')
exec(src); V = 0.78
def lens(e, a, f):
    dx, dy, dz = a[0] - e[0], a[1] - e[1], a[2] - e[2]
    return [0, 0, *e, math.atan2(-dx, -dz), math.atan2(dy, math.hypot(dx, dz)), 0, f]
PAGES = {'phone': 390 / 844, 'low': 384 / 650, 'desk': 1280 / 720}
def show(name, e, a, f, page, S=None, extra=()):
    A = PAGES[page]; r = lens(e, a, f); S = S if S is not None else (SETS[2] if e[2] > 40 else SETS[1] if e[2] < -52 else SETS[0]); out = []
    for nm, pts in list(S) + list(extra):
        q = [proj(v, r, A) for v in pts]
        if any(v is None for v in q): continue
        x0, x1, y0, y1 = min(v[0] for v in q), max(v[0] for v in q), min(v[1] for v in q), max(v[1] for v in q)
        if x1 < -1.15 or x0 > 1.15 or y1 < -V * 1.1 or y0 > V * 1.25: continue
        inn = x0 > -1 and x1 < 1 and y1 < V and y0 > -V; outt = x1 < -1 or x0 > 1 or y0 > V or y1 < -V
        out.append('%s %s x %.0f-%.0f y %.0f-%.0f' % (nm, 'IN' if inn else 'out' if outt else 'CUT', (x0 + 1) * 50, (x1 + 1) * 50, (V - y1) / 2 / V * 100, (V - y0) / 2 / V * 100))
    print('%-22s %-5s f%.1f | %s' % (name, page, f, '; '.join(out)))
def pt(e, a, f, page, p):
    r = lens(e, a, f); q = proj(p, r, PAGES[page]); return None if q is None else (round((q[0] + 1) * 50, 1), round((V - q[1]) / 2 / V * 100, 1))
