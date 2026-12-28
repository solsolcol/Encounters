#!/usr/bin/env python3
"""table.py <folder with <chapter>/paints.json> [chapter ...] [--show N] · WHICH REAL SURFACE EACH PLAIN PAINT GETS (src/place/skins.json `chapters`), by what the chapter calls it, where it lies (floor, wall, ceiling), how much of a metal it is. Written by rule; a paint named by hand in tools/place/hand.json ({"e2c5": {"ffffff/0.95/0/m": "asphalt bare=0x5b5653"}}, "-" none) stands over the rule. Prints what it was not sure of, the largest first."""
import json, re, sys, os
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')); D = sys.argv[1]; SHOW = int(sys.argv[sys.argv.index('--show') + 1]) if '--show' in sys.argv else 0; CH = [a for i, a in enumerate(sys.argv[2:], 2) if not a.startswith('--') and sys.argv[i - 1] != '--show'] or sorted(d for d in os.listdir(D) if os.path.exists(f'{D}/{d}/paints.json'))
J = R + '/src/place/skins.json'; T = json.load(open(J)); HAND = json.load(open(R + '/tools/place/hand.json')) if os.path.exists(R + '/tools/place/hand.json') else {}
OUTDOOR = {'ch1', 'ch3', 'e2c4', 'e2c5', 'e5c4'}
def src(c):
    for p in (f'src/chapters/{c}.js', f'src/chapters/{c[:2]}/{c}.js'):
        if os.path.exists(f'{R}/{p}'): return open(f'{R}/{p}', encoding='utf-8').read()
    return ''
def names(c):      # every paint as it is written in the chapter: its sign, and what it is called there
    s = src(c); o = {}
    for m in re.finditer(r"(?:(?:const|let|var)\s+)?([\w.$\[\]']+)\s*[=:]\s*(?:\w+\()?(?:new THREE\.Mesh(?:Standard|Physical|Lambert|Phong)Material|[A-Za-z_]\w*)\(\s*(?:[\w.]+\s*\?\s*)?\{", s):
        i = s.index('{', m.end() - 1); d = 0; j = i
        while j < len(s) and j < i + 900:
            if s[j] == '{': d += 1
            elif s[j] == '}':
                d -= 1
                if d == 0: break
            j += 1
        b = s[i:j + 1]
        if not re.search(r"\b(color|map|roughness)\b", b): continue
        h = re.search(r"\bcolor:\s*0x([0-9a-fA-F]{6})", b); r = re.search(r"\broughness:\s*([\d.]+)", b); k = re.search(r"\bmetalness:\s*([\d.]+)", b); mp = re.search(r"\bmap:?\s*:?\s*([\w.]+)?", b) if re.search(r"\bmap\b", b) else None
        g = '%s/%s/%s%s' % (h[1].lower() if h else 'ffffff', repr(float(r[1])).rstrip('0').rstrip('.') if r else '1', repr(float(k[1])).rstrip('0').rstrip('.') if k else '0', '/m' if mp else ''); g = g.replace('/1.0', '/1').replace('/0.0', '/0'); o.setdefault(g, []).append(m[1] + (':' + mp[1] if mp and mp[1] else ''))
    return o
RULE = [('-', r"label|sign|poster|notice|paperT|calendar|photo|picture|screen|glow|lamp|bulb|tube|light|neon|led|glass|water|smoke|flame|fire|ember|skin|hair|eye|face|hand|proxy|shadow|blob|decal|text|book|card|clock|dial|flag|banner|amulet|gold|buddha|statue|candle|incense|flower|leaf|plant|food|note|tv|phone|logo|plate|board(?!s)|print"), ('grass', r"grass|turf|lawn|field"), ('laterite', r"laterite|soil|earth|mud|dirt|bank|berm"), ('sand', r"sand|gravel"), ('asphalt', r"tarmac|asphalt|road|lane|carpark|parking|street|\blot"), ('rooftile', r"roof"), ('shutter', r"shutter|shut\b|matShut|roller"), ('corrugated', r"zinc|corrug|awning|canopy"), ('brick', r"brick"), ('marble', r"marble"), ('terrazzo', r"terrazzo|terraz"),
    ('planks', r"parquet|floorboard|woodfloor|decking|platform"), ('bigtiles', r"floortile|tilefloor|\btile|tiles|ceramic"), ('wood', r"wood|door|timber|teak|plank|cabinet|cupboard|drawer|wardrobe|desk|shelf|shelves|table|bench|bed(?!d)|stool|chair|jamb|architrave|counter"), ('cement', r"cement|screed|apron|kerb|curb|slab|pave|pavement|step|stair|drain"), ('concrete', r"concrete|pillar|column|beam|block|parapet|ledge|\bcTex"), ('linen', r"cloth|sheet|curtain|blanket|mattress|pillow|cushion|towel|linen|drape|canvas|tent|tarp|fabric"), ('leather', r"leather|sofa|couch|vinyl"), ('carpet', r"carpet|rug|\bmat\b|doormat"), ('bark', r"bark|trunk"), ('metal', r"steel|metal|iron|pole|rail|pipe|locker|gate|fridge|fan|alum|chrome|cage|grille|burner|tin|drum|bin|car\b|truck"), ('wall', r"wall|plaster|paint|ceil|skirt|band|white|cream|hall|partition|dado|cornice|flat|room")]
tot = 0
for c in CH:
    P = json.load(open(f'{D}/{c}/paints.json')); NM = names(c); H = HAND.get(c, {}); o = {}; ask = []
    for q in P:
        k = q['k']; n = ' '.join(NM.get(k, []) + (q.get('names') or [])); hx, ro, me = k.split('/')[:3]; mp = k.endswith('/m'); lay = 'up' if q['up'] > 0.6 * q['a'] else 'dn' if q['dn'] > 0.6 * q['a'] else 'side'
        if k in H: o[k] = H[k]; continue
        if q['glow'] or q['clear'] or q['nmap'] or q['moves'] == q['n']: continue
        kind = next((a for a, r in RULE if re.search(r, n, re.I)), None); lum = sum(int(hx[i:i + 2], 16) for i in (0, 2, 4)) / 3
        if kind is None: kind = 'metal' if float(me) >= 0.35 else 'wall' if q['big'] > 3 and not mp else None
        if kind == 'wall' and c in OUTDOOR: kind = 'plaster'
        if kind == 'wall' and lay == 'up' and q['big'] > 6: kind = 'cement'
        if kind == 'wall' and mp and q['big'] < 2: kind = None
        if kind == 'rooftile' and (lay == 'dn' or lum > 190): kind = 'plaster'
        if kind == 'wood' and lum > 175: kind = 'stucco'
        if kind in ('grass', 'laterite', 'sand', 'asphalt') and lay != 'up': kind = 'plaster'
        if kind is None or kind == '-':
            if q['big'] > 2.5: ask.append((q['a'] * q['looks'], k, q['a'], lay, n[:70], 'none' if kind else '?'))
            continue
        o[k] = kind + (' v=0.45' if mp and kind in ('wall', 'plaster', 'cement', 'concrete', 'terrazzo', 'bigtiles', 'planks', 'wood', 'asphalt', 'grass') else '') + (' v=0.35' if kind == 'metal' and float(me) >= 0.5 else '')
        if q['big'] > 6: ask.append((q['a'] * q['looks'], k, q['a'], lay, n[:70], '= ' + o[k]))
    T['chapters'][c] = o; tot += len(o); ask.sort(reverse=True)
    if SHOW:
        print(f'== {c}: {len(o)} of {len(P)} paints dressed')
        for w, k, a, l, n, v in ask[:SHOW]: print('  %-24s %7.0f m2 %-4s %-22s %s' % (k, a, l, v, n))
used = {v.split()[0] for t in T['chapters'].values() for v in t.values() if v != '-'}; json.dump(T, open(J, 'w'), indent=0); print(len(CH), 'chapters,', tot, 'paints; surfaces used:', ' '.join(sorted(used)))
