"""filmpack.py <folder of take.mjs> <chapter> [place ...]: HIS PLACE'S LIGHT LAID TOGETHER AND PACKED FOR THE ENGINE (Chad's R341 to R348). filmroom.py worked out in Blender what each thing that gives light there gives by itself (<n>.film.npz: the sky, what is drawn giving light, each of his own lamps); here they are laid together as a room really is lit: BY WHAT CAN BE SEEN GIVING LIGHT THERE, not from everywhere at once.
   WHAT GIVES HOW MUCH: a lamp of his that hangs where a tube, a bulb, a sign is drawn was standing in for it: the tube gives that light now, as long and as soft as it is, and the lamp hardly any; a lamp with nothing drawn near it stays as he set it; the sky as strong as he set the even light, only where it can come in; the even light that came through every wall is gone but for a twentieth. The first try fitted the layers to his flat picture and came out as flat
   as before (29 Dec 2026: the cookhouse).  HOW BRIGHT: as a camera would be set: a middle grey near the lens stands about as bright as it stood in his picture where that was dark, less where that was burnt (a floor whose speckle had gone white). Through the film's curve (src/place/curve.mjs).  HIS OWN WORD, or mine after looking, goes before all of it: tools/place/lamps.json "<chapter>": {"film": {"<n>": {"drawn": 1.4, "L0": 0.8, "sky": 1, "even": 0.1, "bright": 1.1}}}.
     Written: <OUT: assets>/film_<chapter>_<n>.webp (the light on the flat things' sheet, its square root), film_<chapter>.bin (the grid in the air), and in <folder>/fine.json what the engine needs: then finepack.py <folder> <chapter>
     /home/user/bpyenv/bin/python tools/stage/filmpack.py /tmp/film/e2c2 e2c2"""
import sys, os, json, math, gzip, struct, runpy, numpy as np; D, CH = sys.argv[1:3]; WANT = sys.argv[3:]; R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); OUT = os.environ.get('OUT') or R + '/assets'; J = json.load(open(f'{D}/fine.json')); PLAN = (json.load(open(f'{R}/tools/place/lamps.json')).get(CH) or {}).get('film') or {}; sys.path.insert(0, os.path.join(R, 'tools/stage')); from kit import clean; from PIL import Image; from scipy.ndimage import gaussian_filter; A = np.array
lum = lambda v: v @ A([.2126, .7152, .0722]); enc = lambda v: np.where(v <= .0031308, v * 12.92, 1.055 * np.maximum(v, 1e-9) ** (1 / 2.4) - .055)
def his(c): x = c * 1.42 / .6; return enc(np.clip((x * (x + .0245786) - .000090537) / (x * (.983729 * x + .4329510) + .238081), 0, 1))
def film(c): x = np.clip(((np.log2(np.maximum(c, 1e-10)) + 2.473931) * 1.2 - 2.473931 + 12.47393) / 16.499999, 0, 1); return enc(np.clip(15.5 * x ** 6 - 40.14 * x ** 5 + 31.96 * x ** 4 - 6.868 * x ** 3 + .4298 * x ** 2 + .1191 * x - .00232, 0, 1) ** 2.2)
def wanted(d): return np.where(d < .2, d + .015 * (1 - d / .2), .2 + (d - .2) * .7)
airs, blob = [], b''; GDS = json.load(open(f'{R}/tools/place/gaffer/{CH}.json')) if os.path.exists(f'{R}/tools/place/gaffer/{CH}.json') and not os.environ.get('NOGAFFER') else {}
hexl = lambda h: A([(lambda v: v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4)(int(h[i:i + 2], 16) / 255) for i in (1, 3, 5)]); tone1 = lambda h: hexl(h) / max(.05, float(lum(hexl(h))))
for n in sorted(J, key=int):
    if (WANT and n not in WANT) or not os.path.exists(f'{D}/{n}.film.npz'): continue
    keep = sys.argv; sys.argv = ['x', D, n]; G = runpy.run_path(f'{R}/tools/stage/filmroom.py', run_name='x'); sys.argv = keep; W, H, CF, CI, LV, T, even, eyes, three, sky, gnd, WAY = (G[k] for k in ('W', 'H', 'CF', 'CI', 'LV', 'T', 'even', 'eyes', 'three', 'sky', 'gnd', 'WAY')); F = np.load(f'{D}/{n}.film.npz'); names = [k.split('|')[0] for k in F.files if k.endswith('|air')]; SHEET = any(k.endswith('|sheet') for k in F.files); full = np.zeros((H, W), bool)
    # (a place made whole as a model brought its light with it, or none of it is flat: no sheet; but whoever stands there, and every loose thing, takes this light from the air)
    if not J[n]: J[n] = {'w': 0, 'h': 0, 'own': 0, 'things': [], 'film': {'he': [round(float(v), 4) for v in even], 'own': [{'k': int(l[0]), 'p': [round(float(v), 3) for v in l[1:4]], 'd': [round(float(v), 3) for v in l[4:7]], 'c': [round(float(v), 4) for v in l[7:10]], 's': 1} for l in LV]}}
    for x, y, w, h in CI: full[y + 2:y + h - 2, x + 2:x + w - 2] = True
    A14 = A([1 / 15] * 6 + [3 / 40] * 8); L = {k: np.where(full[..., None], F[k + '|sheet'].astype(np.float32), 0) for k in names} if SHEET else {k: .5 * (F[k + '|air'].astype(np.float32) * A14[None, :, None]).sum(1) + .5 * F[k + '|air'][:, 2].astype(np.float32) for k in names}; vis = (np.fromfile(f'{D}/{n}.fout', np.uint8).reshape(H, W, 4)[..., 2] / 255.0) if os.path.exists(f'{D}/{n}.fout') else np.ones((H, W)); ao = (np.fromfile(f'{D}/{n}.fout', np.uint8).reshape(H, W, 4)[..., 3:] / 255.0) if os.path.exists(f'{D}/{n}.fout') else np.ones((H, W, 1))
    # points of every face, the nearer to where he looks from the more they count
    PT, NR, YX, WT = [], [], [], []
    for c, (x, y, w, h) in zip(CF, CI):
        k = max(1, int(math.sqrt((w - 4) * (h - 4)) // 14)); ys, xs = np.mgrid[y + 2:y + h - 2:k, x + 2:x + w - 2:k]; ys, xs = ys.ravel(), xs.ravel(); a = (xs - x - 1.5) / c[14]; b = (ys - y - 1.5) / c[14]; P = c[0:3] + a[:, None] * c[3:6] + b[:, None] * c[6:9]; PT.append(P); NR.append(np.repeat(c[9:12][None], len(P), 0)); YX.append(np.stack([ys, xs], 1)); d = np.min(((P[:, None] - eyes[None, ::max(1, len(eyes) // 60)]) ** 2).sum(2), 1); WT.append(k * k / c[14] ** 2 / (1 + d * .06))
    if SHEET: PT, NR, YX, WT = map(np.concatenate, (PT, NR, YX, WT)); at = lambda a: a[YX[:, 0], YX[:, 1]]
    else:                                                                                           # (no face to measure on: the air round the lens, as something that looks up takes it)
        nx, ny, nz = (int(v) for v in F['n3']); G3 = np.stack(np.meshgrid(np.arange(nx), np.arange(ny), np.arange(nz), indexing='ij'), -1).transpose(2, 1, 0, 3).reshape(-1, 3); PT = F['lo'] + (G3 + .5) * float(F['c3']); d = np.min(((PT[:, None].astype(np.float32) - eyes[None, ::max(1, len(eyes) // 40)].astype(np.float32)) ** 2).sum(2), 1); IX = np.nonzero((F['ins'] <= 3) & (d < 200))[0]; IX = IX[::max(1, len(IX) // 4000)]; PT = PT[IX]; NR = np.tile(A([[0., 1, 0]]), (len(IX), 1)); WT = 1 / (1 + d[IX] * .06); at = lambda a: a[IX]; vis = np.ones(len(F['ins'])); ao = np.ones((len(F['ins']), 1))
    av = lambda v: float(np.average(v, weights=WT)); ky = (.5 + .5 * NR[:, 1])[:, None]; ev = even[3:6] * (1 - ky) + even[0:3] * ky; own = [three(l, PT, NR) for l in LV]; y0 = lum(ev + sum(own, np.zeros_like(ev))); m = {k: av(lum(at(L[k]))) for k in names}; p = [av(lum(o)) for o in own]
    # which of his lamps hang where something is drawn that gives light
    em = T[:, 13:16].sum(1) > 0; ce = T[em][:, :9].reshape(-1, 3, 3).mean(1) if em.any() else np.zeros((0, 3)); near = [len(ce) > 0 and l[0] != 0 and float(np.sqrt(((ce - l[1:4]) ** 2).sum(1).min())) < 1.5 for l in LV]; comp = sum(p[i] for i in range(len(LV)) if near[i]); P_ = PLAN.get(str(n), {}); wt = {}
    for k in names: wt[k] = 1.0 if k == 'sky' else (float(np.clip(.6 * comp / max(m[k], 1e-4), .4, 12)) if comp > 0 else 1.0) if k == 'drawn' else float(np.mean([.5 if near[int(i)] and m.get('drawn', 0) > 0 else 1.0 for i in k[1:].split('+')]))
    wt = {k: float(P_.get(k, v)) for k, v in wt.items()}; up = np.zeros((H, W, 1), np.float32) if SHEET else .75; on = np.zeros((H, W), bool)
    for c, (x, y, ww, hh) in zip(CF, CI): up[y:y + hh, x:x + ww] = .5 + .5 * c[10]; on[y:y + hh, x:x + ww] = True
    # THE HOURS OF A PLACE: a chapter may look at one room by day and again with its lamps out (hours.json: how strong each lamp and the even light were in each film). Films whose light is much alike are one hour; each hour has its own light, its own exposure
    HR = (json.load(open(f'{D}/hours.json')) if os.path.exists(f'{D}/hours.json') else {}).get(str(n)); c0 = A([max(1e-6, float(lum(l[7:10]))) for l in LV]); h0 = max(1e-6, float(lum(A(J[n]['film']['he'][:3])))); base = [float(v) for v in ([h0] + list(c0))]; lay = {k: m[k] * wt[k] for k in names}
    def ratios(e, r): return {k: e if k == 'sky' else (float(sum(p[i] * r[i] for i in range(len(LV)) if near[i]) / comp) if comp > 0 else 1.0) if k == 'drawn' else float(np.mean([r[int(i)] for i in k[1:].split('+')])) for k in names}
    # (told apart look by look, not film by film: he turns the light down as the lens steps from a lit corridor into a dark bedroom, and back. How bright his picture stood and what of it came from which lamp; what lasts under three seconds is a flicker, which the engine follows by itself. Each hour is set by where the lens is in it)
    def far2(E9): return 1 / (1 + np.min(((PT[:, None] - E9[None, ::max(1, len(E9) // 40)]) ** 2).sum(2), 1) * .06)
    AR = WT / far2(eyes); LK = (HR or {}).get('looks') or []; states = []
    for q in LK: e = min(8.0, (q[2] + .01) / (h0 + .01)); r = [min(8.0, v / c0[i]) for i, v in enumerate(q[3:3 + len(LV)])]; states.append((q[0], e, r, q[3 + len(LV):], np.array([av(lum(ev)) * e] + [p[i] * r[i] for i in range(len(LV))])))
    groups = []
    for fm, e, r, xyz, v in states:
        g9 = min(groups, key=lambda q: np.abs(q['v'] - v).sum() / max(1e-6, max(q['v'].sum(), v.sum())), default=None)
        if g9 is not None and np.abs(g9['v'] - v).sum() < .36 * max(g9['v'].sum(), v.sum()): g9['f'].append(fm); g9['x'].append(xyz); g9['e_'].append(e); g9['r_'].append(r); g9['n'] += 1
        else: groups.append({'v': v, 'f': [fm], 'x': [xyz], 'e_': [e], 'r_': [r], 'n': 1})
    groups = sorted(groups, key=lambda q: -q['n']); groups = [q for q in groups if q['n'] >= 3 or q is groups[0]][:4] or [{'f': [], 'n': 1, 'x': eyes.tolist(), 'e_': [1.0], 'r_': [[1.0] * len(LV)]}]
    for q in groups: q['e'] = float(np.median(q['e_'])); q['r'] = [float(v) for v in np.median(np.array(q['r_']).reshape(len(q['r_']), -1), 0)]; q['f'] = sorted(set(q['f']), key=q['f'].index)
    # (`live`: a small lamp nearer to the ground than the cells this light is kept in are wide: his red lamp in the forest, 35 cm up, in cells of 73: it was gone. It burns live, as his does, and nothing of it is kept here)
    for q in groups:
        for j in P_.get('live') or []: q['r'][j] = 0.0
    hours = []; WT0, eyes0 = WT, eyes; HIS9 = []
    # A SCENE LIT AS A FILM IS (Chad's R358, R359, 30 Dec 2026: "Cant you add more atmsopheric lighting to elevate the look? Like a wong kar wai movie"; tools/place/gaffer/, src/place/gaffer.mjs): an hour of the place that has a lighting design takes that and nothing of what stands above: its lamps' own light, and as much as it says (`base`: how much, and in which colour)
    # of the sky, of what is drawn giving light, of his lamps, of his sun. Not measured against how bright his picture was: 1 stands as `mid` on a grey card. A group's strength (`x`) and colour may be changed there without Blender working it out again
    def within(P, bx): d = np.minimum(np.minimum(P[..., 0] - bx[0], bx[2] - P[..., 0]), np.minimum(P[..., 2] - bx[1], bx[3] - P[..., 2])); t = np.clip(d / .8 + .5, 0, 1); return t * t * (3 - 2 * t)
    def designed(gd, gz, wt9, rr9):
        # (only a design with a fixture that is seen, or a light all its own, needs what Blender gathered of its lamps: gaffer.sh)
        need9 = bool(gd.get('free')) or any(q.get('see', 'none') != 'none' for q in gd['lamps']); Q9 = np.load(gz) if need9 and os.path.exists(gz) else {'groups': [], 'cs': []}
        if need9 and not os.path.exists(gz): print(CH, gz, 'NOT GATHERED (gaffer.sh): its lamps give nothing')
        if len(Q9['groups']) and SHEET and Q9[f"G{Q9['groups'][0]}|sheet"].shape[:2] != (H, W): print(CH, gz, 'IS OF ANOTHER SHEET: gather it again (gaffer.sh)'); Q9 = {'groups': [], 'cs': []}
        P9 = gd.get('parts') or {}
        if not P9: return one(gd, Q9, wt9, rr9)
        # SEVERAL SCENES IN ONE PLACE (`parts`: a box on the ground, [x0, z0, x1, z1], and a design of its own; 30 Dec: the amulet shop, the medium's temple 250 metres off and the night street before it were one place with one light): each told its own strength by what is seen in it, laid where it stands
        ms = {k: within(PT, q['box']) for k, q in P9.items()}; E, V, g, pp = one(gd, Q9, wt9 * np.clip(1 - sum(ms.values()), 0, 1) + 1e-9, rr9); n9 = [int(v) for v in F['n3']]; CP = F['lo'] + (np.stack(np.meshgrid(*[np.arange(v) for v in n9], indexing='ij'), -1).transpose(2, 1, 0, 3).reshape(-1, 3) + .5) * float(F['c3'])
        for k, q in P9.items():
            e2, v2, g2, _ = one({**q, 'lamps': gd['lamps']}, Q9, wt9 * ms[k] + 1e-9, rr9); q['G'] = round(g2, 4)
            if SHEET:
                m2 = np.zeros((H, W, 1), np.float32)
                for c, (x, y, w, h) in zip(CF, CI): ys, xs = np.mgrid[y:y + h, x:x + w]; m2[y:y + h, x:x + w, 0] = within(c[0:3] + ((xs - x - 1.5) / c[14])[..., None] * c[3:6] + ((ys - y - 1.5) / c[14])[..., None] * c[6:9], q['box'])
                E = E * (1 - m2) + e2 * m2
            mv = within(CP, q['box'])[:, None, None]; V = V * (1 - mv) + v2 * mv
        return E, V, g, pp
    def one(gd, Q9, wt9, rr9):
        # NO LIGHT WITHOUT A LAMP ONE CAN SEE (Chad's R361, 30 Dec 2026, of ovals of light on two bare walls: "The lights you add just appear out of nowhere like this"; R362: "I dont know how this totally slipped past your review"). 844 of the designs' 859 lamps were spots hung in the air with nothing to be seen (`see`: none). None of them lights a wall, a floor or a
        # thing any more, in any place: a room's light is his own lamps', his sun's, his sky's and what is drawn giving light (a tube, a cove, a window, a screen), each followed ray by ray at its own strength. A lamp of a design lights a room only if its fixture stands there. (People keep the lit side the design gives them.) Only a scene with a light all its own (`free`) keeps its base as designed
        seen9 = {q['g']: q.get('see', 'none') != 'none' for q in gd['lamps']}
        LS = [str(g) for g in Q9['groups']]; now9 = {q['g']: q['c'] for q in gd['lamps']}; X = gd.get('x', {}); k9 = {g: (tone1(now9.get(g, c)) / np.maximum(tone1(str(c)), 1e-3)).astype(np.float32) * float(X.get(g.split('@')[0], 1)) * (1 if seen9.get(g) else 0) for g, c in zip(LS, Q9['cs'])}; cut9 = {g: float((gd.get('spill') or {}).get(g.split('@')[0], {'key': .3, 'rim': .4, 'thing': .3}.get(g.split('@')[0], 1))) for g in LS}; cutA = {g: {'key': .22, 'rim': .12}.get(g.split('@')[0], 1) for g in LS};      # (a face's own lamp is flagged off the wall behind it, as on a set; and hardly told to the air: whoever it is for gets it from where it hangs, with a lit side and a dark one)
        bs = gd.get('base', {}); parts = []
        # (each kind keeps its own lamps' natural shares; a kind is as strong as `base` says where it stands strongest: the sky by its window, his sun where it falls, a lamp in its pool. Told by the mean, a sun that touches one tile in fifty burnt it white)
        kinds = {}
        for k in names: kinds.setdefault(k if k in bs else 'sky' if k == 'sky' else 'drawn' if k == 'drawn' else 'sun' if LV[int(k[1:].split('+')[0])][0] == 0 else 'own', []).append((k, 1.0 if k in ('sky', 'drawn') else max(.02, float(np.mean([rr9[int(i)] for i in k[1:].split('+')])))))
        if not gd.get('free'): r9 = ratios(ENOW[0], rr9); parts = [(k, float(wt[k] * r9[k]), None) for k in names if wt[k] * r9[k] > 0]
        for kd, ks in (kinds.items() if gd.get('free') else ()):
            b = bs.get(kd); b = [b] if isinstance(b, (int, float)) else b
            if not b or not b[0]: continue
            v9 = sum(lum(at(L[k])) * r for k, r in ks); o9 = np.argsort(v9); cw = np.cumsum(wt9[o9]) / wt9.sum(); q95, q99 = (float(v9[o9][min(len(o9) - 1, int(np.searchsorted(cw, q)))]) for q in (.95, .992)); ref = max(q95, .4 * q99)
            if ref < 1e-5: continue
            parts += [(k, float(b[0]) / ref * r, tone1(b[1]).astype(np.float32) if len(b) > 1 else None) for k, r in ks]
        take = lambda v, c: v if c is None else lum(v)[..., None] * c
        E = sum((np.where(full[..., None], Q9[f'G{g}|sheet'].astype(np.float32), 0) * k9[g] * cut9[g] for g in LS), np.zeros((H, W, 3), np.float32)) + sum(take(L[k], c) * w for k, w, c in parts) if SHEET else None
        V = sum((Q9[f'G{g}|air'].astype(np.float32) * k9[g] * cutA[g] for g in LS), np.zeros_like(F[names[0] + '|air'], np.float32)) + sum(take(F[k + '|air'].astype(np.float32), c) * w for k, w, c in parts); fw, fc = gd.get('fill', [.07, '#4a6a78']) if gd.get('free') else [.03, '#8a8a8a']; fc = tone1(fc); kv = (.5 + .5 * WAY[:, 1])[None, :, None]; V = V + fc * fw * (.75 + .25 * kv); kn = float(gd.get('knee', 5)); soft9 = lambda v: v * (lambda l: np.where(l > kn, kn + (l - kn) / (1 + (l - kn) / (kn * .9)), l) / np.maximum(l, 1e-9))(lum(v))[..., None]
        if SHEET: E = soft9(np.maximum(clean(E, full), 0) + fc * fw * (.75 + .25 * up) * (.35 + .65 * ao))
        if os.environ.get('WHERE') and SHEET:      # (WHERE=x,y,z: what each kind of light gives on the wall there, when a pool stands where nobody wanted it)
            q9 = A([float(v) for v in os.environ['WHERE'].split(',')]); i9 = np.argsort(((PT - q9) ** 2).sum(1))[:24]; print('   there:', {**{g: round(float(lum(at(Q9[f'G{g}|sheet'].astype(np.float32) * k9[g] * cut9[g])[i9]).mean()), 3) for g in LS}, **{k: round(float(lum(at(L[k])[i9]).mean() * w), 3) for k, w, c in parts}}, flush=True)
        g0, g1 = .01, 400.0
        for _ in range(44):
            g = math.sqrt(g0 * g1)
            if float(film(np.float64(float(gd.get('pale', .4)) * g / math.pi))) < float(gd.get('mid', .27)): g0 = g      # (`pale`: how pale what he looks at is: a wall .4, a wood, a field, a road at night .15)
            else: g1 = g
        return (E * g if SHEET else None), soft9(V) * g, g, parts
    def brim(S9):      # (the brightest a sheet can hold, by what he LOOKS at as well: a torch's pool is a three-hundredth of a wood's floor, and was cut down to the grass beside it)
        v = at(S9); o = np.argsort(v); c = np.cumsum(WT[o]) / WT.sum(); q = float(v[o][min(len(o) - 1, int(np.searchsorted(c, .9985)))]); return max(1e-4, float(np.percentile(S9[full], 99.8)), min(q, 14 * float(np.percentile(S9[full], 96))))
    def sheet9(E, f, sm=None):
        S9 = E.sum(-1); top = brim(S9); r9 = np.stack([E[..., 0], E[..., 2]], 2) / np.maximum(S9, 1e-6)[..., None]
        for x, y, w, h in CI:
            for c in (0, 1): r9[y:y + h, x:x + w, c] = gaussian_filter(r9[y:y + h, x:x + w, c], 2.5, mode='nearest')
        Y9 = np.clip(np.sqrt(np.clip(S9 / top, 0, 1)) * 255 + np.random.default_rng(7).random(S9.shape), 0, 255); Y9[~on] = 0; r9[~on] = 0; Image.fromarray(np.dstack([Y9, r9[..., 0] * 255 + .5, r9[..., 1] * 255 + .5, np.full(S9.shape, 255.0) if sm is None else sm]).clip(0, 255).astype(np.uint8), 'RGBA').save(f, lossless=True, quality=int(os.environ.get('WEBPQ', 70)), method=int(os.environ.get('WEBPM', 4)), exact=True); return top
    def air9(V, hi, eyes):
        q14 = A([1 / 15] * 6 + [3 / 40] * 8); C = (V * q14[None, :, None]).sum(1); l_ = lum(V); d = 1.5 * (l_[..., None] * q14[None, :, None] * WAY[None]).sum(1) / np.maximum(lum(C), 1e-7)[:, None]; ln = np.linalg.norm(d, axis=1); d *= np.minimum(1, .985 / np.maximum(ln, 1e-6))[:, None]; 
        # (the colour of the strong side in C, and how the far side's differs from it: more or less red, more or less blue beside its green; index.mjs, plTwo)
        e_ = d / np.maximum(np.linalg.norm(d, axis=1), 1e-6)[:, None] @ WAY.T; hue_ = lambda w: (lambda c: np.maximum(c, 1e-7) / np.maximum(lum(c), 1e-7)[:, None])((V * w[..., None]).sum(1)); cf = hue_(q14[None] * l_ * np.clip(.5 + .5 * e_, 0, 1) ** 2 + 1e-9); cb = hue_(q14[None] * np.clip(.5 - .5 * e_, 0, 1) ** 2 + 1e-9); C = cf * np.maximum(lum(C), 1e-9)[:, None]; hb = np.sqrt(np.clip(cb[:, [0, 2]] / cf[:, [0, 2]] * cf[:, 1:2] / cb[:, 1:2], .01, 3.8) / 4)
        nx, ny, nz = (int(v) for v in F['n3']); good = (F['ins'] <= 3).reshape(nz, ny, nx); q = np.concatenate([C, d, hb], 1).reshape(nz, ny, nx, 8).astype(np.float64); q[~good] = 0; ok = good.astype(np.float64)
        for _ in range(12):
            if (ok > 0).all(): break
            s9, w9 = np.zeros_like(q), np.zeros_like(ok)
            for ax in range(3):
                for sh in (1, -1):
                    r = np.roll(q * ok[..., None], sh, ax); t = np.roll(ok, sh, ax); e = [slice(None)] * 3; e[ax] = 0 if sh == 1 else -1; r[tuple(e)] = 0; t[tuple(e)] = 0; s9 += r; w9 += t
            nw_ = (ok == 0) & (w9 > 0); q[nw_] = s9[nw_] / w9[nw_][:, None]; ok[nw_] = 1
        C, d, hb = q[..., :3], q[..., 3:6], q[..., 6:]; sc = max(1e-4, float(np.percentile(C.max(3), 99.8))); a8 = np.concatenate([np.sqrt(np.clip(C / sc, 0, 1)) * 255 + .5, hb[..., :1] * 255 + .5, d * 127.5 + 128, hb[..., 1:] * 255 + .5], 3).clip(0, 255).astype(np.uint8); b = b''
        for c in range(8): a = a8[..., c].astype(np.int16); de = a.copy(); de[..., 1:] = a[..., 1:] - a[..., :-1]; b += (de & 255).astype(np.uint8).tobytes()
        ix = np.clip(((eyes - F['lo']) / float(F['c3'])).astype(int), 0, A([nx - 1, ny - 1, nz - 1])); return b, {'p': int(n), 'h': hi, 'n': [nx, ny, nz], 'c': round(float(F['c3']), 5), 'lo': [round(float(v), 3) for v in F['lo']], 'sc': round(sc, 5), 'hb': 1, 'nw': round(float(np.mean(lum(C[ix[:, 2], ix[:, 1], ix[:, 0]]))), 5)}
    # EVERY SCENE KEEPS THE COLOURS, THE HOUR AND THE BRIGHTNESS HE GAVE IT (Chad's R360, 30 Dec 2026: "Now you are trying way too hard with these weird lighting and colour. Some chapters look completely off from what i intended"). HIS LIGHT IS HIS OWN GAME'S, POINT BY POINT: at every point of every wall what his lamps and his even light laid there, by three.js's own sums, as a phone drew it
    # (through every wall, nothing thrown back), told from the tone curve his game had into the one it has now (`totone`), so that the same paint comes out as bright. Not the light followed from his lamps, which this was held to before: that had been set by the middle of pictures that had already drifted, and it brought colours of its own (a blue-green bedspread threw a blue-green pool on
    # the wall over it). Of all that is followed ray by ray, his lamps' light and a design's, only the SHAPE is taken: within every two or three metres it is brought to his light's own level, and so much of it (`s`) is laid over his, nowhere more than two stops from it; the colour is his
    LG = np.geomspace(1e-4, 300, 900); RHO = .3; XT = np.geomspace(2e-5, 90, 5000); FT = np.maximum.accumulate(film(XT)); vG = his(RHO * LG / math.pi); kG = np.interp(vG, FT + np.arange(len(FT)) * 1e-9, XT) * math.pi / RHO / LG; okG = np.nonzero((vG > .014) & (vG < .985))[0]; kG[:okG[0]] = kG[okG[0]]; kG[okG[-1]:] = kG[okG[-1]]
    # (since 30 Dec 2026 a room is shown by his own curve again (index.mjs, TONE): his sums are laid as they are, nothing told over from one curve to the other. CURVE=film: as for the softer one)
    if os.environ.get('CURVE') != 'film': kG = np.ones_like(LG)
    def totone(y): l = np.maximum(lum(y), 1e-6); return y * np.interp(np.log(l), np.log(LG), kG)[..., None]
    # HIS LAMP THAT THROWS A SHADOW (episode 1's moon and sun, and chapter 1's lamp under the block: castShadow in his own game, on a phone as well; no lamp of another chapter does): it falls only where it is seen from. Which points those are the rays know: what they brought there of it beside what it would lay with nothing in its way. Without this his moon shone through the roof on every bed and floor, and a grey blanket turned blue (30 Dec 2026)
    SEE = {}
    if CH in ('ch1', 'ch2', 'ch3', 'ch4', 'ch5'):
        D0 = [i for i, l in enumerate(LV) if l[0] == 0]; cast = ([max(D0, key=lambda i: lum(LV[i][7:10]))] if D0 else []) + ([i for i, l in enumerate(LV) if l[0] == 2 and lum(l[7:10]) > 8][:1] if CH == 'ch1' else [])
        for i in cast:
            k = next((q for q in names if q[0] == 'L' and str(i) in q[1:].split('+')), None)
            if k is None or '+' in k: print(CH, n, 'lamp', i, 'throws a shadow, but was followed together with others:', k); continue
            t9 = lum(three(LV[i], PT, NR)); ok = t9 > .04 * max(1e-6, float(t9.max())); rat = lum(at(L[k])) / np.maximum(t9, 1e-6) if SHEET else None; u9 = float(np.percentile(rat[ok], 97)) if SHEET and ok.sum() > 50 else None
            A9 = lum(F[k + '|air'].astype(np.float32)); n9 = [int(v) for v in F['n3']]; CQ = F['lo'] + (np.stack(np.meshgrid(*[np.arange(v) for v in n9], indexing='ij'), -1).transpose(2, 1, 0, 3).reshape(-1, 3) + .5) * float(F['c3'])
            tA = np.stack([np.broadcast_to(lum(three(LV[i], CQ, WAY[q][None])), (len(CQ),)) for q in range(14)], 1); b9 = tA.argmax(1); m9 = tA[np.arange(len(CQ)), b9]; ra = A9[np.arange(len(CQ)), b9] / np.maximum(m9, 1e-6); oa = m9 > .04 * max(1e-6, float(m9.max())); ua = float(np.percentile(ra[oa & (F['ins'] <= 3)], 97)) if (oa & (F['ins'] <= 3)).sum() > 50 else 1.0
            st = lambda x: (lambda q: q * q * (3 - 2 * q))(np.clip((x - .2) / .45, 0, 1)); SEE[i] = {'air': st(ra / max(ua, 1e-6)), 'pt': st(rat / max(u9, 1e-6)) if u9 else None, 'k': k, 'u': u9}; print(CH, n, 'lamp', i, 'throws a shadow: seen from', round(float(SEE[i]['pt'][ok].mean()) if u9 else -1, 3), 'of what it would reach, in the air', round(float(SEE[i]['air'][oa].mean()), 3))
    # (each hour's own sky light and lamps in their own colours, as he had them: evens.py. `HNOW`: the hour being worked out)
    EVS = json.load(open(f'{D}/evens.json')) if os.path.exists(f'{D}/evens.json') else {}; HNOW = [None]; ENOW = [1.0]
    def hour9(e, r):
        q = EVS.get(HNOW[0] or '') or {}; ev = even * e; LS_ = [np.concatenate([l[:7], np.asarray(l[7:10]) * r[i], l[10:]]) for i, l in enumerate(LV)]
        if q.get('he') and lum(A(q['he'][:3])) > .004: L9 = float(lum(A(q['he'][:3]))); m = A(q['he']) * (h0 * e / max(1e-4, L9) if e < 7.9 else 1); ev = np.concatenate([m[:3] + .05 * 5.08, m[3:] + .05 * 1.95])
        for i, c in (q.get('lamps') or {}).items():
            i = int(i); c = A(c)
            if i < len(LS_) and lum(c) > 1e-4 and r[i] > 0: LS_[i][7:10] = c / lum(c) * float(lum(A(LV[i][7:10]))) * r[i]
        return ev, LS_
    def hislight(P, N, e, r, seen=None):
        ev_, LS_ = hour9(e, r); k = (.5 + .5 * N[:, 1])[:, None]; y = np.broadcast_to(ev_[3:6] * (1 - k) + ev_[0:3] * k, P.shape).astype(np.float64).copy()
        for j9, l in enumerate(LS_):
            if r[j9] > .004: v9 = seen.get(j9) if seen else None; y += three(l, P, N) * (v9[:, None] if v9 is not None else 1)
        return np.maximum(y, 2e-5)
    # HOW A ROOM GOT ITS DARK SIDE BACK (docs/V35.0-STANDARD.md, 9 and 10; Chad's R364, "still yet to see any real improvements in lighting , shadows"). The followed light was brought to his old light's own level again every two metres, and his old light goes through every wall: a pool under a lamp and the corner it never reaches came out as bright as one another, and the whole room flat. Now most of it (`ROOM`) is brought to his level once for the
    # whole room, at its middle, and only the rest from place to place: one lamp leads, the far side falls away; the middle of every picture stands as bright as he had it (hisfilm.py), and the colour is his
    RM = float(os.environ.get('ROOM', .7)); LOW, HIGH = float(os.environ.get('LOW', -2.3)), float(os.environ.get('HIGH', 1.5))
    def whole(q, w): g = math.exp(float(np.average(np.log(np.maximum(q, 1e-6)), weights=w))); return lambda x: np.maximum(x, 1e-6) ** (1 - RM) * g ** RM
    def hisown(E, V, s, e, r):
        n9 = [int(v) for v in F['n3']]; c3 = float(F['c3']); q14 = A([1 / 15] * 6 + [3 / 40] * 8)
        def field(P, w, b, d, cs=1.1, sg=1.9):
            lo_ = F['lo']; dm = np.maximum(1, np.ceil(A(n9) * c3 / cs).astype(int)); ix = np.clip(((P - lo_) / cs).astype(int), 0, dm - 1); fl = np.ravel_multi_index(ix.T, dm); B = np.stack([np.bincount(fl, w * b, minlength=dm.prod()), np.bincount(fl, w * d, minlength=dm.prod()), np.bincount(fl, w, minlength=dm.prod())], -1).reshape(*dm, 3)
            B = gaussian_filter(B, (sg, sg, sg, 0), mode='nearest', truncate=4); far = gaussian_filter(B, (6, 6, 6, 0), mode='nearest'); B = np.where(B[..., 2:] > 1e-3 * B[..., 2].max(), B, far + 1e-12); m = B[..., 2] + 1e-12; q = np.clip((B[..., 0] / m + 1e-4) / (B[..., 1] / m + 1e-4), .01, 90).astype(np.float32)
            return lambda Q: q[tuple(np.clip(((Q - lo_) / cs), 0, dm - 1).astype(int).T)]
        def laid(b, d, q):      # (his light b, the new one d brought to its level by q: how bright, a point at a time; its colour his. An eighth of the way to what the room throws back, as it was at first, turned a warm corridor wall in the shade lavender under a blue sky: a fiftieth now)
            lb, ld = np.maximum(lum(b), 1e-6), np.maximum(lum(d), 1e-6); k = np.exp(np.clip(s * (np.log(ld * q) - np.log(lb)), LOW, HIGH)); c = (b / lb[..., None]) ** .98 * (np.clip(d / ld[..., None], .05, 6)) ** .02; return c / np.maximum(lum(c), 1e-6)[..., None] * (lb * k)[..., None]
        CP = F['lo'] + (np.stack(np.meshgrid(*[np.arange(v) for v in n9], indexing='ij'), -1).transpose(2, 1, 0, 3).reshape(-1, 3) + .5) * c3; Vh = np.stack([totone(hislight(CP, WAY[k][None], e, r, {i: q['air'] for i, q in SEE.items()})) for k in range(14)], 1); vb, vd = (Vh * q14[None, :, None]).sum(1), (V * q14[None, :, None]).sum(1); ra = field(CP, (F['ins'] <= 3).astype(np.float64) + 1e-4, lum(vb), lum(vd))(CP); ew = eyes[::max(1, len(eyes) // 40)].astype(np.float32); wC = ((F['ins'] <= 3) + 1e-6) / (1 + np.min(((CP[:, None].astype(np.float32) - ew[None]) ** 2).sum(2), 1) * .1); V2 = laid(Vh, V, whole(ra, wC)(ra)[:, None])
        y = hislight(PT, NR, e, r, {i: q['pt'] for i, q in SEE.items() if q['pt'] is not None}); b = totone(y); kq = float(np.average(lum(b), weights=WT0) / max(1e-6, np.average(lum(y), weights=WT0)))
        if not SHEET: return None, V2.astype(np.float32), vb, kq
        rf = field(PT, AR, lum(b), lum(at(E)).astype(np.float64)); one9 = whole(rf(PT), WT); E2 = np.zeros_like(E)
        for c, (x, yy, w, h) in zip(CF, CI):
            ys, xs = np.mgrid[yy:yy + h, x:x + w]; P = (c[0:3] + ((xs - x - 1.5) / c[14])[..., None] * c[3:6] + ((ys - yy - 1.5) / c[14])[..., None] * c[6:9]).reshape(-1, 3).astype(np.float64); q = one9(rf(P)).reshape(h, w); sg = min(24.0, float(c[14]) * .5); q = gaussian_filter(q, sg, mode='nearest') if min(h, w) > 6 else q; E2[yy:yy + h, x:x + w] = laid(totone(hislight(P, c[9:12][None].astype(np.float64), e, r, {i: (lambda x9: x9 * x9 * (3 - 2 * x9))(np.clip((lum(L[q['k']][yy:yy + h, x:x + w]).reshape(-1) / np.maximum(np.broadcast_to(lum(three(LV[i], P, c[9:12][None].astype(np.float64))), (len(P),)), 1e-6) / max(q['u'], 1e-6) - .2) / .45, 0, 1)) for i, q in SEE.items() if q['u']})).reshape(h, w, 3), E[yy:yy + h, x:x + w], q)
        return E2, V2.astype(np.float32), vb, kq
    def own9(e, r):      # (this hour's even light and lamps beside those of the place's list, colour by colour: fine.mjs, burn)
        ev_, LS_ = hour9(e, r); b = A(J[n]['film']['he'][:3]); up = ev_[:3] - .05 * 5.08; return {'e3': [round(float(v), 3) for v in (up + .02) / (b + .02)], 'r3': [[round(float(v), 3) for v in LS_[i][7:10] / np.maximum(A(LV[i][7:10]), 1e-4)] for i in range(len(LV))]}
    def shares(e, r):      # (whose light it is, by his own sums: a lamp that dims or goes out takes this much with it)
        q = A([p[i] * r[i] for i in range(len(LV))]) if len(LV) else A([]); t = max(1e-9, av(lum(ev)) * e + q.sum()); return {'sh': [round(float(v), 4) for v in q / t], 'dr': 0}
    def lampsown(gd, g, vb):
        # (a face's own lamps: as strong as his light is where that face stands, and of its colour, a third of the way to the design's)
        n9 = [int(v) for v in F['n3']]; out = []
        for q in gd['lamps']:
            p = A(q.get('to', q['at']), float); i = np.clip(((p - F['lo']) / float(F['c3'])).astype(int), 0, A(n9) - 1); v = vb[(i[2] * n9[1] + i[1]) * n9[0] + i[0]].astype(float); l = max(1e-4, float(lum(v))); gb = q['g'].split('@')[0]; d2 = max(.2, float(((A(q['at'], float) - p) ** 2).sum())); t = np.clip(v / l, .2, 3); c = tone1(q['c']); c = np.clip((.45 + .55 * t) * .7 + c * .3, 0, None); c = c / max(1e-4, float(c.max())); hx = '#%02x%02x%02x' % tuple(int(round(255 * (12.92 * k if k <= .0031308 else 1.055 * k ** (1 / 2.4) - .055))) for k in c)
            out.append({**q, 'c': hx, 'w': round({'key': .78, 'rim': .6}.get(gb, .5) * l * (d2 if q['k'] != 'sun' else 1), 4)})
        return out
    def dress9(gd, nm, g, base): return {**base, 'G': round(g, 4), 'look': {'name': nm, 'lamps': [{k: v for k, v in {**q, 'w': round(q['w'] * float(((gd.get('parts') or {}).get(q['g'].split('@')[1], {}) if '@' in q['g'] else gd).get('x', {}).get(q['g'].split('@')[0], 1)), 3)}.items() if k not in ('note', 'for')} for q in gd['lamps']], **{k: gd[k] for k in ('haze', 'fog', 'folk', 'wet', 'grade', 'pho', 'sky', 'free') if k in gd}, **({'parts': [{'name': n9, **{k: q[k] for k in ('box', 'G', 'haze', 'fog', 'folk', 'wet', 'grade', 'pho', 'sky') if k in q}} for n9, q in gd['parts'].items()]} if gd.get('parts') else {})}}
    for hi, gq in enumerate(groups):
        blob0 = blob
        eyes = np.array(gq['x'], np.float64).reshape(-1, 3); WT = AR * far2(eyes); m = {k: av(lum(at(L[k]))) for k in names}; p = [av(lum(o)) for o in own]; comp = sum(p[i] for i in range(len(LV)) if near[i])
        ra = ratios(gq['e'], gq['r']); w_ = {k: wt[k] * ra[k] for k in names}; ow = [o * r for o, r in zip(own, gq['r'])]; ev_, e6 = ev * gq['e'], even * gq['e']; y0 = lum(ev_ + sum(ow, np.zeros_like(ev))); sun = sum((o for o, l in zip(ow, LV) if l[0] == 0), np.zeros_like(ev)); PH = P_ if hi == 0 else {**P_, **(PLAN.get(f'{n}.{hi}', {}))}
        E = sum(L[k] * w_[k] for k in names); E = np.maximum(clean(E, full) if SHEET else E, 0)
        # (nothing in a real room is black: what is thrown back and back again reaches under every table; six bounces of these colours leave a ceiling under a round lamp at nothing. A share of the place's own mean, in the colour of his even light, less where there is no room for it)
        s1 = lum(sun) * at(vis); WTs = WT.sum(); fill = float(PH.get('fill', .17)) * av(lum(at(E)) + s1); mean_ = (at(E) * WT[:, None]).sum(0) / WT.sum(); hue = e6[0:3] * .5 + e6[3:6] * .5; hue = hue / max(1e-6, float(lum(hue))) * .5 + mean_ / max(1e-6, float(lum(mean_))) * .5; E = E + hue * fill * (.8 + .2 * up) * (.35 + .65 * ao); tn = A(PH.get('tint', [1, 1, 1]), np.float32); E = E * tn; sat = float(PH.get('sat', 1)); E = np.maximum(lum(E)[..., None] * (1 - sat) + E * sat, 0); pu = float(PH.get('punch', 1.32)) - 1; mid = max(1e-6, float(np.exp(np.average(np.log(np.maximum(lum(at(E)), 1e-5)), weights=WT)))); E = E * np.clip(lum(E) / mid, .06, 5)[..., None] ** pu; l9 = lum(E); m9 = float(av(lum(at(E)))) * float(PH.get('knee', 2.4)); E = E * (np.where(l9 > m9, m9 + (l9 - m9) / (1 + (l9 - m9) / max(1e-6, m9 * .9)), l9) / np.maximum(l9, 1e-9))[..., None]; e1 = lum(at(E));      # (`knee`: a lamp a hand above a table burnt a white hole in it: what is more than so many times the room's own light goes on rising ever more slowly)
             # (`tint`: his room's own colour kept, by measure of the pictures: filmcalib.py; a green, gloomy hall stays green; `sat`: and as much colour in it as he had: a fire's light thrown back from wall to wall turned a whole ceiling orange. `punch`: a room lit truly in pale paint is lit almost evenly, six bounces deep; a film lights it so that the lamp's pool stands out and the corners fall away: how far each point stands from the middle of the room's light, stretched by a third)
        hd = av(his(.4 * y0 / math.pi)); want = float(wanted(np.float64(hd))) * float(PH.get('bright', 1)); g0, g1 = .05, 80.0
        for _ in range(40):
            g = math.sqrt(g0 * g1)
            if av(film(.4 * (e1 + s1) * g / math.pi)) < want: g0 = g
            else: g1 = g
        g = float(np.clip(g, .1, 40)); E = np.maximum(E * g, 0); S9 = E.sum(-1); top = brim(S9) if SHEET else max(1e-4, float(np.percentile(S9, 99.7))); f = f'{OUT}/film_{CH}_{n}' + (f'_{hi}' if hi else '') + '.webp'
        # HOW IT IS KEPT: how much light (its square root, in 256 steps, the step's edge scattered so that a slow gradient on a wall shows no rings), which colour (two shares, smoothed within each face), and how much of the sun gets there; to the bit, no lossy picture (its blocks stood on the cookhouse's wall as pale patches)
        if SHEET:
            r9 = np.stack([E[..., 0], E[..., 2]], 2) / np.maximum(S9, 1e-6)[..., None]
            for x, y, w, h in CI:
                q9 = r9[y:y + h, x:x + w]
                for c in (0, 1): q9[..., c] = gaussian_filter(q9[..., c], 5, mode='nearest')
            Y9 = np.clip(np.sqrt(np.clip(S9 / top, 0, 1)) * 255 + np.random.default_rng(7).random(S9.shape), 0, 255); sm = np.round(vis * 15) / 15 * 255 if any(l[0] == 0 for l in LV) else np.full(S9.shape, 255.0); Y9[~on] = 0; r9[~on] = 0; sm[~on] = 255
            Image.fromarray(np.dstack([Y9, r9[..., 0] * 255 + .5, r9[..., 1] * 255 + .5, sm]).clip(0, 255).astype(np.uint8), 'RGBA').save(f, lossless=True, quality=int(os.environ.get('WEBPQ', 70)), method=int(os.environ.get('WEBPM', 4)), exact=True)
        # each lamp's part of it: what is drawn goes with the lamps that stood in for it
        tot = max(1e-9, sum(m[k] * w_[k] for k in names) + fill); part = np.zeros(len(LV)); dr = m.get('drawn', 0) * w_.get('drawn', 0)
        for k in names:
            if k[0] == 'L':
                ids = [int(i) for i in k[1:].split('+')]; s_ = A([max(1e-9, p[i] * gq['r'][i]) for i in ids])
                for i, v in zip(ids, s_ / s_.sum()): part[i] += m[k] * w_[k] * v / tot
        cn = sum(p[i] * gq['r'][i] for i in range(len(LV)) if near[i])
        if cn > 0:
            for i in range(len(LV)): part[i] += (dr / tot) * p[i] * gq['r'][i] / cn if near[i] else 0
            dr = 0
        rest = max(1e-6, 1 - part.sum()); hours.append({'f': gq['f'], 'top': round(top ** .5, 4), 'sh': [round(float(v), 4) for v in part], 'dr': round(min(1.0, dr / tot / rest), 3), 'G': round(g, 3), 'Q': round(float(np.clip(av(e1 + s1) * g / max(1e-6, av(y0)), .2, 6)), 3), 'e': round(gq['e'], 4), 'r': [round(float(v), 4) for v in gq['r']], 'v': (lambda q: [round(float(x), 4) for x in q / max(1e-9, q.sum())])(A([av(lum(ev_))] + [p[i] * gq['r'][i] for i in range(len(LV))]))})
        # the air: the mean of its fourteen sides, and mostly from where (exact for light from one side, and for light from all round)
        q14 = A([1 / 15] * 6 + [3 / 40] * 8); V = sum(F[k + '|air'].astype(np.float32) * w_[k] for k in names); kv = (.5 + .5 * WAY[:, 1])[None, :, None]; V = (V + hue * fill * (.8 + .2 * kv)) * tn; V = np.maximum(lum(V)[..., None] * (1 - sat) + V * sat, 0); V = V * (np.clip(lum((V * q14[None, :, None]).sum(1)) / mid, .06, 5)[:, None, None] ** pu) * g; C = (V * q14[None, :, None]).sum(1); l_ = lum(V); d = 1.5 * (l_[..., None] * q14[None, :, None] * WAY[None]).sum(1) / np.maximum(lum(C), 1e-7)[:, None]; ln = np.linalg.norm(d, axis=1); d *= np.minimum(1, .985 / np.maximum(ln, 1e-6))[:, None]; nx, ny, nz = (int(v) for v in F['n3']); good = (F['ins'] <= 3).reshape(nz, ny, nx); q = np.concatenate([C, d], 1).reshape(nz, ny, nx, 6).astype(np.float64); q[~good] = 0; ok = good.astype(np.float64)
        for _ in range(12):                                                                            # (a point inside a thing takes what is round the thing)
            if (ok > 0).all(): break
            s9, w9 = np.zeros_like(q), np.zeros_like(ok)
            for ax in range(3):
                for sh in (1, -1):
                    r = np.roll(q * ok[..., None], sh, ax); t = np.roll(ok, sh, ax); e = [slice(None)] * 3; e[ax] = 0 if sh == 1 else -1; r[tuple(e)] = 0; t[tuple(e)] = 0; s9 += r; w9 += t
            nw_ = (ok == 0) & (w9 > 0); q[nw_] = s9[nw_] / w9[nw_][:, None]; ok[nw_] = 1
        C, d = q[..., :3], q[..., 3:]; sc = max(1e-4, float(np.percentile(C.max(3), 99.8))); a8 = np.concatenate([np.sqrt(np.clip(C / sc, 0, 1)) * 255 + .5, np.full(C.shape[:3] + (1,), 255.0), d * 127.5 + 128, np.full(C.shape[:3] + (1,), 255.0)], 3).clip(0, 255).astype(np.uint8)
        for c in range(8): a = a8[..., c].astype(np.int16); de = a.copy(); de[..., 1:] = a[..., 1:] - a[..., :-1]; blob += (de & 255).astype(np.uint8).tobytes()
        WT = WT0; ix = np.clip(((eyes - F['lo']) / float(F['c3'])).astype(int), 0, A([nx - 1, ny - 1, nz - 1])); nw = float(np.mean(lum(C[ix[:, 2], ix[:, 1], ix[:, 0]]))); airs.append({'p': int(n), 'h': hi, 'n': [nx, ny, nz], 'c': round(float(F['c3']), 5), 'lo': [round(float(v), 3) for v in F['lo']], 'sc': round(sc, 5), 'nw': round(nw, 5)})
        nm = f'{n}.{hi}'; gd = GDS.get(nm)
        if gd and (os.path.exists(f'{D}/{nm}.gaf.npz') or not gd.get('free')):
            HNOW[0] = nm; ENOW[0] = gq['e']; WT = AR * far2(eyes); E0_, V0_ = E, V; HIS9.append((E if any(q.startswith(f'{n}+') for q in GDS) else None, V)); E, V, g9_, parts = designed(gd, f'{D}/{nm}.gaf.npz', WT, gq['r']); free = gd.get('free'); E, V, vb_, kq = (E, V, None, 1) if free else hisown(E, V, float(gd.get('s', os.environ.get('SHAPE', .95))), gq['e'], gq['r']); gd = gd if free else {**gd, 'x': {}, 'parts': {k9: {**q9, 'x': {}, 'G': 1.0} for k9, q9 in (gd.get('parts') or {}).items()}, 'lamps': lampsown(gd, g9_, vb_)}; g9_ = g9_ if free else 1.0; top = sheet9(E, f) if SHEET else top; b, q = air9(V, hi, eyes); blob = blob0 + b; airs[-1] = q; hours[-1] = dress9(gd, nm, g9_, {**hours[-1], **({'top': round(top ** .5, 4)} if SHEET else {}), **({} if free else {**shares(gq['e'], gq['r']), 'Q': round(kq, 3), **own9(gq['e'], gq['r'])})}); WT = WT0; print(CH, 'place', nm, 'design', gd.get('mood', ''), len(gd['lamps']), 'lamps, x %.2f' % g9_, 'base', {k: round(w, 2) for k, w, c in parts}, os.path.getsize(f) // 1024 if SHEET else 0, 'KB', flush=True); continue
        if gd: print(CH, 'place', nm, 'design NOT WORKED OUT YET (gaffer.sh)', flush=True)
        print(CH, 'place', n, 'hour', hi, ','.join(gq['f'])[:70], {k: round(w_[k], 2) for k in names}, 'x %.2f' % g, '· a middle grey stood at %.2f, stands at %.2f (%.2f)' % (hd, want, av(film(.4 * (e1 + s1) * g / math.pi))), '· lamps', hours[-1]['sh'][:6], '·', os.path.getsize(f) // 1024 if SHEET else 0, 'KB', flush=True)
    # a design that belongs to a part of one film alone (`films`, `t`): one more of the place's hours, chosen by the film's own clock
    for nm, gd in GDS.items():
        if not nm.startswith(f'{n}+') or not (os.path.exists(f'{D}/{nm}.gaf.npz') or not gd.get('free')): continue
        mine = [q for q in states if q[0] in gd['films']] or states; eyes = np.array([q[3] for q in mine], np.float64).reshape(-1, 3) if mine else eyes0; WT = AR * far2(eyes); hi = len(hours); rr = [float(v) for v in np.median(np.array([q[2] for q in mine]).reshape(len(mine), -1), 0)] if mine else [1.0] * len(LV); ENOW[0] = float(np.median([q[1] for q in mine])) if mine else 1.0; E, V, g, parts = designed(gd, f'{D}/{nm}.gaf.npz', WT, rr); b9 = int(np.argmax(np.bincount([min(range(len(groups)), key=lambda i: float(np.abs(groups[i]['v'] - q[4]).sum())) for q in mine], minlength=len(groups)))) if mine else 0; b9 = min(b9, len(HIS9) - 1); e9 = float(groups[b9]['e']); HNOW[0] = f'{n}.{hi}' if f'{n}.{hi}' in EVS else f'{n}.{b9}'; E, V, vb_, kq = hisown(E, V, float(gd.get('s', os.environ.get('SHAPE', .95))), e9, rr); gd = {**gd, 'x': {}, 'lamps': lampsown(gd, g, vb_)}; g = 1.0; f = f'{OUT}/film_{CH}_{n}_{hi}.webp'; top = sheet9(E, f) if SHEET else 1; b, q = air9(V, hi, eyes); blob += b; airs.append(q); hours.append(dress9(gd, nm, g, {**hours[0], 'f': gd['films'], 'only': 1, **({'t': gd['t']} if gd.get('t') else {}), 'top': round(top ** .5, 4), **shares(e9, rr), 'Q': round(kq, 3), **own9(e9, rr)})); WT = WT0; print(CH, 'place', n, 'design', nm, 'as hour', hi, 'x %.2f' % g, os.path.getsize(f) // 1024 if SHEET else 0, 'KB', flush=True)
    J[n]['film'] |= {'hours': hours, 'G': hours[0]['G'], 'sh': hours[0]['sh'], 'top': hours[0]['top'], 'dr': hours[0]['dr']}
if airs: h = json.dumps(airs, separators=(',', ':')).encode(); f = f'{OUT}/film_{CH}.bin'; open(f, 'wb').write(gzip.compress(struct.pack('<I', len(h)) + h + blob, 9, mtime=0)); print(CH, 'the air of', len(airs), 'places', os.path.getsize(f) // 1024, 'KB')
json.dump(J, open(f'{D}/fine.json', 'w'), separators=(',', ':'))
