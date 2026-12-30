"""make.py: WHAT FILLS EACH PLACE (Chad's R346, 30 Dec 2026: "There are also many chapters where the environments, be it interior or exterior, indoors or outdoors, where it is very plain and flat and empty and requires more real models of objects and props to be placed in them"). One list a place, read off its plan from above (tools/stage/plan.py) and his own shots of it; written to src/props/fill.json, laid by the engine (src/props/index.mjs `fill`): not a letter of a chapter changes.
     A row: (file, x, height of its foot, z, turn in degrees (0: its front to +z), how high | dict). Nothing stands where anyone walks. Every file is credited (src/props/credits.json). A place whose fill changed has its light gathered again.
     python3 -I masters/up/fill/make.py"""
import json, math, os; R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))); OUT = {}
def place(ch, on, things=(), put=(), words=(), away=(), far=None, loose=0):
    T = []
    for f, x, y, z, deg, how in things: T.append(['ph_' + f, x, y, z, round(math.radians(deg), 4), {'h': how} if isinstance(how, (int, float)) else how])
    q = {'on': list(on)}
    if T: q['things'] = T
    if put: q['put'] = [list(p) for p in put]
    if words: q['words'] = [list(p) for p in words]
    if away: q['away'] = [list(a) for a in away]
    if far: q['far'] = far
    if loose: q['loose'] = 1
    OUT.setdefault(ch, []).append(q)
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'places.py'), encoding='utf-8').read())
# (a thing that has a lighter copy of itself, ph_<name>_far.glb, made by tools/props/prep.mjs: a quarter of the triangles for a phone, the same paint; all of these stand metres from the lens: it is taken unless the row says near=1. Its maker's row carries the copy's name too)
C9 = json.load(open(R + '/src/props/credits.json')); new9 = 0
for L in OUT.values():
    for q in L:
        for t in q.get('things', []):
            f = t[0] + '_far'; near = isinstance(t[-1], dict) and t[-1].pop('near', 0)
            if near or not os.path.exists(f'{R}/assets/{f}.glb'): continue
            if t[0] in C9['polyhaven'] and f not in C9['polyhaven']: C9['polyhaven'] = sorted(C9['polyhaven'] + [f]); new9 += 1
            for m in C9['models']:
                if t[0] in m['files'] and f not in m['files']: m['files'].append(f); new9 += 1
            t[0] = f
if new9: json.dump(C9, open(R + '/src/props/credits.json', 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
json.dump(OUT, open(R + '/src/props/fill.json', 'w'), separators=(',', ':'), ensure_ascii=False); files = sorted({t[0] for L in OUT.values() for q in L for t in q.get('things', [])}); C = json.load(open(R + '/src/props/credits.json')); known = set(C['own']) | set(C['polyhaven']) | {f for m in C['models'] for f in m['files']}
print(len(OUT), 'chapters,', sum(len(q.get('things', [])) for L in OUT.values() for q in L), 'things of', len(files), 'kinds;', 'NOT THERE:', [f for f in files if not os.path.exists(f'{R}/assets/{f}.glb')], 'NOT CREDITED:', [f for f in files if f not in known])
