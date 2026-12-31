#!/usr/bin/env python3
"""filmlevel.py <folder his> <folder new> <out.json> [chapter ..] · EVERY MOMENT AS BRIGHT, AND OF THE COLOUR, AS HE MADE IT, BY EVERY PICTURE OF IT (31 Dec 2026). hisfilm.py set each shot's level by the two or three stills there were of it: between them whole stretches stood too dark or too bright, a level nobody had measured stood at an hour of the light no still had met, and a phase of play was blue.
   Here the films themselves say it, ten pictures a second, his and the new one by the same clock (tools/gpu/hsame.mjs SMALL=10 WALK=1), each picture with the place and the hour of the light it stands in, where the lens is and where the heads are. For every shot (his own cuts, to the thousandth: cuts.py), in each place and hour it stands in, the level goes with the film as slowly as an eye: a passing back, a flash, a flicker of his lamps moves nothing.
   Play: each phase in each place and hour by all the pictures of a walk through it: `play.<hour>`, and `play@<phase>.<hour>` where a phase stands apart.
   Written: <out.json>: { chapter: { place: { film.hour: row | { a: row, s: [[how much, red, green, blue, the people's own, from, to, [[second, the same five] ..]] ..] } } } } for src/place/filmgain.json (merge: filmlevel.py merge <out.json> [chapter ..]; `own`, the shots left in his own light, is kept). What he asked to have changed (shotlist.py ASKED) keeps its level: his old picture is no measure of it.
   Then once more on the build made with it (DUMP=<folder> each time), and: filmlevel.py judge <dump before> <dump after> <filmgain before> <filmgain after> <out>: shot by shot the nearer of the two stays.
     FG=<the filmgain.json the new build was made with, src/place/filmgain.json>    JOBS=<at a time, 8>"""
import sys, os, json, glob, numpy as np, cv2
from concurrent.futures import ProcessPoolExecutor
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, R + '/tools/place'); from shotlist import shots, asked, NM
GF = R + '/src/place/filmgain.json'; W = np.array([.2126, .7152, .0722], np.float32); STEP = float(os.environ.get('STEP', .9)); FG = json.load(open(os.environ.get('FG') or GF))
BRIGHT = {('e5c4', '1'): 2.5, ('e5c4', '2'): 2.5, ('e5c4', '3'): 2.5}; DEEP = {('ch2', '0'): 5., ('e5c4', '1'): 6., ('e5c4', '2'): 6., ('e5c3', '1'): 8.}
LUT = np.arange(256) / 255.; LUT = np.where(LUT <= .04045, LUT / 12.92, ((LUT + .055) / 1.055) ** 2.4).astype(np.float32)
def off(a, b, m):      # (his over the new one: how much light by the middle point, never more than what is lit well can take; and which colour, by what is lit in both)
    la, lb = a @ W, b @ W; k = m & (np.maximum(la, lb) > .0035) & (np.minimum(la, lb) < .82)
    if k.sum() < 150: return None
    x, y = a[k] + 1.2e-3, b[k] + 1.2e-3; lx, ly = x @ W, y @ W; q = np.log(lx / ly); r = float(np.median(q))
    if r > 0: r = min(r, float(np.percentile(q, 14)) + .9)
    kb = np.minimum(lx, ly) > .012
    if kb.sum() < 150: return r, None
    wq = np.sqrt(np.minimum(lx[kb], ly[kb])); return r, (np.log((x[kb] / lx[kb][:, None]) / (y[kb] / ly[kb][:, None])).clip(-1, 1) * wq[:, None]).sum(0) / wq.sum()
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
    while len(I) < 40:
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
            if sat(a) < .06 or sat(b) < .04: continue      # (Spirit Vision, a memory, a blow: a picture without colour, some a negative)
            room, bd = masks(j, h9, wd); q = off(a, b, room & live) or off(a, b, live); fk = folk(a, b, bd & live)
            if q is None: continue
            ph = str(j.get('ph') or '').split(':')[0] or None; DU.append((f, t, str(w[0]), w[1], ph or '', round(q[0], 4), *([None] * 3 if q[1] is None else [round(float(x), 4) for x in q[1]]), None if fk is None else round(fk, 4))); L = level(FGc.get(str(w[0]), {}), f, w[1], t, ph); LG = np.log(np.maximum(L, 1e-3))
            (PL if play else REC).setdefault((str(w[0]), w[1], ph) if play else (str(w[0]), w[1]), []).append((t, LG[0] + q[0] * STEP, *([np.nan] * 3 if q[1] is None else (LG[1:4] + q[1] * .75)), np.nan if fk is None else LG[4] + fk * STEP))
        if play: continue
        for (p, h), L in REC.items():
            L = np.array(L, float); T = L[:, 0]; lo, hi = np.log(.25), np.log(DEEP.get((c, p), 3.4)); flo, fhi = np.log(.6), np.log(BRIGHT.get((c, p), 1.6)); old = FGc.get(p, {}).get(f'{f}.{h}') or FGc.get(p, {}).get(f); base = five(old['a'] if isinstance(old, dict) else old) if old else [1.] * 5; SS = []
            fin = lambda v, d: float(np.nanmedian(v)) if np.isfinite(v).any() else d
            def row(M):
                g = float(np.clip(np.median(M[:, 1]), lo, hi)); tn = np.exp([fin(M[:, k], float(np.log(base[k - 1]))) for k in (2, 3, 4)]); tn = np.clip(tn / (tn @ W), .82, 1.22); fk = float(np.clip(fin(M[:, 5], np.log(base[4])), flo, fhi)); return [round(float(np.exp(g)), 3)] + [round(float(x), 3) for x in tn] + [round(float(np.exp(fk)), 3)]
            aa = row(L); S9 = [(q['from'], q['to']) if i + 1 < len(SH[f]) else (q['from'], 1e4) for i, q in enumerate(SH[f])] if f in SH else [(0, 1e4)]
            for t0, t1 in S9:
                M = L[(T >= t0 - 1e-3) & (T < t1)]
                if not len(M): continue
                q = row(M); q[0] = round(float(np.clip(q[0], aa[0] * np.exp(-1.1), aa[0] * np.exp(1.1))), 3); Q = q + [round(t0, 4), round(t1, 4)]; tt = M[:, 0]      # (a shot that shows mostly what this light does not touch, a sky, a car's cabin, is pushed on and on for nothing: never further from its film than three times)
                if len(M) > 12 and tt[-1] - tt[0] > 1.5:
                    V = np.full((len(M), 5), np.nan)
                    for k, (x0, x1) in enumerate(((lo, hi), (np.log(.82), np.log(1.22)), (np.log(.82), np.log(1.22)), (np.log(.82), np.log(1.22)), (flo, fhi))):
                        v = M[:, k + 1]; ok = np.isfinite(v)
                        if ok.sum() < 8: V[:, k] = np.log(q[k]); continue
                        v = np.interp(tt, tt[ok], v[ok]); mv = np.log(q[k]); v = np.clip(v, mv - .5, mv + .5) if k in (0, 4) else v; v = soft(tt, med(v, 6), .8 if k in (0, 4) else 1.4); V[:, k] = slow(tt, np.clip(v, x0, x1), (.3, .12, .12, .12, .35)[k])
                    I = keys(tt, V * np.array([1, 1.3, 1.3, 1.3, .7]), .06); rng = V.max(0) - V.min(0)
                    if rng[0] > .1 or rng[4] > .16 or rng[1:4].max() > .07: Q.append([[round(float(tt[i]), 2)] + [round(float(np.exp(x)), 3) for x in V[i]] for i in I])
                SS.append(Q)
            OUT.setdefault(p, {})[f'{f}.{h}'] = {'a': aa, 's': SS} if SS else aa
    if os.environ.get('DUMP'): os.makedirs(os.environ['DUMP'], exist_ok=True); json.dump(DU, open(os.environ['DUMP'] + f'/{c}.json', 'w'))
    # play: each place and hour by all of it, a phase of its own where it stands apart
    for p, h in sorted({(k[0], k[1]) for k in PL}):
        D = {k[2]: np.array(v, float) for k, v in PL.items() if k[:2] == (p, h)}; lo, hi = np.log(.25), np.log(DEEP.get((c, p), 3.4)); flo, fhi = np.log(.6), np.log(BRIGHT.get((c, p), 1.6))
        def row(M, d):
            fin = lambda v, x: float(np.nanmedian(v)) if np.isfinite(v).sum() > 6 else x; g = float(np.clip(np.median(M[:, 1]), lo, hi)); tn = np.exp([fin(M[:, k], np.log(d[k - 1])) for k in (2, 3, 4)]); tn = np.clip(tn / (tn @ W), .82, 1.22); return [round(float(np.exp(g)), 3)] + [round(float(x), 3) for x in tn] + [round(float(np.exp(np.clip(fin(M[:, 5], np.log(d[4])), flo, fhi))), 3)]
        old = FGc.get(p, {}).get(f'play.{h}') or FGc.get(p, {}).get('play'); old = five(old['a'] if isinstance(old, dict) else old) if old else [1.] * 5; big = [v for v in D.values() if len(v) >= 12]
        if not big: continue
        allr = row(np.concatenate([v[np.linspace(0, len(v) - 1, 120).astype(int)] if len(v) > 120 else v for v in big]), old); OUT.setdefault(p, {})[f'play.{h}'] = allr
        for ph, v in D.items():
            if not ph or len(v) < 12: continue
            r = row(v, allr)
            if abs(np.log(r[0] / allr[0])) > .08 or max(abs(np.log(r[k] / allr[k])) for k in (1, 2, 3)) > .05 or abs(np.log(r[4] / allr[4])) > .16: OUT[p][f'play@{ph}.{h}'] = r
    return c, OUT, say
def judge(D1, D2, F1, F2, O):      # (the level before and the level after, each by how far its own pictures stand from his: shot by shot, phase by phase, the better one is kept: what this light does not touch is pushed no further, and nothing is made worse)
    G1, G2 = json.load(open(F1)), json.load(open(F2)); back = kept = 0; E = lambda L: float(np.mean([min(abs(x[5]), 1.2) for x in L])) + .5 * float(np.mean([sum(abs(v) for v in x[6:9]) / 3 for x in L if x[6] is not None] or [0])) + .25 * float(np.mean([min(abs(x[9]), 1.2) for x in L if x[9] is not None] or [0])); a0 = a1 = n0 = 0
    for fn in sorted(glob.glob(D2 + '/*.json')):
        c = os.path.basename(fn)[:-5]; X, Y = json.load(open(f'{D1}/{c}.json')), json.load(open(fn)); by = {}
        for k, Z in ((0, X), (1, Y)):
            for x in Z: by.setdefault((x[2], x[0], x[3], x[4] if x[0] == 'play' else ''), ([], []))[k].append(x)
        for (p, f, h, ph), (U, V) in by.items():
            if f == 'play':
                if len(U) < 8 or len(V) < 8: continue
                e1, e2 = E(U), E(V); a0 += e1 * len(V); a1 += min(e1, e2) * len(V); n0 += len(V)
                if e2 > e1 + .015: k = f'play@{ph}.{h}' if ph else f'play.{h}'; G2.setdefault(c, {}).setdefault(p, {})[k] = [round(x, 3) for x in level(G1.get(c, {}).get(p, {}), 'play', h, 0, ph or None)]; back += 1; print(f'{c} {p} {k}: the level before kept ({e1:.2f} -> {e2:.2f})')
                else: kept += 1
                continue
            q = G2.get(c, {}).get(p, {}).get(f'{f}.{h}'); o = G1.get(c, {}).get(p, {}).get(f'{f}.{h}') or G1.get(c, {}).get(p, {}).get(f)
            if not isinstance(q, dict): continue
            for i, S in enumerate(q['s']):
                u, v = [x for x in U if S[5] <= x[1] < S[6]], [x for x in V if S[5] <= x[1] < S[6]]
                if len(u) < 3 or len(v) < 3: continue
                e1, e2 = E(u), E(v); a0 += e1 * len(v); a1 += min(e1, e2) * len(v); n0 += len(v)
                if e2 > e1 + .015: r = level({f: o} if o is not None else {}, f, h, (max(S[5], v[0][1]) + v[-1][1]) / 2); q['s'][i] = [round(x, 3) for x in r] + S[5:7]; back += 1; print(f'{c} {p} {f}.{h} {S[5]:.1f}s: the level before kept ({e1:.2f} -> {e2:.2f})')
                else: kept += 1
    json.dump(G2, open(O, 'w'), separators=(',', ':')); print(f'JUDGED: {kept} shots and phases nearer to his now or as near, {back} given back the level they had; how far off on the mean: {a0 / n0:.3f} before, {a1 / n0:.3f} now')
if __name__ == '__main__':
    if sys.argv[1] == 'judge': judge(*sys.argv[2:7]); sys.exit()
    if sys.argv[1] == 'merge':
        N = json.load(open(sys.argv[2])); G = json.load(open(GF)); want = sys.argv[3:]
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
