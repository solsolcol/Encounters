# tools/face/facelook.py <out.jpg> <tags, or all> <dump of a head> [<dump of another>] [YAW=18 K=5 HW=88 ASP=1.12 CY=0] · STRONG FACES OF A FINISHED HEAD, ONE UNDER THE OTHER (R180): each face of w.json (faceraw.mjs: rest and eight strong ones, as the game itself drives
#   that head) drawn from the finished file as the game draws it, its skin's light turned in its own area, its lids and lashes, its mouth with every correction. A dump: facedump.mjs and faceraw.mjs into one folder. Two dumps: before over after.
import os, sys, json, numpy as np; T_ = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, T_)
import facedraw as FD, facedots as DT; from PIL import Image, ImageDraw, ImageFont
class Look(FD.Head):
    def __init__(s, d):
        FD.Head.__init__(s, d); s.f = DT.Face(d); f = s.f; q = s.P['face']; s.w = {r['tag']: dict(zip(json.load(open(d + '/w.json'))['names'], r['w'])) for r in json.load(open(d + '/w.json'))['rec']}; g, M = f.g, f.M; n = M['pieces']['mouth']['n']; nm = M['pieces']['mouth']['names']; s.mt = {k: g('t%d' % i, 3, 'mouth') for i, k in enumerate(nm)}; s.lt = {k: g('t%d' % i, 3, 'lid') for i, k in enumerate(M['pieces']['lid']['names'])}
        fp = f.fix if f.bo is not None else f.ix; s.P['face'] = dict(pos=f.pos, ix=np.ascontiguousarray(fp), nor=f.nor, uv=f.uv[:f.n], uv1=g('uv1', 2), m=np.zeros((f.n, 11, 3), np.float32), mn=None); s.P['mouth'] = dict(pos=g('pos', 3, 'mouth'), ix=np.ascontiguousarray(g('ix', 3, 'mouth').astype(np.int32)), nor=g('nor', 3, 'mouth'), col=g('col', 3, 'mouth'), m=None); s.lp = g('pos', 3, 'lid'); s.k = {}
        s.bl = g('t%d' % f.names.index('blink'), 3)
    def posed(s, k, piece):
        f = s.f; w = np.array([s.k.get(n, 0.0) for n in f.names], np.float32); b = float(s.k.get('blink', 0))
        if piece == 'face':
            w0 = w.copy(); w0[f.names.index('blink')] = 0; V, N = f.posed(w0); V, N = V[:f.n], N[:f.n]
            if b > 0: V = V + s.bl * s.share(V + s.bl * b, b)[:, None]
            return V.astype(float) * s.SC, N
        if piece == 'lid':
            V = s.lp.astype(float).copy()
            for n, t in s.lt.items(): V += t * (4 * b * (1 - b) if n == 'blinkHalf' else s.k.get(n, 0.0))
            return V * s.SC, s.P['lid'].get('nor')
        if piece == 'mouth':
            V = s.P['mouth']['pos'].astype(float).copy(); dz = np.zeros(len(V)); am = lambda n: (s.k.get(n, 0) * 2 if n in f.names else s.k.get(n + 'Left', 0) + s.k.get(n + 'Right', 0))
            for n, t in s.mt.items():
                if n[0] == '+': x, y = n[1:].split('+'); q = min(1.0, 0.25 * am(x) * am(y)); dz = np.minimum(dz, t[:, 2] * q) if q > 1e-3 else dz
                elif s.k.get(n): V += t * s.k[n]
            V[:, 2] += dz; return V * s.SC, s.P['mouth']['nor']
        return FD.Head.posed(s, {}, piece)
    def pic(s, k, yaw, C, hw, K, **q): s.k = k; return s.draw({'blink': k.get('blink', 0.0)}, yaw, C, hw, K, **q)[0]
if __name__ == '__main__':
    E = lambda n, d: float(os.environ.get(n, d)); out, tags = sys.argv[1:3]; H = [Look(d) for d in sys.argv[3:]]; ft = ImageFont.load_default(26); T = list(H[-1].w) if tags == 'all' else tags.split(','); rows = []
    for j, h in enumerate(H):
        p = h.f.pos * h.SC; C = np.array([np.median(p[:, 0]), p[:, 1].min() + 0.52 * np.ptp(p[:, 1]) + E('CY', 0) / 1000, p[:, 2].max() - 0.06]); r = []
        for t in T: a = Image.fromarray((np.clip(h.pic(h.w.get(t, {}), E('YAW', 18), C, E('HW', 88), E('K', 5), asp=E('ASP', 1.12), ss=2), 0, 1) * 255).astype(np.uint8)); ImageDraw.Draw(a).text((10, 8), t + ('' if len(H) < 2 else ', before' if j == 0 else ', after'), fill=(255, 235, 120), font=ft); r.append(a)
        rows.append(r)
    w, hh = rows[0][0].size; m = Image.new('RGB', (w * len(T), hh * len(rows))); [m.paste(a, (w * i, hh * j)) for j, r in enumerate(rows) for i, a in enumerate(r)]; m.save(out, quality=92); print(out.split('/')[-1], m.size)
