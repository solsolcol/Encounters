"""v33.0: A MARK ON A PERSON'S PAINT MENDED WHERE A PICTURE SHOWS IT (episode 5 chapter 5's Cheryl: her face gate's four
mends, masters/v33.0/people/RECORD.md). The face gate finds a mark by eye in a picture; tools/probes/uvpass.mjs takes the
same picture with every pixel's place on the sheet; this finds the texels under a box drawn round the mark in that
picture and mends only the ones that ARE the mark (darker, or paler, than the paint round them by `thr` of the full
range), from the paint round them: a smooth fill, then the paint's own grain laid back from just beside the mark, faded
in at the edge. Nothing outside the boxes is touched; every box's count of texels changed is printed.

  python3 -I tools/paintmend.py <sheet in> <uv dir> <name> <spec.json> <sheet out>

spec.json: [{"view": "front", "box": [x0, y0, x1, y1], "kind": "dark" | "pale", "thr": 0.08, "note": "..."}, ...]
(and where a mark is wide and faint: "med" the median's size in texels, "grow" how far the found mark is widened, "core"
how much of the fill takes its middle, 0.85 when absent)
(box in the 1200 x 1500 picture's pixels: <uv dir>/<name>-head-<view>-paint.png shows it). The sheet out is written
beside and renamed into place (a hard-linked copy elsewhere is never changed: docs/LEARNINGS.md)."""
import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage

Image.MAX_IMAGE_PIXELS = None
src, uvdir, name, specf, dst = sys.argv[1:6]
WHAT = os.environ.get('WHAT', 'head')
sheet = np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
H, W, _ = sheet.shape
spec = json.load(open(specf))
out = sheet.copy()
lum = lambda a: a[..., 0] * 0.299 + a[..., 1] * 0.587 + a[..., 2] * 0.114
views = {}

def view(v):
    if v not in views:
        u = np.asarray(Image.open(os.path.join(uvdir, f'{name}-{WHAT}-{v}-u.png')).convert('RGB')).astype(np.int64)
        w = np.asarray(Image.open(os.path.join(uvdir, f'{name}-{WHAT}-{v}-v.png')).convert('RGB')).astype(np.int64)
        views[v] = (u, w)
    return views[v]

total = 0
for e in spec:
    u, w = view(e['view'])
    x0, y0, x1, y1 = e['box']
    U, V = u[y0:y1, x0:x1], w[y0:y1, x0:x1]
    on = (U[..., 2] > 200) & (V[..., 2] > 200)
    if not on.any():
        print('  nothing of the model under', e.get('note', e['box'])); continue
    tu = (U[..., 0] * 256 + U[..., 1]) / 65535.0 * W
    tv = (V[..., 0] * 256 + V[..., 1]) / 65535.0 * H
    # texels a picture pixel spans (from neighbours on the model): the gaps between hit texels closed by that much
    du = np.abs(np.diff(tu, axis=1))[on[:, 1:] & on[:, :-1]]
    dv = np.abs(np.diff(tv, axis=0))[on[1:, :] & on[:-1, :]]
    step = float(np.median(np.concatenate([du[du < 64], dv[dv < 64]]))) if (du.size + dv.size) else 1.0
    GX = np.clip(tu[on].astype(int), 0, W - 1); GY = np.clip(tv[on].astype(int), 0, H - 1)
    # a box drawn over a seam of the sheet covers two or more islands: each group of texels mended on its own
    cell = np.zeros((H // 32 + 1, W // 32 + 1), bool); cell[GY // 32, GX // 32] = True
    lab, nlab = ndimage.label(cell, structure=np.ones((3, 3)))
    own = lab[GY // 32, GX // 32]
    for li in range(1, nlab + 1):
      gx, gy = GX[own == li], GY[own == li]
      if gx.size < 3: continue
      bx0, bx1, by0, by1 = max(0, gx.min() - 64), min(W, gx.max() + 65), max(0, gy.min() - 64), min(H, gy.max() + 65)
      reg = np.zeros((by1 - by0, bx1 - bx0), bool); reg[gy - by0, gx - bx0] = True
      rad = int(np.ceil(step)) + 1
      reg = ndimage.binary_closing(ndimage.binary_dilation(reg, iterations=rad), iterations=rad)
      crop = out[by0:by1, bx0:bx1]
      L = lum(crop)
      ref = ndimage.median_filter(L, size=int(e.get('med', 0)) or max(9, int(6 * step) | 1))
      thr = float(e.get('thr', 0.08)) * 255.0
      if e['kind'] == 'glass':
          # GLASS PAINTED PALE (a generated car's windows): the pale, colourless texels under the box darkened to a night's
          # glass, their own light and shade kept (k of the paint and a dark blue-grey under it); nothing else changes
          mx, mn = crop.max(-1), crop.min(-1); sat = (mx - mn) / np.maximum(mx, 1)
          gl = reg & (sat < float(e.get('sat', 0.16))) & (L > float(e.get('lmin', 0.42)) * 255)
          gl = ndimage.binary_opening(gl, iterations=1)
          n = int(gl.sum())
          if not n:
              print('  no pale glass under', e.get('note', e['box'])); continue
          k, tint = float(e.get('k', 0.2)), np.array(e.get('tint', [22, 26, 32]), np.float32)
          dark = crop * k + tint
          soft = ndimage.gaussian_filter(gl.astype(np.float32), 0.7)[..., None]
          soft = np.maximum(soft, gl[..., None].astype(np.float32))
          out[by0:by1, bx0:bx1] = crop * (1 - soft) + dark * soft
          total += n
          print(f"  {e.get('note', e['box'])}: {n} texels of pale glass darkened (sheet box {bx0},{by0}..{bx1},{by1})")
          continue
      mark = reg & ((L < ref - thr) if e['kind'] == 'dark' else (L > ref + thr))
      mark = ndimage.binary_dilation(mark, iterations=int(e.get('grow', 0)) or max(1, int(round(step * 0.6))))
      mark &= ndimage.binary_dilation(reg, iterations=1)
      n = int(mark.sum())
      if not n:
          print('  no texel there differs by', e.get('thr', 0.08), e.get('note', e['box'])); continue
      known = (~mark).astype(np.float32)
      fill = crop.copy()
      left = mark.copy()
      for sg in (1.5, 3, 6, 12, 24):
          num = np.stack([ndimage.gaussian_filter(crop[..., c] * known, sg) for c in range(3)], -1)
          den = ndimage.gaussian_filter(known, sg)[..., None]
          ok = left & (den[..., 0] > 0.25)
          fill[ok] = (num / np.maximum(den, 1e-6))[ok]
          left &= ~ok
          if not left.any(): break
      # the paint's own grain, from just beside the mark (shifted by the mark's size, where that is not mark)
      hp = crop - np.stack([ndimage.gaussian_filter(crop[..., c], 2.0) for c in range(3)], -1)
      ys, xs = np.nonzero(mark); sh = int(max(np.ptp(ys), np.ptp(xs)) + 4)
      grain = np.zeros_like(crop)
      for dy, dx in ((0, sh), (sh, 0), (0, -sh), (-sh, 0)):
          g = np.roll(np.roll(hp, dy, 0), dx, 1); src_ok = np.roll(np.roll(~mark, dy, 0), dx, 1)
          take = mark & src_ok & (grain.sum(-1) == 0)
          grain[take] = g[take]
      fill[mark] = np.clip(fill[mark] + grain[mark] * 0.9, 0, 255)
      soft = ndimage.gaussian_filter(mark.astype(np.float32), 0.8)[..., None]
      soft = np.maximum(soft, mark[..., None].astype(np.float32) * float(e.get('core', 0.85)))
      out[by0:by1, bx0:bx1] = crop * (1 - soft) + fill * soft
      total += n
      print(f"  {e.get('note', e['box'])}: {n} texels mended (a picture pixel ~{step:.1f} texels; sheet box {bx0},{by0}..{bx1},{by1})")
img = Image.fromarray(np.clip(out + 0.5, 0, 255).astype(np.uint8))
tmp = dst + '.new' + os.path.splitext(dst)[1]
if dst.lower().endswith(('.jpg', '.jpeg')): img.save(tmp, quality=95, subsampling=0)
else: img.save(tmp)
os.replace(tmp, dst)
print('wrote', dst, total, 'texels mended in all')
