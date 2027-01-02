"""lay.py · the blocks' pictures (sheets.py) laid into the three sheets the game takes: assets/ph_e5blk.webp (by the sky), ph_e5blkn.webp (by their own lamps), ph_e5win.webp (eight rooms through their windows). Run: /home/user/mpenv/bin/python lay.py
Each runs on sideways with no seam (12.8 m, four bays); up and down the cells stand one over another, eight points apart, each edge carried on into the gap so that a far block never shows its neighbour's row. Prints the table the chapter reads (metres from the sheet's foot)."""
import cv2, numpy as np, json
D = '/home/user/gm/e5blk/'; A_ = '/home/user/Encounters/assets/'; W = 768; PX = W / 12.8; GAP = 8
L = lambda a: np.where(a < .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4); G = lambda a: np.where(a < .0031308, a * 12.92, 1.055 * np.maximum(a, 1e-9) ** (1 / 2.4) - .055)
def pic(n, h): a = cv2.imread(D + n + '.png').astype(np.float32) / 255; return cv2.resize(a, (W, int(round(h * PX))), interpolation=cv2.INTER_AREA)
def bands(n, y0, h):
    """of a field four storeys high only the strip y0..y0+h of each storey, one over another (the top storey first, as the picture runs)"""
    a = cv2.imread(D + n + '.png').astype(np.float32) / 255; k = a.shape[0] / 12.0; out = []
    for j in (3, 2, 1, 0): lo, hi = j * 3.0 + y0, j * 3.0 + y0 + h; r = [int(round((12.0 - hi) * k)), int(round((12.0 - lo) * k))]; ix = np.arange(r[0], r[1]) % a.shape[0]; out.append(cv2.resize(a[ix], (W, int(round(h * PX))), interpolation=cv2.INTER_AREA))
    return np.vstack(out)
def stack(cells, lin=None):
    rows, T, y = [], {}, 0
    for n, a in cells[::-1]:                                                                # (from the foot up)
        b = np.vstack([np.repeat(a[:1], GAP, 0), a, np.repeat(a[-1:], GAP, 0)]); rows.insert(0, b); T[n] = [round((y + GAP) / PX, 4), round(a.shape[0] / PX, 4)]; y += b.shape[0]
    im = np.vstack(rows); pad = -im.shape[0] % 4
    if pad: im = np.vstack([np.repeat(im[:1], pad, 0), im]); y += pad
    return im, T, round(im.shape[0] / PX, 4)
day, TD, HD = stack([('corr', pic('corr', 12)), ('cond', pic('cond', 12)), ('face', pic('face', 12)), ('para', bands('para', -.15, 1.2)), ('rail', bands('rail', -.2, 1.3)), ('ceil', pic('ceil', 1.35)), ('plain', pic('plain', 12))])
n1 = L(pic('corr_n', 12)); n2 = L(pic('cond_n', 12)); n3 = L(pic('ceil_n', 1.35)); k1 = .62 / np.percentile(n1, 97); n1 = np.clip(n1 * k1, 0, 1); n2 = np.clip(n2 * .62 / max(1e-4, np.percentile(n2, 99)), 0, 1); n3 = np.clip(n3 * k1, 0, 1)
night, TN, HN = stack([('corr', G(n1)), ('cond', G(n2)), ('ceil', G(n3))])
R = []
for k in range(8):
    a = L(cv2.imread(D + 'room%d.png' % k).astype(np.float32) / 255); a = np.clip(a * .80 / np.percentile(a.max(2), 90), 0, None); a = a / (1 + np.maximum(a - .8, 0)); R.append(cv2.resize(G(np.clip(a, 0, 1)).astype(np.float32), (256, 192), interpolation=cv2.INTER_AREA))
win = np.vstack([np.hstack(R[4:]), np.hstack(R[:4])])
for n, a, q in (('ph_e5blk', day, 84), ('ph_e5blkn', night, 82), ('ph_e5win', win, 86)): cv2.imwrite(A_ + n + '.webp', (np.clip(a, 0, 1) * 255).round().astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, q]); import os; print(n, a.shape, os.path.getsize(A_ + n + '.webp') // 1024, 'KB')
import subprocess, time; subprocess.run(['node', 'tools/stage/laid.mjs', 'take', 'e5blk-' + time.strftime('%d%H%M%S', time.gmtime()), 'ph_e5blk.webp', 'ph_e5blkn.webp', 'ph_e5win.webp'], cwd='/home/user/Encounters', check=True)      # (these three came from one run, and are these files)
print('const BLKSHEET = ' + json.dumps({'w': 12.8, 'h': HD, 'hn': HN, **{k: v[0] for k, v in TD.items()}, **{k + 'N': v[0] for k, v in TN.items()}}).replace('"', '') + ';')
