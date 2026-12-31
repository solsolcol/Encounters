#!/usr/bin/env python3
"""glowfilm.py · THE GLOW OF A LAMP THAT BURNS INSIDE A THING (31 Dec 2026, Chad's R386). The light of a place was followed as light goes: a lamp he hung inside or behind something, a picture over an altar lit from behind, a lantern of paper, never got out of it. In his game lamps go through things, and it was that glow he looked at: the red wall round the altar of the bedroom stood brown and dark. Here such a lamp's own light, as his game sums it, is laid on the flat things round it once, by its share; its colour is the lamp's own as it burns (index.mjs, plHu).
   Each is done once: what a sheet was made into is written down (glowfilm.json: its sha1), and a sheet that is that already is left alone.      python: /home/user/mpenv/bin/python tools/place/glowfilm.py"""
import os, sys, json, gzip, glob, hashlib, numpy as np
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); A = R + '/assets'; DONE = R + '/tools/place/glowfilm.json'
# chapter_place: [(the lamp's number in the place's list, its reach and falling off as the chapter has them, how much of it), ..]
GLOW = {'ch2_0': [(3, 4., 1.7, .85)]}
sha = lambda f: hashlib.sha1(open(f, 'rb').read()).hexdigest(); done = json.load(open(DONE)) if os.path.exists(DONE) else {}
for key, L in GLOW.items():
    ch, n = key.split('_'); S = json.loads(gzip.open(f'{A}/fine_{ch}.bin').read())[n]; F = S['film']; H = F.get('hours') or [F]
    for h, hr in enumerate(H):
        fn = f'{A}/film_{ch}_{n}' + (f'_{h}' if h else '') + '.webp'
        if not os.path.exists(fn): continue
        if done.get(os.path.basename(fn)) == sha(fn): print(os.path.basename(fn), 'is done already'); continue
        im = np.array(Image.open(fn).convert('RGBA')); top = hr['top'] ** 2; m = 0
        for t in S['things']:
            for f in t['f']:
                x, y, w, hh = (int(v) for v in f[12:16]); o, a, nn = (np.array(f[i:i + 3], float) for i in (0, 3, 6)); b = np.cross(nn, a); ys, xs = np.mgrid[0:hh, 0:w]; P = o + ((xs - 1.5) / f[11])[..., None] * a + ((ys - 1.5) / f[11])[..., None] * b; E = np.zeros((hh, w))
                for j, cut, dec, k in L:
                    q = F['own'][j]; v = np.array(q['p']) - P; d = np.linalg.norm(v, axis=2); nl = np.clip((v @ nn) / np.maximum(d, 1e-3), 0, 1); E += k * sum(q['c']) * (hr['r'][j] if hr.get('r') else 1) * nl / np.maximum(d ** dec, .01) * np.clip(1 - (d / cut) ** 4, 0, 1) ** 2
                if E.max() < .02: continue
                g = im[y:y + hh, x:x + w, 0].astype(float) / 255; im[y:y + hh, x:x + w, 0] = np.clip(np.sqrt(np.clip(g * g + E / top, 0, 1)) * 255 + .5, 0, 255).astype(np.uint8); m += 1
        Image.fromarray(im, 'RGBA').save(fn, lossless=True, quality=70, method=4, exact=True); done[os.path.basename(fn)] = sha(fn); print(os.path.basename(fn), m, 'pieces have the glow of', len(L), 'lamp')
json.dump(done, open(DONE, 'w'), indent=0)
