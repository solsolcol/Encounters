#!/usr/bin/env python3
"""v33.0: A BODY'S CLOTHES PAINTED ANOTHER COLOUR, THEIR FOLDS KEPT (episode 5 chapter 5's night clerk: e4devg's white polo
with its orange collar and cuffs, and his white trousers, made the hotel's uniform: a dark navy polo with a muted gold
collar and cuffs, charcoal trousers). Only texels inside a group of the mask (tools/uvmask.mjs: grey 255 the first group,
254 the next) AND of the colour asked are changed, each by how much it is that colour (a seam's mixed texel half), each
taking the new colour at its own brightness against the cloth's middle brightness, so every fold, crease and shadow the
generator painted stays where it was. Skin, hair, eyes and everything outside the mask are the input's own bytes.

  python3 -I tools/recloth.py <sheet> <mask.pgm> <out.webp|png> --group 1 white=#1f2a44 orange=#a8843c [thin=2] [fleck=N] --group 2 white=#2a2a2e

A colour word is one of: white (bright, saturation under 0.22 wholly, none past 0.28: the generator paints a cloth's
seam texels a pale skin tone, 0.16 to 0.20, which a softer ramp left half changed, mauve on navy), orange (a strong orange to yellow-orange), any (the whole
group), and `blend=<white>,<orange>`: the texels where a white cloth met an orange trim (a seam's mixed texels, within
3 texels of a strong orange, as bright as the cloth: skin there is darker), each split between the two new colours by
how orange it was, so no pale or orange fringe is left between them. `thin=N` in a group: texels of that group
left unchanged in a sliver at most 2N+1 texels across, between texels it changed (paint of another colour along a
cloth's edge, invisible on the old colour: a skin tone under the e4devg's collar), take the new colour of the cloth
round them at their own brightness. `fleck=N` in a group: the old white left in a crease or under a collar (an island
of at most N texels still pale, saturation under 0.28 and brightness over 0.45, nine tenths of its border the group's new
cloth) takes, texel by texel, the colour of the nearest texel of that cloth. The orange rule touches only a strong orange (saturation over 0.7): a chin's
saturated skin in shadow is 0.5. Prints, a group and a colour at a time, how many texels changed and the brightness taken as the cloth's middle."""
import sys
import numpy as np
from PIL import Image


def hexrgb(h):
    h = h.lstrip('#')
    return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float32) / 255.0


def main(a):
    if len(a) < 5 or '--group' not in a:
        print(__doc__)
        return 2
    src, mpath, out = a[0], a[1], a[2]
    rules, cur = {}, None
    for t in a[3:]:
        if t == '--group':
            cur = None
            continue
        if cur is None:
            cur = int(t)
            rules[cur] = []
            continue
        if t.startswith('thin') or t.startswith('fleck'):
            continue
        k, v = t.split('=')
        rules[cur].append((k, tuple(hexrgb(x) for x in v.split(',')) if k == 'blend' else hexrgb(v)))
    img = Image.open(src).convert('RGBA')
    rgba = np.asarray(img).astype(np.float32) / 255.0
    rgb, alpha = rgba[..., :3], rgba[..., 3:]
    mask = np.asarray(Image.open(mpath))
    if mask.shape != rgb.shape[:2]:
        print('refused: the mask is', mask.shape, 'the sheet', rgb.shape[:2])
        return 1
    V = rgb.max(-1)
    mn = rgb.min(-1)
    S = np.where(V > 1e-4, (V - mn) / np.maximum(V, 1e-4), 0)
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    d = np.maximum(V - mn, 1e-4)
    hue = np.where(V == r, ((g - b) / d) % 6, np.where(V == g, (b - r) / d + 2, (r - g) / d + 4)) * 60.0
    outrgb = rgb.copy()
    thin = {}
    fleck = {}
    cur2 = None
    toks = a[3:]
    for i, t in enumerate(toks):
        if t == '--group':
            cur2 = int(toks[i + 1])
        if t.startswith('thin=') and cur2 is not None:
            thin[cur2] = int(t.split('=')[1])
        if t.startswith('fleck=') and cur2 is not None:
            fleck[cur2] = int(t.split('=')[1])
    changed_all = np.zeros(V.shape, bool)
    for grp, lst in rules.items():
        inside = mask == (256 - grp)
        before = outrgb.copy()
        for word, col in lst:
            if word == 'blend':
                cw, co = col
                strong = (S > 0.6) & (np.abs(hue - 28) < 20) & (V > 0.5)
                near = strong.copy()
                for _ in range(3):
                    n2 = near.copy()
                    n2[1:, :] |= near[:-1, :]; n2[:-1, :] |= near[1:, :]; n2[:, 1:] |= near[:, :-1]; n2[:, :-1] |= near[:, 1:]
                    near = n2
                f = np.clip(S / 0.9, 0, 1)
                w = (near & inside & (V > 0.93) & (np.abs(hue - 28) < 25) & (S > 0.05)).astype(np.float32)
                vref = 1.0
                shade = np.clip(V / vref, 0, 1.6)[..., None]
                new = np.clip((cw[None, None, :] * (1 - f[..., None]) + co[None, None, :] * f[..., None]) * shade, 0, 1)
                outrgb = outrgb * (1 - w[..., None]) + new * w[..., None]
                print(f'group {grp} blend: {int(w.sum())} texels where the cloth met its trim')
                continue
            if word == 'white':
                w = np.clip((0.28 - S) / 0.06, 0, 1) * np.clip((V - 0.45) / 0.2, 0, 1)
            elif word == 'orange':
                w = np.clip((S - 0.7) / 0.15, 0, 1) * np.clip((V - 0.4) / 0.2, 0, 1) * np.clip(1 - np.abs(hue - 28) / 20, 0, 1)
            elif word == 'any':
                w = np.ones_like(V)
            else:
                print('unknown colour word', word)
                return 2
            w = w * inside
            sel = w > 0.5
            if not sel.any():
                print(f'group {grp} {word}: nothing of that colour inside the group')
                continue
            vref = float(np.median(V[sel]))
            shade = np.clip(V / max(vref, 1e-3), 0, 1.6)[..., None]
            new = np.clip(col[None, None, :] * shade, 0, 1)
            outrgb = outrgb * (1 - w[..., None]) + new * w[..., None]
            print(f'group {grp} {word} -> #{"".join(f"{int(c * 255):02x}" for c in col)}: {int(sel.sum())} texels '
                  f'({100 * sel.mean():.1f} % of the sheet), the cloth\'s middle brightness {vref:.2f}')
        if grp in thin:
            from scipy import ndimage
            N = thin[grp]
            chg = (np.abs(outrgb - before).sum(-1) > 0.05) & inside
            keep = inside & ~chg
            opened = ndimage.binary_opening(keep, structure=np.ones((2 * N + 1, 2 * N + 1), bool))
            sliver = keep & ~opened & ndimage.binary_dilation(chg, structure=np.ones((3, 3), bool), iterations=N)
            # the cloth's own new colour round each sliver texel: the changed texels' colour over their brightness, averaged
            norm = np.where(chg[..., None], outrgb / np.maximum(V[..., None], 1e-3), 0)
            k = np.ones((2 * N + 3, 2 * N + 3))
            num = np.stack([ndimage.convolve(norm[..., c], k, mode='constant') for c in range(3)], -1)
            den = ndimage.convolve(chg.astype(np.float32), k, mode='constant')[..., None]
            fill = np.clip(num / np.maximum(den, 1e-6) * V[..., None], 0, 1)
            ok = sliver & (den[..., 0] > 0)
            outrgb[ok] = fill[ok]
            print(f'group {grp} thin={N}: {int(ok.sum())} texels in slivers along its edges given the cloth\'s colour')
        if grp in fleck:
            from scipy import ndimage
            Vo = outrgb.max(-1)
            So = (Vo - outrgb.min(-1)) / np.maximum(Vo, 1e-4)
            pale = inside & (Vo > 0.45) & (So < 0.28)
            half = inside & (Vo > 0.26) & (So < 0.30)
            cloth = inside & ~half & (np.abs(outrgb - before).sum(-1) > 0.05)
            lab, n = ndimage.label(half, np.ones((3, 3)))
            size, core = np.bincount(lab.ravel()), np.bincount(lab.ravel(), weights=pale.ravel())
            give = np.zeros_like(half)
            isl = 0
            for q, sl in enumerate(ndimage.find_objects(lab), 1):
                if size[q] > fleck[grp] or core[q] < 2:
                    continue
                sl = tuple(slice(max(a.start - 4, 0), a.stop + 4) for a in sl)
                it = lab[sl] == q
                ring = ndimage.binary_dilation(it, np.ones((3, 3)), iterations=2) & ~it
                if (ring & cloth[sl]).sum() < 0.9 * ring.sum():
                    continue
                give[sl] |= it
                isl += 1
            if give.any():
                ix = ndimage.distance_transform_edt(~cloth, return_distances=False, return_indices=True)
                outrgb[give] = outrgb[ix[0][give], ix[1][give]]
            print(f'group {grp} fleck={fleck[grp]}: {isl} pale flecks, {int(give.sum())} texels, given the colour of the cloth beside them')
    res = (np.concatenate([outrgb, alpha], -1) * 255 + 0.5).astype(np.uint8)
    im = Image.fromarray(res, 'RGBA')
    if not (alpha < 0.999).any():
        im = im.convert('RGB')
    tmp = out + ('.new.webp' if out.endswith('.webp') else '.new.png')
    if out.endswith('.webp'):
        im.save(tmp, 'WEBP', quality=94, method=6)
    else:
        im.save(tmp, 'PNG')
    import os
    os.replace(tmp, out)
    print('wrote', out, os.path.getsize(out), 'bytes')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
