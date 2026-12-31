#!/usr/bin/env python3
"""hisfilm.py <his pictures> <the new ones> [write] · EVERY FILM OF EVERY PLACE AS BRIGHT, AND OF THE COLOUR, AS HE MADE IT (30 Dec 2026, Chad's R360: "Some chapters look completely off from what i intended"). HIS is his own game before any light of mine (build 257, 26 December: photographed whole by the same tool, the same 1,026 moments), never what is live: what was live had
   drifted from it itself, in a quarter of them. The two pictures of a moment are taken from the same place through the same lens, so they are held against each other point by point: the ROOM's points (the people in it left out: where their heads are stands in log.txt, see.mjs with cams.js), and the FACES' own. For each SHOT of his (shotlist.py), in each place and hour of it, how much brighter and of what
   other colour the middle point stands is laid into src/place/filmgain.json ({ a: the film's own, s: [[how much, red, green, blue, the people's own, from, to] ..] }), which the game reads as it goes; it changes at his cuts alone. Once more after new pictures, until little is off. A moment that is another place now because he asked for it (ASKED) is measured against what is live (LIVE=<folder>)."""
import sys, os, re, glob, json, numpy as np, cv2
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); A, B = sys.argv[1:3]; LIVE = os.environ.get('LIVE'); STEP = float(os.environ.get('STEP', .85)); GF = R + '/src/place/filmgain.json'; G = json.load(open(GF)); NM = {'opening': 'intro', 'A': 'endA', 'B': 'endB', 'C': 'endC', 'D': 'endD', 'E': 'endE'}
ASKED = {'e2c1': [('opening', 0, 50)], 'e3c3': [('opening', 0, 60), ('trance', 0, 99), ('C', 0, 99)], 'e3c4': [('opening', 0, 60), ('runout', 0, 99)], 'e3c5': [('opening', 0, 30), ('card', 0, 99)], 'ch1': [('opening', 0, 44)], 'ch3': [('opening', 0, 99)]}      # (the ferry, the terminal, the parade square, the Golden Mile, the car park and the block's front: R319 to R328)
sys.path.insert(0, R + '/tools/place'); W = np.array([.2126, .7152, .0722]); X9, Y9 = 78, 169
def SHOTS(c):
    from shotlist import shots
    try: return {f: [(q['from'], q['to']) if i + 1 < len(S) else (q['from'], 1e4) for i, q in enumerate(S)] for f, S in shots(c).items()}
    except Exception as e: print(c, 'no list of his shots', e); return {}
def lin(f):
    a = cv2.imread(f)
    if a is None: return None
    a = cv2.GaussianBlur(cv2.resize(a, (X9, Y9), interpolation=cv2.INTER_AREA), (0, 0), 1.2).astype(np.float32) / 255; return np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4)[..., ::-1]
def masks(j):
    room = np.zeros((Y9, X9), bool); room[int(Y9 * .115):int(Y9 * .885), 1:-1] = True; face = np.zeros_like(room)
    if not j: return room, face
    c, f = np.array(j['cam'], float), np.array(j['look'], float); f /= np.linalg.norm(f) + 1e-9; r = np.cross(f, [0, 1, 0]); r /= np.linalg.norm(r) + 1e-9; u = np.cross(r, f); t = np.tan(np.radians(j['fov']) / 2); ys, xs = np.mgrid[0:Y9, 0:X9]
    for h in j.get('who') or []:
        d = np.array(h, float) - c; z = d @ f
        if z < .15 or z > 12: continue
        px, py = X9 / 2 + (d @ r) / (z * t) * Y9 / 2, Y9 / 2 - (d @ u) / (z * t) * Y9 / 2; q = .115 / (z * t) * Y9 / 2
        if px < -4 * q or px > X9 + 4 * q or py < -3 * q or py > Y9 + 2 * q: continue
        inn = (xs - px) ** 2 + ((ys - py) * .85) ** 2 < q * q; room &= ~(((xs - px) ** 2 + (ys - py) ** 2 < (1.9 * q) ** 2) | ((ys > py) & (np.abs(xs - px) < 3.6 * q)))
        if q > 3: face |= inn
    face[:int(Y9 * .115)] = False; face[int(Y9 * .885):] = False; return room, face
def off(a, b, m):      # (his over the new one, by the middle point: how much light, and which colour)
    la, lb = a @ W, b @ W; k = m & (np.maximum(la, lb) > .0035) & (np.minimum(la, lb) < .82)
    if k.sum() < 60: return None
    gy = lambda v: float(np.median((v.max(-1) - v.min(-1)) / (v.max(-1) + 1e-3)))
    if gy(a[k]) < .05 and gy(b[k]) < .05: return None      # (a room without colour in both: Spirit Vision and its like)
    x, y = a[k] + 1.2e-3, b[k] + 1.2e-3; lx, ly = x @ W, y @ W; q = np.log(lx / ly); r = float(np.median(q))
    # (nowhere much brighter for it: where the middle of a shot is a bowl in its own shade or a view through a window, which no lamp of the place reaches, more light only burnt what stood round it, six times over)
    if r > 0: r = min(r, float(np.percentile(q, 14)) + .9)
    # (which colour: of what is lit in both, and the more the brighter it is. By the middle point of all it was a black background's: his chairs under the striped roof stood on a purple floor, and a blanket's own dark was answered by turning the whole room orange: 31 Dec 2026)
    kb = np.minimum(lx, ly) > .012
    if kb.sum() < 60: return r, np.zeros(3), int(k.sum())
    wq = np.sqrt(np.minimum(lx[kb], ly[kb])); return r, (np.log((x[kb] / lx[kb][:, None]) / (y[kb] / ly[kb][:, None])).clip(-1, 1) * wq[:, None]).sum(0) / wq.sum(), int(k.sum())
def folk(a, b, j, fc):      # (the people's own light. A face's points where the same face stands in the same place in both pictures: its lights and darks fall together. Where they do not, somebody is a breath further on in what he does (a take runs on its own clock) and the points of his face are a wall in the other: so the first ajahn, leaning over in one and upright in the other, was sent to a fifth of his light. Then it is asked of the people's part of the picture whole, the same share of its points in both: the same cloth and skin, wherever they are)
    if not j: return None
    la, lb = a @ W, b @ W
    if fc.sum() > 25:
        x, y = np.log(la[fc] + 2e-3), np.log(lb[fc] + 2e-3); x = x - x.mean(); y = y - y.mean(); k = float((x * y).sum() / np.sqrt((x * x).sum() * (y * y).sum() + 1e-9))
        if k > .62: return off(a, b, fc)
    c, f = np.array(j['cam'], float), np.array(j['look'], float); f /= np.linalg.norm(f) + 1e-9; r = np.cross(f, [0, 1, 0]); r /= np.linalg.norm(r) + 1e-9; u = np.cross(r, f); t = np.tan(np.radians(j['fov']) / 2); ys, xs = np.mgrid[0:Y9, 0:X9]; bd = np.zeros((Y9, X9), bool)
    for h in j.get('who') or []:
        d = np.array(h, float) - c; z = d @ f
        if z < .3 or z > 6: continue
        px, py = X9 / 2 + (d @ r) / (z * t) * Y9 / 2, Y9 / 2 - (d @ u) / (z * t) * Y9 / 2; q = .115 / (z * t) * Y9 / 2
        if q < 3 or px < -q or px > X9 + q or py < -q or py > Y9 * .8: continue
        bd |= (np.abs(xs - px) < 1.9 * q) & (ys > py - 1.1 * q) & (ys < py + 5.5 * q)
    bd[:int(Y9 * .115)] = False; bd[int(Y9 * .885):] = False
    if bd.sum() < 220: return None
    P = [35, 50, 65, 78, 88]; v = np.log((np.percentile(la[bd], P) + 2e-3) / (np.percentile(lb[bd], P) + 2e-3)); return float(np.median(v)) * .8, np.zeros(3), int(bd.sum())
far = n = fo = fn = 0; BRIGHT = {('e5c4', '1'): 2.5, ('e5c4', '2'): 2.5, ('e5c4', '3'): 2.5}; DEEP = {('ch2', '0'): 5., ('e5c4', '1'): 6., ('e5c4', '2'): 6., ('e5c3', '1'): 8.}      # (where he himself lit them far brighter than the place they stand in: the wire at the fence)
for d in sorted(glob.glob(B + '/*/log.txt')):
    c = d.split('/')[-2]; by = {}; j = None
    for l in open(d):
        q = re.search(r'JS (\{.*\})', l)
        if q:
            try: j = json.loads(q[1])
            except Exception: j = None
            continue
        m = re.search(r'(' + c + r'-(.+)-phone-([\d.]+)) place (-?\d+) hour (\d+)', l)
        if not m: continue
        jj, j = j, None
        if m[4] == '-1': continue
        t = float(m[3]); ask = any(f == m[2] and a <= t <= b for f, a, b in ASKED.get(c, [])); a = lin(f'{(LIVE if ask and LIVE else A)}/{c}/{m[1]}-1.jpg'); b = lin(f'{B}/{c}/{m[1]}-1.jpg')
        if a is None or b is None: continue
        # (Spirit Vision, a blow, a memory: a picture without colour, some of them drawn as a negative, where more light is less: asked to be as bright as his they ran the wrong way, forty times over in three rounds. Such a shot keeps the light of the film's other shots)
        q9 = (a.max(-1) - a.min(-1)) / (a.max(-1) + 2e-3); rm, fc = masks(jj)
        if np.percentile(q9[Y9 // 8:-Y9 // 8], 78) < .06: by.setdefault((m[4], NM.get(m[2], m[2]), m[5]), []).append((None, None, t)); continue
        rr, ff = off(a, b, rm), folk(a, b, jj, fc)
        if rr is None and ff is None: al = np.zeros_like(rm); al[int(Y9 * .115):int(Y9 * .885), 1:-1] = True; rr = off(a, b, al)      # (somebody fills the frame and no face is in it: the medium's robe: the whole picture, then)
        by.setdefault((m[4], NM.get(m[2], m[2]), m[5]), []).append((rr, ff, t))
    SH = SHOTS(c); TOP = lambda v, a, b: float(np.clip(v, a, b))
    # (HOW FAR IT MAY GO: the light is laid in his colours already (filmpack.py), so a fifth more or less of a colour is all there is to mend. Where a shot shows mostly what this light does not touch (a sky, a view, a car's own cabin) the middle of the picture never moved, and round after round it was pushed on, to four tenths of the red and twice the blue: what little it did touch came out lavender, 30 Dec 2026)
    def step(o, L, say, wide):      # (what stands in the file moved to where his picture is: L: the moments; wide: how far it may go in one round)
        O = [x[0] for x in L if x[0]]; N = [x[1] for x in L if x[1]]; g, tn, fg = o[0], o[1:4], o[4]; r9 = c9 = f9 = None
        if O:
            r9 = float(np.median([x[0] for x in O])); c9 = np.median(np.array([x[1] for x in O]), 0); g = TOP(g * np.exp(np.clip(r9 * STEP, -wide, wide)), .25, DEEP.get((c, p), 3.4)); t = np.array(tn, float) * np.exp(np.clip(c9 * .75, -.35, .35)); t = np.clip(t / (t @ W), .82, 1.22); tn = [round(float(x), 3) for x in t]
        if N: f9 = float(np.median([x[0] for x in N])); fg = TOP(fg * np.exp(np.clip(f9 * STEP, -1.2, 1.2)), .6, BRIGHT.get((c, p), 1.6))      # (30 Dec 2026, evening: it had been let run from a fifth to four times: sixty shots with somebody lit like a lamp, the woman at his counter in e4c2 three times as bright as he had her: a room's people are lit by the room)
             # (never more: in his night road the boy was lit as by a flash, a fault of that build he had named himself: R41)
        return [round(g, 3)] + [round(float(x), 3) for x in tn] + [round(fg, 3)], r9, c9, f9
    for (p, f, h), L in sorted(by.items()):
        P = G.setdefault(c, {}).setdefault(p, {}); k = f + '.' + h; blind = not any(x[0] for x in L); o = P.get(k) or P.get(f) or [1, 1, 1, 1]; S0 = o.get('s') or [] if isinstance(o, dict) else []; o = o['a'] if isinstance(o, dict) else o; o = (list(o) if isinstance(o, list) else [o, 1, 1, 1]) + [1] * 5; o = [1, 1, 1, 1, 1] if blind else o[:5]; a9, r, col, fr = step(o, [x[:2] for x in L], '', 1.3); say = ''
        # each of his shots its own, where it stands apart from the film's middle
        S1 = []
        for t0, t1 in SH.get(f, []):
            M = [x[:2] for x in L if t0 <= x[2] < t1]
            if not M or f == 'play': continue
            was = next((q[:5] for q in S0 if abs(q[5] - t0) < .2), o); q, r2, c2, f2 = step(was, M, '', 1.6)
            if r2 is None: q = a9[:4] + (q[4:] if f2 is not None else a9[4:])
            Q9 = q + [round(t0, 2), round(t1, 2)]; ZZ = [x for x in L if t0 <= x[2] < t1 and (x[0] or x[1])]
            # (a long shot, from one thing to another without a cut: each photographed moment its own, gone to and from slowly, never more than a fifteenth a second)
            if len(ZZ) > 1 and ZZ[-1][2] - ZZ[0][2] > 5:
                K0 = next((x[7] for x in S0 if abs(x[5] - t0) < .2 and len(x) > 7), None); at = lambda t: [float(np.exp(np.interp(t, [k[0] for k in K0], np.log([k[j] for k in K0])))) for j in range(1, 6)] if K0 else was
                K = [[round(x[2], 2)] + step(at(x[2]), [x[:2]], '', 1.6)[0] for x in sorted(ZZ, key=lambda x: x[2])]
                for i, x in enumerate(sorted(ZZ, key=lambda x: x[2])):
                    if x[0] is None: K[i][1:5] = q[:4]
                    if x[1] is None: K[i][5] = q[4]
                for _ in range(6):
                    for i in range(1, len(K)):
                        w = .066 * max(K[i][0] - K[i - 1][0], .5)
                        for j in (1, 5):
                            u, v = np.log(K[i - 1][j]), np.log(K[i][j])
                            if abs(v - u) > w: m9 = (u + v) / 2; d9 = np.sign(v - u) * w / 2; K[i - 1][j], K[i][j] = round(float(np.exp(m9 - d9)), 3), round(float(np.exp(m9 + d9)), 3)
                        for j in (2, 3, 4):
                            u, v = np.log(K[i - 1][j]), np.log(K[i][j]); w2 = w * .6
                            if abs(v - u) > w2: m9 = (u + v) / 2; d9 = np.sign(v - u) * w2 / 2; K[i - 1][j], K[i][j] = round(float(np.exp(m9 - d9)), 3), round(float(np.exp(m9 + d9)), 3)
                if max(abs(np.log(k[1] / q[0])) for k in K) > .08 or max(abs(np.log(k[5] / q[4])) for k in K) > .12: Q9.append(K)
            S1.append(Q9); n += 1; bad = r2 is not None and (abs(r2) > .22 or np.abs(c2).max() > .18); far += bad; bf = f2 is not None and abs(f2) > .28; fn += f2 is not None; fo += bf
            if bad or bf: say += f'  {t0:.1f}-{t1:.1f}s' + (f' room x{np.exp(r2):.2f} ' + '/'.join('%.2f' % v for v in np.exp(c2)) if bad else '') + (f' faces x{np.exp(f2):.2f}' if bf else '')
        if f == 'play' or not S1:
            n += 1; bad = r is not None and (abs(r) > .22 or np.abs(col).max() > .18); far += bad
            if bad: say += f' room x{np.exp(r):.2f} ' + '/'.join('%.2f' % v for v in np.exp(col))
        P[k] = {'a': a9, 's': S1} if S1 else a9
        if say: print(f'{c:5s} place {p} {k:11s}' + say)
print(far, 'of', n, 'shots still off;', fo, 'of', fn, 'with faces off')
if 'write' in sys.argv: json.dump(G, open(GF, 'w'), separators=(',', ':'))
