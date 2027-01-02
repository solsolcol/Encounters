"""surfaces.py [name ..] · THE SKIN OF EVERY SURFACE, one sheet each: its relief AND how rough it is at every point (2 Jan 2027, Chad's R454: "There is no proper physical based rendering in our game").
Red and green: which way the surface leans there (x, y); blue: how rough it is, held against its own middle (128: as rough as the paint says, 255: twice, 0: a mirror). src/props/baked.mjs reads it in one look, where the relief alone took one before.
  REAL     a surface photographed whole (Poly Haven, CC0: /home/user/tx/<name>_nor_gl.jpg and _rough.jpg): its own relief, its own roughness
  OURS     a picture of ours with no relief: the joints of a tiled one cut into it (CELLS says how many), its roughness by what it is
  PLAIN    the finish of things with no picture at all, four of them, worn by every plain paint at its true size: brushed metal, painted metal and plastic, plaster and rolled paint, varnished wood and lacquer
Written to assets/ph_sf<name>.webp; the middle roughness of each to tools/stage/surfaces.json. Run by hand; a picture already made is left."""
import glob, json, math, os, sys
import numpy as np
from PIL import Image, ImageFilter
TX = '/home/user/tx/'; GM = '/home/user/gm/'; T2 = GM + 'tx/'; AS = '/home/user/Encounters/assets/'; J = '/home/user/Encounters/tools/stage/surfaces.json'
SIZE = 512; Q = 82
key = lambda p: os.path.basename(p).rsplit('.', 1)[0].replace('_diff', '').replace('_', '').lower()
def load(p, n=SIZE, mode='L'): return np.asarray(Image.open(p).convert(mode).resize((n, n), Image.LANCZOS), np.float32) / 255
def blur(a, r):
    """a soft blur that meets itself at the sheet's edges"""
    n = a.shape[0]; f = np.fft.fftfreq(n) * 2 * math.pi; k = np.exp(-.5 * (f * r) ** 2); return np.real(np.fft.ifft2(np.fft.fft2(a) * k[:, None] * k[None, :])).astype(np.float32)
def noise(n, r, seed): a = blur(np.random.default_rng(seed).standard_normal((n, n)).astype(np.float32), r); return a / (a.std() + 1e-9)
def lean(h, k):
    """a height (up is out) as the way it leans: x to the right, y up the picture"""
    x = (np.roll(h, 1, 1) - np.roll(h, -1, 1)) * k; y = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * k; l = np.sqrt(x * x + y * y + 1); return x / l, y / l
def out(name, nx, ny, rough, base):
    """rough: 0 to 1 at every point; base: the roughness the blue is held against"""
    b = np.clip(rough / base * .5, 0, 1); a = np.stack([nx * .5 + .5, ny * .5 + .5, b], -1); Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8), 'RGB').save(AS + 'ph_sf' + name + '.webp', quality=Q, method=6, exact=True)
    return round(float(base), 3)
def real(stem, d, name):
    n = load(d + stem + ('_nor_gl.jpg' if os.path.exists(d + stem + '_nor_gl.jpg') else '_nor_gl_1k.jpg'), mode='RGB') * 2 - 1
    r = next((p for p in (TX + stem + '_rough.jpg', d + stem + '_rough.jpg', d + stem + '_rough_1k.jpg') if os.path.exists(p)), None); R = load(r) if r else None
    if R is None:      # (its roughness was never fetched: the darker and the deeper a point, the rougher)
        c = load(next(p for p in (d + stem + '_diff.jpg', d + stem + '_diff_1k.jpg') if os.path.exists(p))); R = np.clip(.72 - (c - blur(c, 12)) * .8 + noise(SIZE, 3, 5) * .02, .1, 1)
    return out(name, n[..., 0], n[..., 1], R, float(np.median(R)))
def tiled(name, n, joint, base, wear=.16, bevel=.012, seed=3):
    """n by n tiles a picture, a joint `joint` of a tile wide cut between them, each tile's edge eased, its face all but flat and a little uneven in its polish"""
    s = SIZE * 2; x = (np.arange(s) + .5) / s * n; d = np.minimum(x % 1, 1 - x % 1); D = np.minimum(d[None, :], d[:, None]); h = np.clip((D - joint / 2) / bevel, 0, 1); h = h * h * (3 - 2 * h)
    u = noise(s, 90, seed) * .0006 + noise(s, 24, seed + 1) * .00012; nx, ny = lean(h * bevel * s / n * .55 + u * s / n, 1.0); g = noise(s, 34, seed + 2) * wear * .5 + noise(s, 5, seed + 4) * wear * .22
    R = base * (1 + np.clip(g, -.5, .9)); R = R * h + .86 * (1 - h); half = lambda a: (a[::2, ::2] + a[1::2, ::2] + a[::2, 1::2] + a[1::2, 1::2]) / 4; return out(name, half(nx), half(ny), half(R), base)
def streaks(n, seed, long=60, fine=.6):
    f = np.fft.fftfreq(n) * 2 * math.pi; k = np.exp(-.5 * (f * fine) ** 2)[:, None] * np.exp(-.5 * (f * long) ** 2)[None, :]; a = np.real(np.fft.ifft2(np.fft.fft2(np.random.default_rng(seed).standard_normal((n, n))) * k)).astype(np.float32); return a / a.std()
def scratches(n, count, seed, long=(.05, .35)):
    from PIL import ImageDraw; g = np.random.default_rng(seed); im = Image.new('L', (n * 2, n * 2), 0); d = ImageDraw.Draw(im)
    for _ in range(count):
        x, y = g.random(2) * n * 2; a = g.random() * math.pi; l = (long[0] + g.random() * (long[1] - long[0])) * n * 2; q = [(x + math.cos(a + t * .25) * l * t, y + math.sin(a + t * .25) * l * t) for t in np.linspace(0, 1, 9)]
        for ox in (-n * 2, 0, n * 2):
            for oy in (-n * 2, 0, n * 2): d.line([(px + ox, py + oy) for px, py in q], fill=int(60 + g.random() * 150), width=1)
    return np.asarray(im.resize((n, n), Image.BOX), np.float32) / 255
def smudge(n, seed): a = noise(n, 26, seed); b = noise(n, 9, seed + 1); return np.clip(a * .5 + b * .3, -1.2, 1.6)      # (hands, a cloth, dust: where a polished thing is duller)
PLAIN = {
    # (each half a metre a picture; the roughness is the paint's own, this is only how it goes up and down)
    'metal': lambda: (lambda s, c: out('metal', *lean(s * .010 - c * .05, 1.6), .4 * (1 + s * .07 + smudge(SIZE, 21) * .20 + c * .9), .4))(streaks(SIZE, 11), scratches(SIZE, 46, 12)),
    'paint': lambda: (lambda o, c: out('paint', *lean(o * .030 - c * .03, 1.5), .4 * (1 + smudge(SIZE, 31) * .22 + noise(SIZE, 1.1, 33) * .05 + c * .7), .4))(noise(SIZE, 2.6, 30), scratches(SIZE, 26, 32, (.03, .16))),
    'wall': lambda: (lambda o: out('wall', *lean(o, 1.6), .6 * (1 + noise(SIZE, 18, 43) * .07 + noise(SIZE, 1.2, 44) * .05), .6))(noise(SIZE, 2.2, 40) * .050 + noise(SIZE, 5.5, 41) * .11 + noise(SIZE, 30, 42) * .30),
    'wood': lambda: (lambda o, c: out('wood', *lean(o * .020 - c * .03, 1.5), .4 * (1 + o * .05 + smudge(SIZE, 51) * .24 + c * .8), .4))(streaks(SIZE, 50, 46, 1.3), scratches(SIZE, 30, 52)) }
# our own pictures: (tiles a picture, the joint's width in tiles, roughness) or a finish of PLAIN's
OURS = {'gtile': (4, .012, .17), 'stile': (2, .006, .14), 'ceil60': (2, .018, .9), 'mosaic': (12, .05, .30), 'ajtile': (2, .010, .22), 'ostile': (2, .006, .16), 'rowfloor': (4, .020, .42), 'offceil': (2, .020, .9), 'osterr': (2, .006, .20), 'ckfloor': (2, .006, .20), 'ckgreen': (8, .014, .14), 'ckcream': (8, .014, .15)}
def cells():
    """the tiled real ones: how many a picture each way, for the tiles' own lean and shade: from the relief's own joints, evenly spaced and beginning at its edge"""
    R = {}
    for p in sorted(glob.glob(TX + '*_nor_gl.jpg')):
        a = np.abs(load(p, mode='RGB') * 2 - 1); r = []
        for ax, c in ((0, 0), (1, 1)):
            v = a[..., c].mean(ax); v = v / np.median(v); ix = np.where(v > 2.0)[0]; g = []
            for i in ix:
                if g and i - g[-1][-1] <= 6: g[-1].append(i)
                else: g.append([i])
            m = [float(np.mean(x)) for x in g]; n = len(m) - (1 if m and m[0] < 9 and m[-1] > SIZE - 9 else 0); ok = n >= 2 and m and (m[0] < 9 or m[-1] > SIZE - 9) and all(abs(((x + 4) % (SIZE / n)) - 4) < 8 or abs(((x + 4) % (SIZE / n)) - 4 - SIZE / n) < 8 for x in m); r.append(n if ok else 0)
        if all(r): R[key(p.replace('_nor_gl', ''))] = r
    return R
if __name__ == '__main__':
    O = json.load(open(J)) if os.path.exists(J) else {}; want = sys.argv[1:]; B = O.setdefault('base', {}); O['cells'] = {**{k: [v[0], v[0]] for k, v in OURS.items() if k not in ('ceil60', 'offceil')}, **cells()}
    jobs = {**{k: f for k, f in PLAIN.items()}, **{k: (lambda k=k, v=v: tiled(k, v[0], v[1], v[2], seed=len(k) * 7)) for k, v in OURS.items()}}
    for p in sorted(glob.glob(TX + '*_nor_gl.jpg')): s = os.path.basename(p)[:-11]; jobs[key(s)] = lambda s=s: real(s, TX, key(s))
    for p in sorted(glob.glob(T2 + '*_nor_gl_1k.jpg')): s = os.path.basename(p)[:-14]; jobs[key(s) + '1k'] = lambda s=s: real(s, T2, key(s) + '1k')
    for k, f in jobs.items():
        if want and k not in want or not want and os.path.exists(AS + 'ph_sf' + k + '.webp'): continue
        B[k] = f(); print(k, B[k], os.path.getsize(AS + 'ph_sf' + k + '.webp') // 1024, 'KB', flush=True)
    json.dump(O, open(J, 'w'), indent=0, sort_keys=True); print('cells', O['cells'])
