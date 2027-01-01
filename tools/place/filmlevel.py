#!/usr/bin/env python3
"""filmlevel.py <folder his> <folder new> <out.json> [chapter ..] · EVERY MOMENT AS BRIGHT, AND OF THE COLOUR, AS HE MADE IT, BY EVERY PICTURE OF IT (31 Dec 2026). hisfilm.py set each shot's level by the two or three stills there were of it: between them whole stretches stood too dark or too bright, a level nobody had measured stood at an hour of the light no still had met, and a phase of play was blue.
   Here the films themselves say it, ten pictures a second, his and the new one by the same clock (tools/gpu/hsame.mjs SMALL=10 WALK=1), each picture with the place and the hour of the light it stands in, where the lens is and where the heads are. For every shot (his own cuts, to the thousandth: cuts.py), in each place and hour it stands in, the level goes with the film as slowly as an eye: a passing back, a flash, a flicker of his lamps moves nothing.
   Play: each phase in each place and hour by all the pictures of a walk through it: `play.<hour>`, and `play@<phase>.<hour>` where a phase stands apart.
   Written: <out.json>: { chapter: { place: { film.hour: row | { a: row, s: [[how much, red, green, blue, the people's own, from, to, [[second, the same five] ..]] ..] } } } } for src/place/filmgain.json (merge: filmlevel.py merge <out.json> [chapter ..]; `own`, the shots left in his own light, is kept). What he asked to have changed (shotlist.py ASKED) keeps its level: his old picture is no measure of it.
   Then once more on the build made with it, and: filmlevel.py judge <folder his> <pictures before> <pictures after> <filmtrue folder before> <after> <filmgain before> <after> <out>: shot by shot the nearer of the two stays, by the measure he is held to.
     FG=<the filmgain.json the new build was made with, src/place/filmgain.json>    JOBS=<at a time, 8>"""
import sys, os, json, glob, numpy as np, cv2
from concurrent.futures import ProcessPoolExecutor
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, R + '/tools/place'); from shotlist import shots, asked, NM
VISION = json.load(open(R + '/docs/lens/his/vision.json')) if os.path.exists(R + '/docs/lens/his/vision.json') else {}; GF = R + '/src/place/filmgain.json'; W = np.array([.2126, .7152, .0722], np.float32); STEP = float(os.environ.get('STEP', .9)); FG = json.load(open(os.environ.get('FG') or GF))
BRIGHT = {('e4c1', '1'): 6.}; HI = 9.; DIMF = {('e2c3', '0'): .2};      # (how far down people's own light may go: two soldiers under the trees stood like white statues, 31 Dec 2026)
DEEP = {('e4c1', '1'): 2.};      # (a car seen from within: its seats took what the dark fields outside were meant to get, and stood white)
C0, C1 = .70, 1.45      # (how far a level and a colour may be moved; until 31 Dec 2026 at noon 3.4 and .82 to 1.22: a closing shot of four endings, a shop seen through its glass, stood a fifth too dark for it)
LUT = np.arange(256) / 255.; LUT = np.where(LUT <= .04045, LUT / 12.92, ((LUT + .055) / 1.055) ** 2.4).astype(np.float32)
def off(a, b, m):      # (his over the new one: how much light by the middle point, never more than what is lit well can take; and which colour, by what is lit in both)
    la, lb = a @ W, b @ W; k = m & (np.maximum(la, lb) > .0035) & (np.minimum(la, lb) < .82)
    if k.sum() < 150: return None
    x, y = a[k] + 1.2e-3, b[k] + 1.2e-3; lx, ly = x @ W, y @ W; q = np.log(lx / ly); r = float(np.median(q))
    # (what the eye calls bright is the whole of it, lamps and pale walls too: two thirds by that, as true.py and filmtrue.py measure, a third by the middle point)
    mk = m & (np.maximum(la, lb) > 1e-4); r = .35 * r + .65 * 3 * float(np.log(np.cbrt(la[mk]).mean() / max(1e-4, np.cbrt(lb[mk]).mean())))
    if r > 0: r = min(r, float(np.percentile(q, 14)) + .9)
    kb = np.minimum(lx, ly) > .012
    if kb.sum() < 150: return r, None
    # (WHAT COLOUR A LIGHT HAS IS SAID BY WHAT IS WHITE OR GREY IN HIS PICTURE, as a camera is set by a white card, 31 Dec 2026: taken by all of it, a green lawn that stood a little yellower than his turned the whole courtyard blue, and a white wall in it with it)
    sg = (x.max(1) - x.min(1)) / x.max(1); wh = kb & (sg < .38)
    if wh.sum() >= max(150, .05 * kb.sum()): kb = wh
    wq = np.sqrt(np.minimum(lx[kb], ly[kb])); return r, (np.log((x[kb] / lx[kb][:, None]) / (y[kb] / ly[kb][:, None])).clip(-1, 1) * wq[:, None]).sum(0) / wq.sum()
def edges(a): g = np.log(cv2.GaussianBlur(cv2.cvtColor(a, cv2.COLOR_RGB2GRAY).astype(np.float32), (0, 0), 1.2) + 6); m = np.hypot(cv2.Sobel(g, cv2.CV_32F, 1, 0), cv2.Sobel(g, cv2.CV_32F, 0, 1)); H = len(m); m = m[int(.14 * H):int(.86 * H)]; m = cv2.GaussianBlur(np.minimum(m, np.percentile(m, 97)), (0, 0), 1.6); return m
def alike(a, b):      # (how alike the outlines of two pictures are, a little further to a side or not; 1 where there are none to speak of)
    x, y = edges(a), edges(b)
    if min(x.std(), y.std()) < .06: return 1.
    x, y = x - x.mean(), y - y.mean(); return float(cv2.matchTemplate(np.pad(x / np.sqrt((x * x).sum()), 5).astype(np.float32), (y / np.sqrt((y * y).sum())).astype(np.float32), cv2.TM_CCORR)[0:11, 0:11].max())
def masks(j, H, Wd):
    room = np.zeros((H, Wd), bool); room[int(H * .13):int(H * .87), 1:-1] = True; bd = np.zeros_like(room)
    if not j: return room, bd
    c, f = np.array(j['cam'], float), np.array(j['look'], float); f /= np.linalg.norm(f) + 1e-9; r = np.cross(f, [0, 1, 0]); r /= np.linalg.norm(r) + 1e-9; u = np.cross(r, f); t = np.tan(np.radians(j['fov']) / 2); ys, xs = np.mgrid[0:H, 0:Wd]
    for h in j.get('who') or []:
        d = np.array(h, float) - c; z = d @ f
        if z < .15 or z > 12: continue
        px, py = Wd / 2 + (d @ r) / (z * t) * H / 2, H / 2 - (d @ u) / (z * t) * H / 2; q = .115 / (z * t) * H / 2
        if px < -4 * q or px > Wd + 4 * q or py < -3 * q or py > H + 2 * q: continue
        room &= ~(((xs - px) ** 2 + (ys - py) ** 2 < (1.9 * q) ** 2) | ((ys > py) & (np.abs(xs - px) < 3.6 * q)))
        if q > 4 and z < 6 and -q < px < Wd + q and -q < py < H * .8: bd |= (np.abs(xs - px) < 1.9 * q) & (ys > py - 1.1 * q) & (ys < py + 5.5 * q)
    bd[:int(H * .13)] = False; bd[int(H * .87):] = False; return room, bd
def folk(a, b, bd):      # (the people's part of the picture whole, the same share of its points in both: the same cloth and skin, wherever they are in it)
    if bd.sum() < 380: return None
    P = [35, 50, 65, 78, 88]; v = np.log((np.percentile((a @ W)[bd], P) + 2e-3) / (np.percentile((b @ W)[bd], P) + 2e-3)); return float(np.median(v)) * .8
def faces(j, a, b):      # (the two nearest heads large enough to be read: his face over the new one, by its middle light. 31 Dec 2026, R386: the people's part of a picture is mostly cloth, and a shopkeeper's face stood at half his for a whole ending while his white shirt was right)
    if not j or not j.get('who'): return None
    H, Wd = a.shape[:2]; c, f = np.array(j['cam'], float), np.array(j['look'], float); f /= np.linalg.norm(f) + 1e-9; r = np.cross(f, [0, 1, 0]); r /= np.linalg.norm(r) + 1e-9; u = np.cross(r, f); t = np.tan(np.radians(j['fov']) / 2); L = []
    for h in j['who']:
        d = np.array(h, float) - c; z = d @ f
        if z < .2: continue
        px, py, q = Wd / 2 + (d @ r) / (z * t) * H / 2, H / 2 - (d @ u) / (z * t) * H / 2, .115 / (z * t) * H / 2
        if q > 9 and q * .5 < px < Wd - q * .5 and H * .13 < py < H * .86: L.append((q, px, py))
    v = []
    for q, px, py in sorted(L, reverse=True)[:2]:
        y0, y1, x0, x1 = int(max(0, py - .45 * q)), int(min(H, py + .75 * q)), int(max(0, px - .55 * q)), int(min(Wd, px + .55 * q))
        if y1 - y0 < 5 or x1 - x0 < 5: continue
        m, n = (float(np.percentile(o[y0:y1, x0:x1] @ W, 65)) for o in (a, b))
        if max(m, n) > .004: v.append((q, float(np.clip(np.log((m + .004) / (n + .004)), -1.1, 1.1))))
    return sum(q * x for q, x in v) / sum(q for q, _ in v) * .85 if v else None
def five(q): return [q[0], q[1], q[2], q[3], q[4] if len(q) > 4 and q[4] > 0 else 1]
def level(G, f, h, t, ph=None):      # (what the build drew this moment with: as src/place/index.mjs reads it)
    q = (G.get(f'play@{ph}.{h}') if f == 'play' and ph else None) or G.get(f'{f}.{h}') or G.get(f)
    if not q: return [1.] * 5
    if not isinstance(q, dict): return five(q)
    w = next((x for x in q['s'] if x[5] <= t < x[6]), None)
    if not w: return five(q['a'])
    if len(w) < 8 or not w[7]: return five(w)
    K = w[7]; i = 0
    while i < len(K) - 1 and K[i + 1][0] <= t: i += 1
    a, b = K[i], K[min(i + 1, len(K) - 1)]; u = 0 if a is b else min(1, max(0, (t - a[0]) / (b[0] - a[0]))); s = u * u * (3 - 2 * u); return [float(np.exp(np.log(a[j]) * (1 - s) + np.log(b[j]) * s)) for j in range(1, 6)]
def med(v, n): v = np.asarray(v, float); m = len(v); return np.array([np.median(v[max(0, i - n):i + n + 1]) for i in range(m)])
def soft(t, v, sd): d = (t[:, None] - t[None]) / sd; w = np.exp(-.5 * d * d); return (w @ v) / w.sum(1)
def slow(t, v, rate):      # (never faster than an eye goes: up or down so much a second)
    v = v.copy()
    for _ in range(2):
        for i in range(1, len(v)): v[i] = np.clip(v[i], v[i - 1] - rate * (t[i] - t[i - 1]), v[i - 1] + rate * (t[i] - t[i - 1]))
        for i in range(len(v) - 2, -1, -1): v[i] = np.clip(v[i], v[i + 1] - rate * (t[i + 1] - t[i]), v[i + 1] + rate * (t[i + 1] - t[i]))
    return v
def keys(t, V, tol):      # (as few as say it: each point between two within `tol` of the way the engine goes from one to the other)
    I = [0, len(t) - 1]
    while len(I) < max(40, len(t) // 7):      # (an ending of two minutes and a half in one shot has more to follow than a shot of five seconds)
        worst = (0, None)
        for a, b in zip(I, I[1:]):
            if b - a < 2: continue
            u = (t[a + 1:b] - t[a]) / max(1e-6, t[b] - t[a]); s = (u * u * (3 - 2 * u))[:, None]; e = np.abs(V[a + 1:b] - (V[a] * (1 - s) + V[b] * s)).max(1) ; k = int(e.argmax())
            if e[k] > worst[0]: worst = (float(e[k]), a + 1 + k)
        if worst[0] <= tol or worst[1] is None: break
        I = sorted(I + [worst[1]])
    return I
def chapter(arg):
    A, B, c = arg; cv2.setNumThreads(1); FGc = FG.get(c, {}); OUT = {}; PL = {}; say = []; DU = []; SH = shots(c); own = FGc.get('own') or {}
    for fl in sorted(glob.glob(f'{B}/{c}/*.json')):
        n = os.path.basename(fl)[:-5]; g = f'{A}/{c}/{n}.rgb'; J = json.load(open(fl))
        if not J['at'] or not os.path.exists(g) or not os.path.getsize(g) or not os.path.getsize(fl[:-5] + '.rgb'): continue
        if 'lit' not in J: say.append(n + ': nothing to hold it against'); continue
        wd, h9 = J['small']; S = wd * h9 * 3; a9, b9 = np.memmap(g, np.uint8, 'r'), np.memmap(fl[:-5] + '.rgb', np.uint8, 'r'); N = min(len(a9), len(b9)) // S; at = J['at']; nm = n.rsplit('-', 1)[0]; play = nm.startswith(('phase_', 'play_')); f = 'play' if play else NM.get(nm, nm); REC = {}
        for i in range(0, N, 2 if play else 1):
            j = J['lit'][i]; w = j and j.get('w'); t = at[i]
            if not w or w[0] is None or w[0] < 0: continue
            if not play and (asked(c, nm, t) or any(x <= t < y for x, y in own.get(f, []))): continue
            ra, rb = np.array(a9[i * S:(i + 1) * S]).reshape(h9, wd, 3), np.array(b9[i * S:(i + 1) * S]).reshape(h9, wd, 3); live = (ra.max(-1) > 0) & (rb.max(-1) > 0)
            rows = live.mean(1) > .2; live &= rows[:, None]      # (not the black bars, which one of the two draws under)
            a, b = LUT[ra], LUT[rb]; mid = slice(h9 // 8, -h9 // 8)
            if max(float((a[mid] @ W).mean()), float((b[mid] @ W).mean())) < .002: continue
            sat = lambda v: float(np.percentile((v[mid].max(-1) - v[mid].min(-1)) / (v[mid].max(-1) + 2e-3), 78))
            # (his Spirit Vision, where no light of the place is laid: said by the picture's own note, by the game (docs/lens/his/vision.json: walk.mjs WHEN), or told by a bright picture without colour in a chapter that has it. Until 31 Dec 2026 every picture without colour was passed over, and so were a lift's grey doors, a grey shutter and a dark ceiling: nobody had set them)
            grey = sat(a) < .06 or sat(b) < .04
            if (j.get('vis') or 0) > .02 or 'vis' not in j and c in VISION and (any(x - .15 <= t <= y + .15 for x, y in VISION[c].get(f, [])) or grey and (play or 116 * float(np.cbrt(a[mid] @ W).mean()) - 16 > 58)): continue
            if not play and alike(ra, rb) < .16: continue      # (another view than his at this second, a shot he had cut anew: his picture says nothing of it)
            room, bd = masks(j, h9, wd); q = off(a, b, room & live) or off(a, b, live); fk = folk(a, b, bd & live); fc = faces(j, a, b); fk = fc if fk is None else fk if fc is None else .2 * fk + .8 * fc
            if q is None: continue
            pl = str(j.get('ph') or '').split(':')[0] or None; ph = pl or (nm.split('_')[1] if nm.startswith('phase_') else None); DU.append((f, t, str(w[0]), w[1], ph or '', round(q[0], 4), *([None] * 3 if q[1] is None else [round(float(x), 4) for x in q[1]]), None if fk is None else round(fk, 4))); L = level(FGc.get(str(w[0]), {}), f, w[1], t, pl); LG = np.log(np.maximum(L, 1e-3))
            (PL if play else REC).setdefault((str(w[0]), w[1], ph) if play else (str(w[0]), w[1]), []).append((t, LG[0] + q[0] * STEP, *([np.nan] * 3 if q[1] is None else (LG[1:4] + q[1] * .75)), np.nan if fk is None else LG[4] + fk * STEP, 3 * float(np.log(max(1e-4, np.cbrt((a[mid] @ W)).mean()))), *(j.get('look') or [0, 0, 0]), *(j.get('cam') or [0, 0, 0])))
        if play: continue
        for (p, h), L in REC.items():
            L = np.array(sorted(L, key=lambda x: x[0]), float); T = L[:, 0]; lo, hi = np.log(.18), np.log(DEEP.get((c, p), HI)); flo, fhi = np.log(DIMF.get((c, p), .4)), np.log(BRIGHT.get((c, p), 2.4)); old = FGc.get(p, {}).get(f'{f}.{h}') or FGc.get(p, {}).get(f); base = five(old['a'] if isinstance(old, dict) else old) if old else [1.] * 5; SS = []
            fin = lambda v, d: float(np.nanmedian(v)) if np.isfinite(v).any() else d
            def row(M):
                g = float(np.clip(np.median(M[:, 1]), lo, hi)); tn = np.exp([fin(M[:, k], float(np.log(base[k - 1]))) for k in (2, 3, 4)]); tn = np.clip(tn / (tn @ W), C0, C1); fk = float(np.clip(fin(M[:, 5], np.log(base[4])), flo, fhi)); return [round(float(np.exp(g)), 3)] + [round(float(x), 3) for x in tn] + [round(float(np.exp(fk)), 3)]
            aa = row(L); S9 = [(q['from'], q['to']) if i + 1 < len(SH[f]) else (q['from'], 1e4) for i, q in enumerate(SH[f])] if f in SH else [(0, 1e4)]
            for t0, t1 in S9:
                M = L[(T >= t0 - 1e-3) & (T < t1)]
                if not len(M): continue
                q = row(M); q[0] = round(float(np.clip(q[0], aa[0] * np.exp(-2.6), aa[0] * np.exp(1.6))), 3); Q = q + [round(t0, 4), round(t1, 4)]; tt = M[:, 0]      # (a shot that shows mostly what this light does not touch, a sky, a car's cabin, is pushed on and on for nothing: never further from its film than three times)
                if len(M) > 6 and tt[-1] - tt[0] > .55:
                    # (WHERE THE LENS TURNS FAST, OR HIS OWN PICTURE JUMPS, the level goes as they do, 31 Dec 2026: a corridor and the room it leads to stood at one level, twice too bright and half too dark; between, as slowly as an eye)
                    V = np.full((len(M), 5), np.nan); dt = np.maximum(np.diff(tt), 1e-3); lk, cm = M[:, 7:10], M[:, 10:13]; turn = np.degrees(np.arccos(np.clip((lk[1:] * lk[:-1]).sum(1) / np.maximum(1e-6, np.linalg.norm(lk[1:], axis=1) * np.linalg.norm(lk[:-1], axis=1)), -1, 1))) / dt; go = np.linalg.norm(np.diff(cm, axis=0), axis=1) / dt
                    cutt = (turn > 38) | (go > 3.2) | np.array([abs(M[i + 1, 6] - M[i, 6]) > .3 and abs(np.median(M[i + 1:i + 6, 1]) - np.median(M[max(0, i - 4):i + 1, 1])) > .2 for i in range(len(M) - 1)]); SG = []; a0 = 0
                    for i in range(len(M) - 1):
                        if cutt[i]: SG.append((a0, i + 1)); a0 = i + 1
                    SG = [g for g in SG + [(a0, len(M))] if g[1] - g[0] >= 2] or [(0, len(M))]; inn = np.zeros(len(M), bool)
                    for g in SG: inn[g[0]:g[1]] = True
                    for k, (x0, x1) in enumerate(((lo, hi), (np.log(C0), np.log(C1)), (np.log(C0), np.log(C1)), (np.log(C0), np.log(C1)), (flo, fhi))):
                        v = M[:, k + 1]; ok = np.isfinite(v)
                        if ok.sum() < 8: V[:, k] = np.log(q[k]); continue
                        v = np.interp(tt, tt[ok], v[ok]); mv = np.log(q[k])
                        if k == 0:
                            for g0, g1 in SG: z = v[g0:g1]; mz = float(np.median(z)); z = np.clip(z, mz - .7, mz + .7); V[g0:g1, 0] = slow(tt[g0:g1], np.clip(soft(tt[g0:g1], med(z, 6), .8), x0, x1), .3)
                        else: v = np.clip(v, mv - .5, mv + .5) if k == 4 else v; v = soft(tt, med(v, 6), .8 if k == 4 else 1.4); V[:, k] = slow(tt, np.clip(v, x0, x1), (.3, .12, .12, .12, .35)[k])
                    V, tt = V[inn], tt[inn]
                    I = keys(tt, V * np.array([1, 1.3, 1.3, 1.3, .7]), .06); rng = V.max(0) - V.min(0)
                    if rng[0] > .1 or rng[4] > .16 or rng[1:4].max() > .07: Q.append([[round(float(tt[i]), 2)] + [round(float(np.exp(x)), 3) for x in V[i]] for i in I])
                SS.append(Q)
            OUT.setdefault(p, {})[f'{f}.{h}'] = {'a': aa, 's': SS} if SS else aa
    if os.environ.get('DUMP'): os.makedirs(os.environ['DUMP'], exist_ok=True); json.dump(DU, open(os.environ['DUMP'] + f'/{c}.json', 'w'))
    # play: each place and hour by all of it, a phase of its own where it stands apart
    for p, h in sorted({(k[0], k[1]) for k in PL}):
        D = {k[2]: np.array(v, float) for k, v in PL.items() if k[:2] == (p, h)}; lo, hi = np.log(.18), np.log(DEEP.get((c, p), HI)); flo, fhi = np.log(DIMF.get((c, p), .4)), np.log(BRIGHT.get((c, p), 2.4))
        def row(M, d):
            fin = lambda v, x: float(np.nanmedian(v)) if np.isfinite(v).sum() > 6 else x; g = float(np.clip(np.median(M[:, 1]), lo, hi)); tn = np.exp([fin(M[:, k], np.log(d[k - 1])) for k in (2, 3, 4)]); tn = np.clip(tn / (tn @ W), C0, C1); return [round(float(np.exp(g)), 3)] + [round(float(x), 3) for x in tn] + [round(float(np.exp(np.clip(fin(M[:, 5], np.log(d[4])), flo, fhi))), 3)]
        old = FGc.get(p, {}).get(f'play.{h}') or FGc.get(p, {}).get('play'); old = five(old['a'] if isinstance(old, dict) else old) if old else [1.] * 5; big = [v for v in D.values() if len(v) >= 12]
        if not big: continue
        allr = row(np.concatenate([v[np.linspace(0, len(v) - 1, 120).astype(int)] if len(v) > 120 else v for v in big]), old); OUT.setdefault(p, {})[f'play.{h}'] = allr
        for ph, v in D.items():
            if not ph or len(v) < 12: continue
            r = row(v, allr)
            if abs(np.log(r[0] / allr[0])) > .08 or max(abs(np.log(r[k] / allr[k])) for k in (1, 2, 3)) > .05 or abs(np.log(r[4] / allr[4])) > .16: OUT[p][f'play@{ph}.{h}'] = r
    return c, OUT, say
def judge(H, S1, S2, T1, T2, F1, F2, O):      # (two builds, each drawn whole: S1, S2 their pictures, T1, T2 what filmtrue.py wrote of them, F1, F2 the levels they were made with. Shot by shot, phase by phase, the one that stands nearer to his stays, by the very measure he is held to; and what neither has reached is moved by what the step from the one to the other did to it. A light that does not move a picture is pushed no further)
    G1, G2 = json.load(open(F1)), json.load(open(F2)); G = json.loads(json.dumps(G2)); n = [0, 0, 0, 0]; E0 = [0, 0, 0, 0]
    for c in sorted(os.listdir(S2)):
        if not os.path.exists(f'{T1}/{c}.json') or not os.path.exists(f'{T2}/{c}.json'): continue
        A, B = json.load(open(f'{T1}/{c}.json')), json.load(open(f'{T2}/{c}.json')); own = (G1.get(c, {}).get('own') or {}); by = {}
        for nm in A:
            fl = f'{S1}/{c}/{nm}.json'
            if not os.path.exists(fl): continue
            J = json.load(open(fl)); q9 = nm.rsplit('-', 1)[0]; play = q9.startswith(('phase_', 'play_')); f = 'play' if play else NM.get(q9, q9); X, Y = A[nm], B.get(nm); L2 = {round(t, 1): i for i, t in enumerate(Y['at'])} if Y else {}
            for i, t in enumerate(X['at']):
                if i >= len(J.get('lit') or []): break
                j = J['lit'][i]; w = j and j.get('w')
                if not w or w[0] is None or w[0] < 0 or X['his'][i][0] < 1.5: continue
                if not play and (asked(c, q9, t) or any(x <= t < y for x, y in own.get(f, []))): continue
                ph = str(j.get('ph') or '').split(':')[0] or (q9.split('_')[1] if q9.startswith('phase_') else None); k = L2.get(round(t, 1)); by.setdefault((str(w[0]), f, w[1], ph if play else None), []).append((t, X['his'][i], X['now'][i], Y['now'][k] if k is not None else None))
        e = lambda h, v: min(abs(v[0] - h[0]) / 9, 3) + .8 * min(float(np.hypot(v[1] - h[1], v[2] - h[2])) / 7, 3)
        def settle(L, g1, g2):      # -> which of the two, and how much more of it
            U = [x for x in L if x[3]]; E1 = float(np.mean([e(x[1], x[2]) for x in L]))
            if len(U) < max(3, len(L) * .5): return 1, 1., E1, E1
            E1 = float(np.mean([e(x[1], x[2]) for x in U])); E2 = float(np.mean([e(x[1], x[3]) for x in U])); b = 2 if E2 <= E1 + .02 else 1; d = float(np.log(g2 / g1)); s = float(np.mean([x[3][0] - x[2][0] for x in U])) / d if abs(d) > .07 else None; D = float(np.median([x[1][0] - x[2 + (b == 2)][0] for x in U])); m = float(np.mean([x[1][0] for x in U]))
            if s is None: s = (m + 16) / 3 * .8
            return b, (1. if s < 3 or abs(D) < 2 else float(np.exp(np.clip(.85 * D / s, -.45, .45)))), E1, E2
        for (p, f, h, ph), L in by.items():      # (a film drawn twice in one sitting, e5c1's keepsake, gives its moments twice over: in their order first)
            L.sort(key=lambda x: x[0])
            lo, hi = .18, DEEP.get((c, p), HI); P1, P2 = G1.get(c, {}).get(p, {}), G2.get(c, {}).get(p, {})
            if f == 'play':
                g1, g2 = level(P1, f, h, 0, ph), level(P2, f, h, 0, ph); b, k, E1, E2 = settle(L, g1[0], g2[0]); r = list(g2 if b == 2 else g1); r[0] = float(np.clip(r[0] * k, lo, hi)); G.setdefault(c, {}).setdefault(p, {})[f'play@{ph}.{h}' if ph else f'play.{h}'] = [round(x, 3) for x in r]; n[b] += 1; E0[0] += E1 * len(L); E0[1] += min(E1, E2) * len(L); E0[2] += len(L); continue
            q = G[c].get(p, {}).get(f'{f}.{h}')
            if not isinstance(q, dict): continue
            for i, S in enumerate(q['s']):
                M = [x for x in L if S[5] <= x[0] < S[6]]
                if len(M) < 3: continue
                tm = M[len(M) // 2][0]; g1, g2 = level(P1, f, h, tm), level(P2, f, h, tm); b, k, E1, E2 = settle(M, float(np.exp(np.mean([np.log(level(P1, f, h, x[0])[0]) for x in M[::5]]))), float(np.exp(np.mean([np.log(level(P2, f, h, x[0])[0]) for x in M[::5]]))))
                if b == 1:      # (the row it had, on the exact cuts, its inner moments with it)
                    o = P1.get(f'{f}.{h}') or P1.get(f); w = next((x for x in o['s'] if x[5] <= tm < x[6]), None) or next((x for x in o['s'] if x[5] - .1 <= tm < x[6] + .1), None) if isinstance(o, dict) else None; R9 = [*g1, S[5], S[6]] if not w else [*five(w), S[5], S[6], *([[list(z) for z in w[7]]] if len(w) > 7 and w[7] else [])]
                else: R9 = json.loads(json.dumps(S))
                R9[0] = float(np.clip(R9[0] * k, lo, hi))
                if len(R9) > 7 and R9[7]:
                    for z in R9[7]: z[1] = round(float(np.clip(z[1] * k, lo, hi)), 3)
                q['s'][i] = [round(x, 4) if not isinstance(x, list) else x for x in R9]; n[b] += 1; n[3] += k != 1; E0[0] += E1 * len(M); E0[1] += min(E1, E2) * len(M); E0[2] += len(M)
    json.dump(G, open(O, 'w'), separators=(',', ':')); print(f'JUDGED: {n[2]} shots and phases by the new level, {n[1]} by the one before, {n[3]} of them moved a little further; off by {E0[0] / max(1, E0[2]):.3f} before, {E0[1] / max(1, E0[2]):.3f} now')
if __name__ == '__main__':
    if sys.argv[1] == 'judge': judge(*sys.argv[2:10]); sys.exit()
    if sys.argv[1] == 'merge':
        N = json.load(open(sys.argv[2])); G = json.load(open(GF)); want = sys.argv[3:]
        # (31 Dec 2026: the colour of every point is his own picture's since then (src/place/index.mjs, plHis), and what this measure says of a colour is mostly the sky's: only how much light is taken from it)
        def white(q): q[1] = q[2] = q[3] = 1; [z.__setitem__(slice(2, 5), [1, 1, 1]) for z in (q[7] if len(q) > 7 and q[7] else [])]
        for P in N.values():
            for F in P.values():
                for v in F.values(): [white(q) for q in ([v['a'], *v['s']] if isinstance(v, dict) else [v])]
        for c, P in N.items():
            if want and c not in want: continue
            for p, F in P.items():
                D = G.setdefault(c, {}).setdefault(p, {})
                for k, v in F.items():
                    # (what he asked to have changed: the shots it covers keep the rows they had)
                    if isinstance(v, dict) and isinstance(D.get(k), dict): keep = [q for q in D[k]['s'] if asked(c, k.split('.')[0], (q[5] + min(q[6], q[5] + 2)) / 2) and not any(abs(q[5] - x[5]) < .2 for x in v['s'])]; v = {'a': v['a'], 's': sorted(v['s'] + keep, key=lambda q: q[5])}
                    D[k] = v
                if any(k.startswith('play') for k in F):
                    for k in [k for k in D if k.startswith('play') and k not in F]: del D[k]
        json.dump(G, open(GF, 'w'), separators=(',', ':')); print('laid in:', len(N), 'chapters,', os.path.getsize(GF) // 1024, 'KB'); sys.exit()
    A, B, O = sys.argv[1:4]; CH = sys.argv[4:] or sorted(d for d in os.listdir(B) if os.path.isdir(f'{B}/{d}')); RES = {}
    with ProcessPoolExecutor(int(os.environ.get('JOBS', 8))) as ex:
        for c, o, say in ex.map(chapter, [(A, B, c) for c in CH]): RES[c] = o; print(c, sum(len(v) for v in o.values()), 'films and hours,', sum(len(x['s']) for v in o.values() for x in v.values() if isinstance(x, dict)), 'shots,', sum(len(q) > 7 for v in o.values() for x in v.values() if isinstance(x, dict) for q in x['s']), 'of them moving;', '; '.join(say[:3]))
    json.dump(RES, open(O, 'w'), separators=(',', ':')); print('FILMLEVEL', len(RES), 'chapters,', os.path.getsize(O) // 1024, 'KB')
