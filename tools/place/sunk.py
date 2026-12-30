"""sunk.py [<chapter> ..] · A SUNK FACE HAS THE LIGHT OF THE FACE IT IS SUNK IN (30 Dec 2026). A panel let two centimetres into a door, a board behind its frame's edge, a tile's bed: at four centimetres a point its light was looked for in the wood beside it, and it came out black: the door of the company's office stood there as a hole. After filmpack.py and finepack.py: in every place's sheet (assets/film_<chapter>_<place>[_<hour>].webp, to the bit), each flat face that lies 4 mm to 6 cm behind another of the same thing, looks the same way and stands inside its outline, and has less than half its light, is given that light, a little less of it for being sunk. Run twice it changes nothing."""
import sys, os, json, gzip, glob, numpy as np
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))) + '/assets/'; Q = 0.88
def run(ch):
    J = json.loads(gzip.decompress(open(R + f'fine_{ch}.bin', 'rb').read())); tot = 0
    for n, P in J.items():
        if not (P or {}).get('film'): continue
        todo = []
        for t in P.get('things', []):
            F = [(np.array(f[:3]), np.array(f[3:6]), np.array(f[6:9]), f[9], f[10], f[11], *[int(v) for v in f[12:16]]) for f in t['f'] if len(f) >= 16]
            for b in F:
                if b[3] * b[4] < .01: continue
                for a in F:
                    if a is b or a[1] @ b[1] < .999 or a[2] @ b[2] < .999: continue
                    d = (a[0] - b[0]) @ a[2]
                    if not .004 <= d <= .06: continue
                    v = np.cross(a[2], a[1]); o = b[0] - a[0]; u0, v0 = o @ a[1], o @ v
                    if u0 < -.012 or v0 < -.012 or u0 + b[3] > a[3] + .012 or v0 + b[4] > a[4] + .012: continue
                    todo.append((a, b, u0, v0)); break
        if not todo: continue
        for fn in sorted(glob.glob(R + f'film_{ch}_{n}.webp') + glob.glob(R + f'film_{ch}_{n}_*.webp')):
            im = np.asarray(Image.open(fn).convert('RGBA')).copy(); k = 0; H, W = im.shape[:2]
            for a, b, u0, v0 in todo:
                ax, ay, aw, ah = a[6:10]; bx, by, bw, bh = b[6:10]
                if bw < 1 or bh < 1 or aw < 1 or ah < 1: continue
                X = np.clip(np.round((u0 + (np.arange(bw) + .5) / bw * b[3]) / a[3] * aw - .5).astype(int), 0, aw - 1); Y = np.clip(np.round((v0 + (np.arange(bh) + .5) / bh * b[4]) / a[4] * ah - .5).astype(int), 0, ah - 1)
                sa = im[np.clip(ay + Y, 0, H - 1)][:, np.clip(ax + X, 0, W - 1)].astype(np.float32); sb = im[by:by + bh, bx:bx + bw].astype(np.float32)
                if sb.shape != sa.shape: continue
                la, lb = (sa[..., 0] / 255) ** 2 * Q, (sb[..., 0] / 255) ** 2; m = lb < la * .5
                if m.mean() < .15: continue
                out = sb.copy(); out[m] = sa[m]; out[..., 0][m] = np.sqrt(la[m]) * 255; im[by:by + bh, bx:bx + bw] = np.clip(np.round(out), 0, 255).astype(np.uint8); k += 1
            if k: Image.fromarray(im, 'RGBA').save(fn, 'WEBP', lossless=True, quality=100, method=4, exact=True); tot += k
            if k: print(os.path.basename(fn), k, 'sunk faces of', len(todo), flush=True)
    return tot
if __name__ == '__main__':
    C = sys.argv[1:] or sorted(os.path.basename(f)[5:-4] for f in glob.glob(R + 'fine_*.bin')); print(sum(run(c) for c in C), 'in all')
