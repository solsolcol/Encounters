"""strips.py <rows.json> <out folder> [lot seed] : from two folders of films ("old" and "new" in the rows: folders that hold <film>-<phone|desk>.mp4 and .json, several with commas between) the judge's strips: twelve pictures a side, X above and Y below by lot, the key beside the folder.
   rows.json: {"chapter","old","new","rows":[[what, film, screen, from, to, step, shift of the new], ...]}; a seed of "look": old above, new below, for my own eyes"""
import glob, json, os, random, subprocess, sys, io
from PIL import Image, ImageDraw, ImageFont
D = json.load(open(sys.argv[1])); OUT = sys.argv[2]; seed = sys.argv[3] if len(sys.argv) > 3 else 'look'; os.makedirs(OUT, exist_ok=True); LOOK = seed == 'look'
font = ImageFont.truetype([p for p in ('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf') if os.path.exists(p)][0], 34) if any(os.path.exists(p) for p in ('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf')) else ImageFont.load_default()
def pics(side, film, scr, a, st, n=12):
    P = [p for d in D[side].split(',') for p in glob.glob(f"{d}/{film}-{scr}.mp4")]
    if not P: raise SystemExit(f'NO FILM {side} {film} {scr}')
    base = max(P, key=os.path.getmtime)[:-4]; J = json.load(open(base + '.json')); T = J['at']
    L = []
    for i in range(n):
        want = a + i * st; k = min(range(len(T)), key=lambda q: abs(T[q] - want)); L.append((T[k], k))
    sel = '+'.join(f'eq(n\\,{k})' for _, k in L); w = 320 if scr == 'phone' else 480
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', base + '.mp4', '-vf', f"select='{sel}',scale={w}:-2:flags=lanczos", '-vsync', '0', '-f', 'image2pipe', '-c:v', 'mjpeg', '-q:v', '2', '-'], capture_output=True)
    B = r.stdout; im = []; i = 0
    while True:
        j = B.find(b'\xff\xd8', i); k = B.find(b'\xff\xd9', j)
        if j < 0 or k < 0: break
        im.append(Image.open(io.BytesIO(B[j:k + 2])).convert('RGB')); i = k + 2
    return L, im
rnd = random.Random(None if LOOK else int(seed)); R = D['rows']; order = list(range(len(R)))
if not LOOK: rnd.shuffle(order)
K = {}
for n, i in enumerate(order, 1):
    what, film, scr, a, st = R[i][:5]; sh = R[i][5] if len(R[i]) > 5 else 0; lot = ['old', 'new']
    if not LOOK: rnd.shuffle(lot)
    half = []
    for s in lot:
        L, im = pics(s, film, scr, a + (sh if s == 'new' else 0), st)
        if len(im) != 12: print('NOT TWELVE', what, scr, s, len(im), L[0], L[-1])
        cols = 6 if scr == 'phone' else 4; w, h = im[0].size; S = Image.new('RGB', (cols * w, -(-len(im) // cols) * h))
        for k, m in enumerate(im): S.paste(m, ((k % cols) * w, (k // cols) * h))
        half.append(S)
    J = Image.new('RGB', (half[0].width, half[0].height * 2 + 14), (255, 0, 0)); J.paste(half[0], (0, 0)); J.paste(half[1], (0, half[0].height + 14)); g = ImageDraw.Draw(J)
    g.text((14, 4), 'OLD' if LOOK else 'X', font=font, fill='white'); g.text((14, half[0].height + 18), 'NEW' if LOOK else 'Y', font=font, fill='white')
    name = '%02d-%s%s.jpg' % (n, (what.replace(' ', '-') + '-') if LOOK else '', scr); J.save(OUT + '/' + name, quality=88); K[str(n)] = {'what': what, 'film': film, 'screen': scr, 't0': a, 'step': st, 'X': lot[0], 'Y': lot[1]}; print(name, J.size, os.path.getsize(OUT + '/' + name) // 1024, 'KB')
json.dump(K, open(OUT.rstrip('/') + '-key.json', 'w'), indent=1)
