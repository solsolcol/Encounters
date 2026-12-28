#!/usr/bin/env python3
"""skins.py [kind ...] · REAL SCANNED SURFACES for what the older chapters built as plain colour (28 Dec 2026, Chad's R307 "improve any objects, props, environments that were code generated", R308 "feels like old 2000s game"). Poly Haven's scans (CC0, polyhaven.com; free for anything, credited in the game).
   Each becomes one picture, assets/skin_<kind>.jpg, 1024 x 1024: red how light the surface is at that point against its own mean (the colour stays the chapter's own), green and blue which way it leans. src/place lays it on in the world's own metres (`tile`: how wide the scanned piece is), so every wall has the same grain however large.
   Its numbers go to src/place/skins.json: tile, how much it varies, how rough it is. Asked again only what is not on disk (scratch: SKINSRC)."""
import sys, os, json, urllib.request, numpy as np, cv2
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')); SRC = os.environ.get('SKINSRC', '/tmp/claude-0/s/917798009212/scratchpad/ag/main/tex'); os.makedirs(SRC, exist_ok=True)
KINDS = dict(wall='beige_wall_001', plaster='painted_plaster_wall', stucco='white_stucco', concrete='concrete_wall_007', cement='concrete_floor_worn_001', slab='concrete_floor_02', asphalt='asphalt_02', rooftile='clay_roof_tiles_02', wood='wood_table_001', ply='plywood', planks='wood_floor', deal='brown_planks_03', metal='blue_metal_plate', rust='rusty_metal_02', shutter='painted_metal_shutter', corrugated='corrugated_iron', tiles='floor_tiles_06', bigtiles='large_grey_tiles', walltile='white_bricks', terrazzo='granite_tile', grass='leafy_grass', laterite='red_laterite_soil_stones', sand='gravelly_sand', linen='rough_linen', cotton='cotton_jersey', leather='brown_leather', carpet='dirty_carpet', brick='red_brick', marble='marble_01', paving='pavement_03', bark='bark_brown_02', paper='white_plaster_02')
def get(u, js=True):
    q = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'}); b = urllib.request.urlopen(q, timeout=60).read(); return json.loads(b) if js else b
J = os.path.join(R, 'src/place/skins.json'); T = json.load(open(J)) if os.path.exists(J) else {}; T.setdefault('kinds', {})
for k in sys.argv[1:] or KINDS:
    n = KINDS[k]; p = {}; info = os.path.join(SRC, n + '.json')
    if not os.path.exists(info): json.dump(dict(i=get('https://api.polyhaven.com/info/' + n), f=get('https://api.polyhaven.com/files/' + n)), open(info, 'w'))
    I = json.load(open(info)); D = (I['i'].get('dimensions') or [2000, 2000])[0] / 1000; Fs = I['f']
    for w, names in dict(diff=('Diffuse', 'diff', 'col_1', 'coll1', 'coll', 'col'), nor=('nor_gl',), rough=('Rough', 'rough')).items():
        m = next((x for x in names if x in Fs), None) or next((x for x in Fs if w in x.lower()), None)
        if not m: continue
        f = os.path.join(SRC, '%s_%s.jpg' % (n, w))
        if not os.path.exists(f): open(f, 'wb').write(get(Fs[m]['1k']['jpg']['url'], False))
        p[w] = cv2.imread(f)
    if 'diff' not in p or 'nor' not in p: print(k, n, 'has not all of it', list(Fs)); continue
    d = cv2.resize(p['diff'], (1024, 1024), interpolation=cv2.INTER_AREA).astype(np.float32) / 255; lin = np.where(d <= 0.04045, d / 12.92, ((d + 0.055) / 1.055) ** 2.4); L = lin[:, :, 2] * 0.2126 + lin[:, :, 1] * 0.7152 + lin[:, :, 0] * 0.0722; mean = float(L.mean()); r = L / mean
    nor = cv2.resize(p['nor'], (1024, 1024), interpolation=cv2.INTER_AREA).astype(np.float32); ro = float(cv2.cvtColor(p['rough'], cv2.COLOR_BGR2GRAY).mean() / 255) if 'rough' in p else 0.8
    out = np.zeros((1024, 1024, 3), np.uint8); out[:, :, 2] = np.clip(np.sqrt(np.clip(r, 0, 4) / 4) * 255, 0, 255); out[:, :, 1] = nor[:, :, 2]; out[:, :, 0] = nor[:, :, 1]      # (red: the root of how light, over two: 0.5 its mean)
    f = os.path.join(R, 'assets/skin_%s.jpg' % k); cv2.imwrite(f, out, [cv2.IMWRITE_JPEG_QUALITY, 88, cv2.IMWRITE_JPEG_SAMPLING_FACTOR, 0x111111]); hue = (lin.reshape(-1, 3).mean(0) / mean)[::-1]
    T['kinds'][k] = dict(tile=round(D, 2), rough=round(ro, 2), var=round(float(r.std()), 3), hue=[round(float(x), 2) for x in hue], from_=n); print('%-10s %-26s %.2f m  varies %.2f  rough %.2f  lean %.2f  %d KB' % (k, n, D, r.std(), ro, (np.abs(nor[:, :, 1:] / 127.5 - 1)).mean(), os.path.getsize(f) // 1024), flush=True)
json.dump(T, open(J, 'w'), indent=0); print('src/place/skins.json', len(T['kinds']), 'kinds')
