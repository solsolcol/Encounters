#!/usr/bin/env python3
"""R54 (7 Dec 2026): THE CITY ALL ROUND Aljunied station, from OpenStreetMap (aljunied.osm, ODbL; README.md).

Reads every building of the map, puts it in the game's frame (the café's front centre at (0, 3); x along Lorong 25A to the
south, z out of the café's door to the west: docs/research/V30.0-ALJUNIED.md's transform), leaves out what the chapter
already builds (the café's row and the row behind it, the station, the church, the school's blocks, Sims Avenue's south
side, the row facing Lorong 27, the shelters), classes the rest by kind (a housing block, flats, a shophouse or small
building, an office, a factory, a school, a temple, a car park) with its storeys (the map's, or the kind's), and lays each
as a box: its outline's tightest rectangle. One past 150 m from the café (the engine draws to 160 m from the lens) is
PULLED IN along its line from the café and made smaller by the same share, so from the café it stands where it does and
looks the size it does: its far corner never past 155 m.

    python3 -I masters/v30.0/osm/city.py            (prints the list, writes city.js beside it)
city.js is one line: `const CITY = [...]`, each [cx, cz, w, d, ry, h, kind, share, seed] (its share 1, or what it was made smaller
by when pulled in); `--paste` lays it into
masters/v30.0/parts/b_world.js between its markers (`/*@@CITY` and `/*@@CITY*/`), never by hand.
"""
import json, math, os, sys
import xml.etree.ElementTree as ET

HERE = os.path.dirname(os.path.abspath(__file__))
T = ET.parse(os.path.join(HERE, 'aljunied.osm')).getroot()
nodes = {n.get('id'): (float(n.get('lat')), float(n.get('lon'))) for n in T.findall('node')}

# local metres about the station, then the game's frame (the research note's transform)
LAT0, LON0 = 1.31640, 103.88290
def xy(lat, lon):
    return ((lon - LON0) * 111320 * math.cos(math.radians(LAT0)), (lat - LAT0) * 110574)
FN = (49.7, -7.6); FS = (44.4, -34.7)
L = math.hypot(FN[0] - FS[0], FN[1] - FS[1]); un = ((FN[0] - FS[0]) / L, (FN[1] - FS[1]) / L)
FC = (FN[0] - 19.3 * un[0], FN[1] - 19.3 * un[1])
ex = (-un[0], -un[1]); ez = (-un[1], un[0])
def game(p):
    dx, dy = p[0] - FC[0], p[1] - FC[1]
    return (dx * ex[0] + dy * ex[1], 3.0 + dx * ez[0] + dy * ez[1])

SIMS_O, SIMS_D, SIMS_N = (110.5, 7.9), (-0.3634, -0.9317), (-0.9317, 0.3634)
def sims(x, z):
    dx, dz = x - SIMS_O[0], z - SIMS_O[1]
    return (dx * SIMS_D[0] + dz * SIMS_D[1], dx * SIMS_N[0] + dz * SIMS_N[1])
# the school's blocks the chapter builds already (b_world.js SCHOOL: their middles)
SCHOOL = [(-100.5, 89.3), (-120.5, 18.8), (-103.8, 32.2), (-135.5, 86.1), (-146.8, 69.9), (-140.9, -42.3), (-105.2, -70.9),
          (-100.7, -33.5), (-82.3, -44.5)]
# what a pulled-in block must not stand in: the station (its outline from the map), the church (b_world.js FIELD's church box),
# the school's blocks (their middles and lengths: b_world.js SCHOOL), each as [middle x, z, length, depth, angle of length]
SCHOOL_BOX = [(-100.5, 89.3, 76.1, 19.8, 0.242), (-120.5, 18.8, 67.2, 23.3, 0.247), (-103.8, 32.2, 26.8, 15.1, -2.897),
              (-135.5, 86.1, 56.0, 9.4, -1.320), (-146.8, 69.9, 37.1, 25.4, -2.893), (-140.9, -42.3, 58.7, 26.7, 0.238),
              (-105.2, -70.9, 37.0, 20.0, -2.926), (-100.7, -33.5, 30.9, 38.2, -1.346), (-82.3, -44.5, 11.0, 21.2, 1.838)]

def obb(pts):
    """the tightest rectangle round an outline: its middle, length, depth and the angle its length runs at (from +x)"""
    best = None
    for i in range(len(pts)):
        a, b = pts[i], pts[(i + 1) % len(pts)]
        ang = math.atan2(b[1] - a[1], b[0] - a[0])
        c, s = math.cos(ang), math.sin(ang)
        us = [p[0] * c + p[1] * s for p in pts]; vs = [-p[0] * s + p[1] * c for p in pts]
        area = (max(us) - min(us)) * (max(vs) - min(vs))
        if best is None or area < best[0]:
            mu, mv = (max(us) + min(us)) / 2, (max(vs) + min(vs)) / 2
            best = (area, mu * c - mv * s, mu * s + mv * c, max(us) - min(us), max(vs) - min(vs), ang)
    _, cx, cz, w, d, ang = best
    if d > w: w, d, ang = d, w, ang + math.pi / 2
    return cx, cz, w, d, ang

def area(pts):
    return abs(sum(pts[i][0] * pts[(i + 1) % len(pts)][1] - pts[(i + 1) % len(pts)][0] * pts[i][1] for i in range(len(pts)))) / 2

KIND_LV = {'hdb': 12, 'flat': 6, 'shop': 3, 'office': 6, 'ind': 4, 'school': 4, 'temple': 3, 'park': 5, 'house': 2}
def kind_of(tg, a):
    b = tg.get('building', 'yes'); am = tg.get('amenity', ''); lv = tg.get('building:levels')
    lv = int(float(lv)) if lv and lv.replace('.', '').isdigit() else None
    nm = tg.get('name', '').lower()
    if am == 'place_of_worship' or b in ('church', 'temple', 'chapel', 'monastery') or any(w in nm for w in ('temple', 'monastery', 'church', 'buddhist', 'kiong')):
        k = 'temple'
    elif b == 'school' or am == 'school': k = 'school'
    elif b in ('industrial', 'warehouse', 'factory'): k = 'ind'
    elif b in ('garage', 'parking') or am == 'parking': k = 'park'
    elif b == 'house': k = 'house'
    elif b in ('residential', 'apartments'):
        k = 'hdb' if (lv or 0) >= 8 or (lv is None and a > 700) else 'flat'
    elif b in ('commercial', 'office', 'retail') or (lv or 0) >= 6 or a > 900: k = 'office'
    else: k = 'shop'
    return k, (lv if lv else KIND_LV[k])

def corners(cx, cz, w, d, ang):
    c, s = math.cos(ang), math.sin(ang)
    return [(cx + u * c - v * s, cz + u * s + v * c) for u, v in ((-w / 2, -d / 2), (w / 2, -d / 2), (w / 2, d / 2), (-w / 2, d / 2))]
def overlap(A, B):
    """two convex outlines overlap (the separating-axis test)"""
    for P in (A, B):
        for i in range(len(P)):
            a, b = P[i], P[(i + 1) % len(P)]; nx, nz = a[1] - b[1], b[0] - a[0]
            pa = [p[0] * nx + p[1] * nz for p in A]; pb = [p[0] * nx + p[1] * nz for p in B]
            if max(pa) < min(pb) or max(pb) < min(pa): return False
    return True
STATION = None
for w in T.findall('way'):
    tg = {t.get('k'): t.get('v') for t in w.findall('tag')}
    if tg.get('building') == 'train_station':
        pts = [game(xy(*nodes[n.get('ref')])) for n in w.findall('nd') if n.get('ref') in nodes]
        STATION = corners(*obb(pts[:-1] if pts[0] == pts[-1] else pts))
# (the station's frame, b_world.js STN: its viaducts run out of each end to 200 m along it, their tracks drawing apart)
STN_O, STN_RY = (-23.8, 49.7), math.atan2(-0.9354, 0.3536)
def stnW(a, c): return (STN_O[0] + a * math.cos(STN_RY) + c * math.sin(STN_RY), STN_O[1] - a * math.sin(STN_RY) + c * math.cos(STN_RY))
def simsW(st, so): return (SIMS_O[0] + st * SIMS_D[0] + so * SIMS_N[0], SIMS_O[1] + st * SIMS_D[1] + so * SIMS_N[1])
VIADUCT = [stnW(-205, -19), stnW(205, -19), stnW(205, 19), stnW(-205, 19)]
SIMSROAD = [simsW(-140, -13), simsW(200, -13), simsW(200, 13), simsW(-140, 13)]
KEEPOUT = [STATION, corners(91.0, 123.5, 74.0, 35.0, 0.0)] + [corners(*b) for b in SCHOOL_BOX] + [VIADUCT, SIMSROAD]
def grow(P, m):
    cx = sum(p[0] for p in P) / len(P); cz = sum(p[1] for p in P) / len(P)
    return [(cx + (p[0] - cx) * (1 + m / max(1e-6, math.hypot(p[0] - cx, p[1] - cz))), cz + (p[1] - cz) * (1 + m / max(1e-6, math.hypot(p[0] - cx, p[1] - cz)))) for p in P]
KEEPOUT = [grow(P, 3.0) for P in KEEPOUT]

out, skipped = [], {}
for w in T.findall('way'):
    tg = {t.get('k'): t.get('v') for t in w.findall('tag')}
    if 'building' not in tg: continue
    pts = [game(xy(*nodes[n.get('ref')])) for n in w.findall('nd') if n.get('ref') in nodes]
    if len(pts) > 3 and pts[0] == pts[-1]: pts = pts[:-1]
    if len(pts) < 3: continue
    a = area(pts)
    cx, cz, _, _, _ = obb(pts)                  # (the tests by the block's own middle, never its points' average)
    st, so = sims(cx, cz)
    why = None
    if tg.get('building') == 'train_station': why = 'the station'
    elif tg.get('amenity') == 'shelter': why = 'a shelter'
    elif a < 30: why = 'too small'
    elif -22 <= cx <= 100 and -52 <= cz <= 5: why = "the café's row and the row behind it"
    elif 'Methodist Church' in tg.get('name', ''): why = 'the church (built)'
    elif any(math.hypot(cx - sx, cz - sz) < 10 for sx, sz in SCHOOL): why = "the school's block (built)"
    elif -42 <= st <= 106 and -30 <= so <= -8: why = "Sims Avenue's south side (built)"
    elif 38 <= st <= 66 and 8 <= so <= 30: why = 'the row facing Lorong 27 (built)'
    if why: skipped[why] = skipped.get(why, 0) + 1; continue
    k, lv = kind_of(tg, a)
    bx, bz, bw, bd, bang = obb(pts)
    h = lv * (3.0 if k in ('hdb', 'flat') else 3.6) + (1.2 if k != 'house' else 0.6)
    dist = math.hypot(bx, bz - 3)
    far = dist + math.hypot(bw, bd) / 2
    s, pulled = 1.0, 0
    if far > 150:
        # pulled in: its middle to R along its line from the café (R growing with its real distance, so a farther block
        # stays behind a nearer one on the same line), every size times R / dist, its far corner at 155 at most
        R = 138 + 15 * (1 - math.exp(-(dist - 140) / 180))
        for _ in range(40):
            s = R / dist
            if R + math.hypot(bw, bd) / 2 * s <= 155: break
            R -= 1
        bx, bz = bx * s, 3 + (bz - 3) * s
        bw, bd, h = bw * s, bd * s, h * s
        pulled = 1
        if max(bw, bd) < 1.2: skipped['too small once pulled in'] = skipped.get('too small once pulled in', 0) + 1; continue
    if any(overlap(corners(bx, bz, bw, bd, bang), K) for K in KEEPOUT):
        skipped['standing in the station, its viaducts, the church, the school or Sims Avenue'] = skipped.get('standing in the station, its viaducts, the church, the school or Sims Avenue', 0) + 1; continue
    out.append([round(bx, 1), round(bz, 1), round(bw, 1), round(bd, 1), round(-bang, 3), round(h, 1), k, round(s, 3),
                int(abs(hash((round(cx), round(cz)))) % 9973), round(dist), tg.get('name', '')])
out.sort(key=lambda r: r[9])
for r in out: print(r)
print(len(out), 'built;', 'left out:', skipped, file=sys.stderr)
js = 'const CITY = ' + json.dumps([r[:9] for r in out], separators=(',', ':')) + ';'
open(os.path.join(HERE, 'city.js'), 'w').write(js + '\n')
print('city.js', len(js), 'bytes', file=sys.stderr)
# --paste: the list laid into b_world.js between its two markers (the line after `/*@@CITY` up to `@@CITY*/`), never by hand
if '--paste' in sys.argv:
    wp = os.path.join(HERE, '..', 'parts', 'b_world.js'); W = open(wp).read()
    a = W.index('/*@@CITY'); ind = a - (W.rindex('\n', 0, a) + 1); a = W.index('\n', a) + 1; b = W.index('/*@@CITY*/', a); b = W.rindex('\n', 0, b) + 1
    W = W[:a] + ' ' * ind + js + '\n' + W[b:]
    open(wp, 'w').write(W); print('pasted into', wp, file=sys.stderr)
