"""lots.py <rows.json> <out folder> <seed | look> : a blind judge's pairs from two sets of films. Each pair is two pictures of its own, pairNNX.jpg and pairNNY.jpg, by lot; the key lies beside the folder (<out folder>-key.json).
   A picture is a strip read left to right, row after row: a phone's ten (5 x 2, 384 wide), a desktop's twelve (3 x 4, 640 wide), the film's black bars cut away. rows.json: {"old": folders, "new": folders (commas between; the newest file wins), "rows": [[what, film, screen, first second, step, shift of the new], ...]}; `look`: old and new by name, for my own eyes"""
import glob, json, os, random, subprocess, sys, io
from PIL import Image
D = json.load(open(sys.argv[1])); OUT = sys.argv[2].rstrip('/'); seed = sys.argv[3]; LOOK = seed == 'look'; os.makedirs(OUT, exist_ok=True); rnd = random.Random(None if LOOK else int(seed)); R = D['rows']; order = list(range(len(R)))
if not LOOK: rnd.shuffle(order)
def strip(side, film, scr, a, st):
    P = [p for d in D[side].split(',') for p in glob.glob(f"{d}/{film}-{scr}.mp4")]
    if not P: raise SystemExit(f'NO FILM {side} {film} {scr}')
    base = max(P, key=os.path.getmtime)[:-4]; T = json.load(open(base + '.json'))['at']; n, c, w, crop = (10, 5, 384, 'crop=780:1316:0:186') if scr == 'phone' else (12, 3, 640, 'crop=1280:562:0:79'); L = []
    for i in range(n): L.append(min(range(len(T)), key=lambda q: abs(T[q] - (a + i * st))))
    k0 = min(L); sel = '+'.join(f'eq(n\\,{k - k0})' for k in sorted(set(L))); fps = json.load(open(base + '.json')).get('fps', 30); r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{max(0, (k0 - 0.5) / fps):.4f}', '-i', base + '.mp4', '-vf', f"select='{sel}',{crop},scale={w}:-2:flags=lanczos", '-vsync', '0', '-frames:v', str(len(set(L))), '-f', 'image2pipe', '-c:v', 'png', '-'], capture_output=True); B = r.stdout; im = []; i = 0
    while True:
        j = B.find(b'\x89PNG\r\n\x1a\n', i)
        if j < 0: break
        k = B.find(b'IEND\xaeB`\x82', j); im.append(Image.open(io.BytesIO(B[j:k + 8])).convert('RGB')); i = k + 8
    by = dict(zip(sorted(set(L)), im)); im = [by[k] for k in L if k in by]
    if len(im) != n: print('NOT', n, film, scr, side, len(im))
    h = im[0].size[1]; S = Image.new('RGB', (c * w + (c - 1) * 6, -(-n // c) * (h + 6) - 6), (255, 255, 255))
    for k, m in enumerate(im): S.paste(m, ((k % c) * (w + 6), (k // c) * (h + 6)))
    return S
K = {}
for n, i in enumerate(order, 1):
    what, film, scr, a, st = R[i][:5]; sh = R[i][5] if len(R[i]) > 5 else 0; lot = ['old', 'new']
    if not LOOK: rnd.shuffle(lot)
    for L, s in zip('XY', lot):
        S = strip(s, film, scr, a + (sh if s == 'new' else 0), st); nm = f"{n:02d}-{what.replace(' ', '-')}-{scr}-{s}.jpg" if LOOK else f'pair{n:02d}{L}.jpg'; S.save(OUT + '/' + nm, quality=90)
    K[f'{n:02d}'] = {'what': what, 'film': film, 'screen': scr, 't0': a, 'step': st, 'X': lot[0], 'Y': lot[1]}; print(n, what, scr, S.size, flush=True)
if not LOOK: json.dump(K, open(OUT + '-key.json', 'w'), indent=1)
