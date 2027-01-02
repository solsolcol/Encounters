"""road.py · THE ROAD OUTSIDE THE TEMPLE'S GATE, AS SUCH A ROAD REALLY IS (2 Jan 2027, Chad's R391, R344 "The actual entire environment, buildings, interior, exterior, outside, other outside buildings, basically everything", R346). Episode 3 chapters 1 and 2: whoever turned round inside the gate saw one brown strip on a bare
plain. Now: the concrete before the wall with its alms stall and its breakfast stall, the road between red and white kerbs, a row of shophouses in the morning sun, a garden wall of pierced blocks and an old house under its tiles, the poles with their bundled wires, a cross street and the town's own hills.
The gate, the wall and the road's line stand where his stood (src/chapters/e3/e3c1.js: the gate at z 15, his road ten metres wide from it southward); nothing crosses before the gate, so that his walk in sees it as he shot it.
From photographs (looked at on the working machine, never committed): a visitor's page of Wat Hat Yai Nai in Songkhla (dhammapath.blogspot.com, May 2025): the gate from its road with red and white kerbs, great plant pots and a parked pickup, the houses round it, the market under tarpaulins by its other gate; a cyclist's village roads (cycleblaze.com).
   python road.py look|bake|out|env|behind [camera ..]"""
import os, sys, math, random
D9 = os.path.dirname(os.path.abspath(__file__)); YARD = '/home/user/Encounters/masters/up/e4c1/yard/yard.py'; __file__ = YARD; src_ = open(YARD, encoding='utf-8').read(); exec(compile(src_[:src_.index('def ways(p):')], 'yard.py', 'exec'), globals()); __file__ = D9 + '/road.py'
O = '/home/user/obja/glb/'; F_ = G + 'fonts/'; R9 = random.Random(7)
SIGN = [('ร้านสังฆทาน · ดอกไม้สด', '#e9a21f', '#7a2410'), ('ข้าวแกงปักษ์ใต้', '#f3efe2', '#9c2a1c'), ('กาแฟโบราณ', '#4a2c1a', '#f0d9a8'), ('ร้านขายของชำ', '#1f5f8f', '#ffffff'), ('ซ่อมรถจักรยานยนต์', '#f0c419', '#20242a'), ('ตัดผมชาย', '#f5f5f2', '#1d3f7a'), ('ร้านขายยา', '#f6f8f6', '#1a7a4a'), ('ซักอบรีด', '#2f86a8', '#ffffff'),
        ('ก๋วยเตี๋ยวเรือ', '#a8321f', '#ffe9b0'), ('เครื่องเขียน', '#f2f2ee', '#b0321f'), ('ตัดเย็บเสื้อผ้า', '#6a4a7a', '#f6ecd8'), ('ให้เช่า', '#ffffff', '#c41a10'), ('หมูปิ้ง · ข้าวเหนียว', '#c8441f', '#fff0c8'), ('ที่จอดรถ', '#2a4f8f', '#ffffff')]
def prints():
    """the shops' boards, the temple's own banner, the stripes of a tarpaulin: right Thai, set by a real shaper"""
    from PIL import Image, ImageDraw, ImageFont; W = Image.new('RGB', (2048, 2048), (214, 210, 198)); d = ImageDraw.Draw(W); C = {}; L = ImageFont.Layout.RAQM
    def cell(n, x, y, w, h): C[n] = (x / 2048, 1 - (y + h) / 2048, (x + w) / 2048, 1 - y / 2048); return x, y, w, h
    def fit(t, s, w, f='Kanit-SemiBold.ttf'):
        while d.textlength(t, font=ImageFont.truetype(F_ + f, s, layout_engine=L), language='th') > w and s > 14: s -= 2
        return ImageFont.truetype(F_ + f, s, layout_engine=L)
    for i, (t, bg, fg) in enumerate(SIGN): x, y, w, h = cell('s%d' % i, (i % 2) * 1024 + 2, (i // 2) * 184 + 2, 1020, 180); d.rectangle((x, y, x + w, y + h), fill=bg); d.rectangle((x + 8, y + 8, x + w - 8, y + h - 8), outline=fg, width=5); d.text((x + w / 2, y + h / 2 + 2), t, font=fit(t, 104, 900), fill=fg, anchor='mm', language='th')
    x, y, w, h = cell('ban', 2, 1292, 1480, 360); d.rectangle((x, y, x + w, y + h), fill='#e8b02e'); d.rectangle((x + 10, y + 10, x + w - 10, y + h - 10), outline='#8a4a12', width=6); d.text((x + w / 2, y + 116), 'ขอเชิญร่วมทำบุญตักบาตร', font=fit('ขอเชิญร่วมทำบุญตักบาตร', 130, 1380), fill='#6a2a10', anchor='mm', language='th'); d.text((x + w / 2, y + 256), 'ทุกเช้าวันพระ', font=fit('ทุกเช้าวันพระ', 96, 1200), fill='#3a1c10', anchor='mm', language='th')
    x, y, w, h = cell('str', 1500, 1292, 540, 360); [d.rectangle((x + k * 45, y, x + k * 45 + 44, y + h), fill='#2c6ba6' if k % 2 else '#e6e8e6') for k in range(12)]
    for n, X in (('g0', 2), ('g1', 690), ('g2', 1370)):      # a grocer's shelves
        x, y, w, h = cell(n, X, 1664, 670, 380); d.rectangle((x, y, x + w, y + h), fill=(120, 112, 98)); r = random.Random(X)
        for row in range(4):
            Y = y + row * 95; d.rectangle((x, Y + 86, x + w, Y + 94), fill=(206, 200, 188)); q_ = x + 4
            while q_ < x + w - 20:
                c = r.choice([(196, 60, 46), (46, 110, 76), (228, 178, 64), (52, 90, 156), (232, 230, 220), (110, 70, 44), (232, 128, 60), (94, 160, 186)]); t = r.randint(16, 34); k = r.randint(42, 78)
                for _ in range(r.randint(2, 4)):
                    if q_ + t > x + w - 4: break
                    d.rounded_rectangle((q_, Y + 86 - k, q_ + t, Y + 86), 3, fill=c); d.rectangle((q_ + 3, Y + 86 - k * .66, q_ + t - 3, Y + 86 - k * .36), fill=tuple(min(255, v + 62) for v in c)); q_ += t + 2
                q_ += 3
    W.save(G + 'wrprint.png'); return C
P3 = prints(); prt = lambda **k: dict(tex=G + 'wrprint.png', uv='cell', **k)
HUE = dict(wblue='#8fbccb', wcream='#dccfa9', wpink='#d3ab9c', wgrey='#b4b6b0', wgreen='#a3bda6', wwhite='#d6d3c8', wyel='#dcc27c')
M.update({k: P(v, .85, 2.4, dirt=.6) for k, v in HUE.items()}); M.update(slab=scan('asphalt_02', '#9f9583', 4.6, .92, .9, wash=1, dirt=.45), apron=scan('painted_concrete_02', '#b0a591', 3.4, .9, .9, wash=1, dirt=.5), asph=scan('worn_asphalt', '#6a6661', 4.2, .9, .9, dirt=.4), joint=flat('#3f3b36', .95), pave=scan('painted_concrete_02', '#a8a398', 2.3, .88, .8, dirt=.6), boardw=scan('raw_plank_wall', '#7d5f45', 2.4, .8, .9, dirt=.5),
    earth9=scan('red_dirt_mud_01', '#94755e', 2.4, .95, .9, dirt=.3), kr=P('#a8382b', .7, 1.2, dirt=.6), kw=P('#d2cfc4', .7, 1.2, dirt=.6), roll=dict(scan('corrugated_iron_02', '#8b9498', .9, .5, 1.0, dirt=.7), turn=1), rollg=dict(scan('corrugated_iron_02', '#5f7f78', .9, .5, 1.0, dirt=.7), turn=1), prt=prt(rough=.5, dirt=.2), tarp=prt(rough=.75, dirt=.25), goods=prt(rough=.5, dirt=.1),
    tblue=flat('#2d6aa3', .7, dirt=.25), tgreen=flat('#2f7a58', .7, dirt=.25), tred=flat('#ab4434', .7, dirt=.25), torange=flat('#d8762c', .7, dirt=.25), curt=flat('#bdb196', .95), wire=flat('#17181a', .7), pvc=flat('#b9bdbb', .5, dirt=.4), inox=dict(col=(.62, .64, .66), rough=.28, metal=.85, dirt=.15), dish=flat('#9c3226', .6), vent=P('#79b3cb', .8, 1.6, dirt=.5), ventp=P('#c98fa3', .8, 1.6, dirt=.5),
    buck=flat('#df7426', .35), robe=flat('#d98a1e', .9), cello=flat('#f0c65a', .18), mari=flat('#eca11f', .85), mari2=flat('#e2c648', .85), lotus=flat('#e3b3c2', .6), lotusw=flat('#ece6dc', .6), stem=flat('#4f7038', .7), ember=dict(col=(1, .30, .07), unlit=True, glow=1.2, lamp=6.0), tubel=dict(col=(1, .93, .80), unlit=True, glow=1.0, lamp=12.0), shoplit=dict(col=(1, .84, .60), unlit=True, glow=.8, lamp=5.0),
    hill=flat('#5f7566', 1.0), ply=scan('old_planks_02', '#8f7350', 1.2, .7, .5, dirt=.3), dtile=scan('clay_roof_tiles', '#8a4a34', 2.0, .85, 1.0, dirt=.7), sack=flat('#cfc6ae', .95))
SX = 3.5; PZ = .15; W0, E0 = -6.3, 6.3; RZ9, CZ0, CZ1 = 21.6, 66.0, 73.4
def ways(p):
    """what tyres, oil, rain and brooms leave on a concrete road and before a wall"""
    x, z = p[..., 0], p[..., 2]; N_ = lambda k, s: lattice(np.stack([x * k, x * 0 + s, z * k], -1).astype(np.float32), s); n1, n2, n3 = N_(.9, 5), N_(2.7, 7), N_(.23, 3); S_ = lambda a, b, v: np.clip((v - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((v - a) / (b - a), 0, 1)); k = np.ones(x.shape + (3,), np.float32)
    def lay(v, c): nonlocal k; k = k * (1 - v[..., None] * (1 - A(c, np.float32)))
    lay(.7 * S_(.4, .8, n3), (.86, .86, .87)); lay(.45 * S_(.55, .9, n1), (1.10, 1.08, 1.03)); road = S_(21.0, 22.4, z)
    for o in (-2.45, -1.05, 1.05, 2.45): lay(.55 * road * (1 - S_(.10, .42, np.abs(x - o) + (n2 - .5) * .18)), (.80, .79, .78))      # (the wheels' ways, darker; between them the concrete stays pale)
    for o in (-1.75, 1.75): lay(.5 * road * (1 - S_(.08, .55, np.abs(x - o) + (n1 - .5) * .35)), (.74, .72, .70))      # (what engines drop)
    lay(.8 * road * S_(2.7, 3.5, np.abs(x) + (n2 - .5) * .5), (.78, .74, .66))      # (dust and leaves against the kerbs)
    lay(.75 * (1 - S_(15.2, 16.5, z + (n1 - .5) * .8)), (.74, .74, .68)); seen = (1 - S_(1.5, 4.2, np.abs(x) + (n1 - .5) * 1.2)) * (1 - S_(20, 23, z)); lay(.6 * seen, (1.12, 1.10, 1.06))      # (moss at the wall's foot; the way everybody walks in, worn pale)
    for px, pz, rx, rz in ((-7.0, 19.6, 1.2, .5), (11.5, 18.8, .9, .7), (14.2, 18.4, .6, .5), (-11.8, 19.9, .8, .5), (1.4, 29.3, .7, 1.2), (-2.1, 41.0, .5, .9), (5.0, 17.3, .5, .35)): lay(.85 * (1 - S_(.5, 1.3, np.hypot((x - px) / rx, (z - pz) / rz) + (n2 - .5) * .5)), (.60, .58, .56))
    return np.clip(k, .3, 1.4)
S.wash = ways
def c2(m, n, a, b, c, d): x0, y0, x1, y1 = P3[n]; q(m, a, b, c, d, uv=[(x0, y0), (x1, y0), (x1, y1), (x0, y1)])
# ================================================================ THE GROUND
def ground():
    o = lm(1.0); up('apron', -15.3, 21.8, 15.18, RZ9, .014); box('apron', -3.5, 3.5, -.02, .030, 14.87, 15.20, 'ufb'); [up('joint', -3.5, 3.5, z0, z0 + .022, .0306) for z0 in (14.99, 15.045)];      # (the gate's own sill, with the groove its leaf ran in: between his paving and the concrete lay a hand's breadth of dark ground)
    [up('joint', x - .012, x + .012, 15.18, RZ9, .0165) for x in (-11.2, -7.4, -3.6, 3.6, 7.4, 11.2, 15.0, 18.8)]; up('joint', -15.3, 21.8, 18.38, 18.40, .0165); S.lm = .8
    for i in range(10): z = RZ9 + i * 4.44; S.lm = .8 if i < 5 else .4; [up('slab', a, b, z, z + 4.44, .014) for a, b in ((-SX, 0), (0, SX))]; up('joint', -SX, SX, z - .012, z + .012, .0165)
    S.lm = .4; up('joint', -.011, .011, RZ9, CZ0, .0165); up('asph', -70, 70, CZ0, CZ1, .010); [up('lanew', x, x + 2.0, 69.63, 69.77, .0135) for x in range(-60, 60, 5)]
    for s in (-1, 1):
        S.lm = .7
        for i in range(44): z = RZ9 + .2 + i; S.lm = .8 if i < 22 else .4; box('kr' if i % 2 else 'kw', s * SX, s * (SX + .17), 0, .16, z, z + .985, 'u' + ('r' if s < 0 else 'l') + ('fb' if i in (0, 43) else ''))
        S.lm = .5; a, b = sorted((s * (SX + .17), s * 6.3)); up('pave' if s < 0 else 'earth9', a, b, RZ9 + .2, CZ0 - .2, PZ); q('pave', *((a, 0, RZ9 + .2), (b, 0, RZ9 + .2), (b, PZ, RZ9 + .2), (a, PZ, RZ9 + .2))[::-1])
        up('earth9', *sorted((s * 6.3, s * 30)), RZ9, CZ0, .008)
    for z0, z1 in ((CZ0 - 1.8, CZ0), (CZ1, CZ1 + 2.6)): [up('pave', a, b, z0, z1, PZ) for a, b in (((-70, -6.3), (6.3, 70)) if z1 == CZ0 else ((-70, 70),))]
    [box('kw' if (i % 2) else 'kr', -40 + i * 2, -38.02 + i * 2, 0, .16, CZ1, CZ1 + .17, 'bu') for i in range(40)]; S.lm = o
# ================================================================ A SHOPHOUSE, facing +z, its middle at x 0
def window(h, kind, wall, r, lod):
    a, y0, c, y1 = h; d = .13
    if lod > 1: q('dark', (a, y0, .004), (c, y0, .004), (c, y1, .004), (a, y1, .004)); return
    reveal(h, d, wall, 'conc'); q('room', (a, y0, -.55), (c, y0, -.55), (c, y1, -.55), (a, y1, -.55)); n = max(2, round((c - a) / .62))
    if r.random() < .6: w = (c - a) * r.uniform(.25, .5); q('curt', (a, y0, -.30), (a + w, y0, -.30), (a + w, y1, -.30), (a, y1, -.30))
    if kind == 'wood':
        for i in range(n):
            u0, u1 = a + (c - a) * i / n + .012, a + (c - a) * (i + 1) / n - .012
            if r.random() < .35: n0 = len(S.C); box('teak9', 0, u1 - u0, y0, y1, -.02, .02, 'fblr'); S.moved(n0, turn=(0, -78 if i == 0 else 78, 0), at=(u0 if i == 0 else u1, 0, -.02)); continue
            box('teak9', u0, u1, y0 + .01, y1 - .01, -.09, -.055, 'flr'); [box('teak9', u0 + .05, u1 - .05, y, y + .035, -.055, -.040, 'fud') for y in (y0 + .10, (y0 + y1) / 2, y1 - .14)] if lod == 0 else 0
        return
    for i in range(n): u0, u1 = a + (c - a) * i / n, a + (c - a) * (i + 1) / n; z = -.07 - .03 * (i % 2); [box('alu', *e, z - .03, z, 'f') for e in ((u0, u0 + .04, y0, y1), (u1 - .04, u1, y0, y1), (u0 + .04, u1 - .04, y0, y0 + .045), (u0 + .04, u1 - .04, y1 - .045, y1))]; (q('glass', (u0 + .04, y0 + .045, z - .015), (u1 - .04, y0 + .045, z - .015), (u1 - .04, y1 - .045, z - .015), (u0 + .04, y1 - .045, z - .015)) if r.random() < .8 else 0)
    if kind == 'bars' and lod == 0: m = round((c - a) / .13); [S.cyl('ironw', (a + (c - a) * i / m, y0, .03), (a + (c - a) * i / m, y1, .03), .0065, 5, caps=False) for i in range(1, m)]; [bar('ironw', (a - .02, y, .03), (c + .02, y, .03), .02, .01, top=(0, 0, 1)) for y in (y0 + .22, y1 - .22)]
M['teak9'] = scan('old_planks_02', '#7d5a3c', 1.1, .7, .6, dirt=.5)
def shophouse(w, n, wall, win, shop, sign=None, lod=0, seed=0, blind='awn', last=False):
    """n floors; `win`: slide, bars, wood, balc; `shop`: roll, rollg, half, open, wood"""
    r = random.Random(seed * 13 + 5); g, f, D = 3.5, 3.1, 11.0; top = g + f * (n - 1); hw = w / 2
    for k in range(1, n):
        y = g + f * (k - 1); H = [(-hw + .55, y + .95, hw - .55, y + 2.25)] if win != 'bars' else [(-hw + .5, y + .95, -.22, y + 2.2), (.22, y + .95, hw - .5, y + 2.2)]
        if win == 'balc': H = [(-hw + .4, y + .12, hw - .4, y + 2.55)]
        rects(wall, -hw, hw, y, y + f, H)
        if win == 'balc':
            a, y0, c, y1 = H[0]; reveal(H[0], 1.05, wall, 'pave'); rects(wall, a, c, y0, y1, [(a + .3, y0 + .02, a + 1.15, y0 + 2.05), (a + 1.5, y0 + .9, c - .3, y0 + 2.05)], -1.05); [q('room', (u, v, -1.10), (s, v, -1.10), (s, t, -1.10), (u, t, -1.10)) for u, v, s, t in ((a + .3, y0 + .02, a + 1.15, y0 + 2.05), (a + 1.5, y0 + .9, c - .3, y0 + 2.05))]; q('teak9', (a + .3, y0 + .02, -1.07), (a + 1.15, y0 + .02, -1.07), (a + 1.15, y0 + 2.05, -1.07), (a + .3, y0 + 2.05, -1.07))
            rail = 'ironw'; [box(rail, a, c, y0 + h, y0 + h + .035, -.03, .005, 'fud') for h in (.08, .95)]; m = round((c - a) / .14); [box(rail, a + (c - a) * i / m - .009, a + (c - a) * i / m + .009, y0 + .1, y0 + .95, -.022, -.004, 'flr') for i in range(1, m)] if lod < 2 else 0
            if r.random() < .6: x = a + .3; [q(r.choice(['tblue', 'curt', 'sack', 'wpink', 'torange', 'tgreen']), (x + i * .34, y0 + 1.15, -.25), (x + i * .34 + .30, y0 + 1.15, -.25), (x + i * .34 + .30, y0 + 1.98, -.25), (x + i * .34, y0 + 1.98, -.25)) for i in range(int((c - a - .6) / .34))]; S.cyl('pvc', (a, y0 + 1.99, -.25), (c, y0 + 1.99, -.25), .012, 5, caps=False)      # (the washing)
        else: [window(h, 'wood' if win == 'wood' else 'bars' if win == 'bars' else 'slide', wall, r, lod) for h in H]; [box('conc', h[0] - .1, h[2] + .1, h[3] + .05, h[3] + .11, 0, .42, 'fudlr') for h in H] if lod < 2 else 0
        box('conc', -hw, hw, y - .07, y + .07, 0, .10, 'fud')
    box(wall, -hw, hw, top, top + .72, -.16, 0, 'fub'); box('conc', -hw, hw, top + .72, top + .78, -.2, .05, 'fub'); up('pave', -hw, hw, -D, -.16, top + .03); [box(wall, s * hw - .09, s * hw + .09, 0, top + .86, -D if lod < 2 else -6, .22, 'fulr') for s in ((-1, 1) if last else (-1,))]
    q('conc', (hw, top + .78, -D), (-hw, top + .78, -D), (-hw, 0, -D), (hw, 0, -D)) if 0 else 0
    # the ground floor: a concrete canopy, the board on its edge, the opening behind two piers
    cz = 1.35; box('conc', -hw + .09, hw - .09, g - .36, g - .24, 0, cz, 'fud', b=.0); a, c = -hw + .34, hw - .34; [box(wall, *sorted((s * hw, s * (hw - .34))), 0, g - .36, -.42, 0, 'f' + ('l' if s > 0 else 'r')) for s in (-1, 1)]; yb = g - .36; fl = PZ + .05; up('pave', -hw, hw, -.42, .0, fl); q('pave', (-hw, 0, .0), (hw, 0, .0), (hw, fl, .0), (-hw, fl, .0))
    if sign is not None: c2('prt', 's%d' % sign, (-hw + .22, g - .22, cz - .04), (hw - .22, g - .22, cz - .04), (hw - .22, g + .48, cz - .04), (-hw + .22, g + .48, cz - .04)); box('dsteel', -hw + .2, hw - .2, g - .24, g + .5, cz - .12, cz - .045, 'budlr')
    z = -.36
    if shop in ('roll', 'rollg', 'half'):
        lo = fl if shop != 'half' else fl + 1.35; q('roll' if shop == 'half' else shop, (a, lo, z), (c, lo, z), (c, yb - .34, z), (a, yb - .34, z)); box('dsteel', a, c, lo, lo + .07, z - .01, z + .025, 'fud'); box('inox' if r.random() < .3 else 'pvc', a, c, yb - .34, yb, z - .05, z + .12, 'fd')
        if lod == 0 and shop != 'half': box('dsteel', -.05, .05, fl + .9, fl + 1.0, z, z + .03, 'fudlr'); [box('dsteel', s - .012, s + .012, lo, yb - .34, z, z + .012, 'flr') for s in (a + .01, c - .01)]
    if shop == 'wood': m = 8; [box('teak9', a + (c - a) * i / m + .006, a + (c - a) * (i + 1) / m - .006, fl, yb - .5, z - .04 + (i % 2) * .03, z + (i % 2) * .03, 'f' if lod else 'flr') for i in range(m)]; [box('teak9', a + (c - a) * i / 4, a + (c - a) * (i + 1) / 4 - .03, yb - .47, yb, z - .03, z, 'f') for i in range(4)]
    if shop in ('open', 'half'):      # the room behind: its floor, walls, a counter, shelves of goods, one tube burning
        d = 3.6; up('pave', a, c, z - d, z, fl + .002); q(wall, (a, fl, z), (a, fl, z - d), (a, yb, z - d), (a, yb, z)) if 0 else q('wcream', (a, fl, z), (a, fl, z - d), (a, yb, z - d), (a, yb, z)); q('wcream', (c, fl, z - d), (c, fl, z), (c, yb, z), (c, yb, z - d)); q('wcream', (a, fl, z - d), (c, fl, z - d), (c, yb, z - d), (a, yb, z - d)); down('wwhite', a, c, z - d, z, yb)
        for i, n_ in enumerate(('g0', 'g1')): x0, x1 = a + .08 + i * (c - a - .1) / 2, a + (i + 1) * (c - a - .1) / 2; c2('goods', n_, (x0, fl + .25, z - d + .36), (x1, fl + .25, z - d + .36), (x1, fl + 2.1, z - d + .36), (x0, fl + 2.1, z - d + .36)); box('dsteel', x0, x1, fl, fl + .25, z - d, z - d + .36, 'f'); box('ply', x0, x1, fl + 2.1, fl + 2.14, z - d, z - d + .38, 'fu')
        c2('goods', 'g2', (c - .34, fl + .25, z - d + .4), (c - .34, fl + .25, z - .5), (c - .34, fl + 1.9, z - .5), (c - .34, fl + 1.9, z - d + .4)) if 0 else c2('goods', 'g2', (a + .34, fl + .25, z - .5), (a + .34, fl + .25, z - d + .4), (a + .34, fl + 1.9, z - d + .4), (a + .34, fl + 1.9, z - .5))
        box('ply', c - 1.7, c - .5, fl, fl + .92, z - 1.9, z - 1.35, 'fulr', b=.008); S.cyl('tubel', (-.6, yb - .10, z - 1.6), (.6, yb - .10, z - 1.6), .016, 6)
    if blind == 'awn' and lod < 2: m = r.choice(['tblue', 'tgreen', 'tred', 'tarp']); p = [(-hw + .15, g - .95, cz + .95), (hw - .15, g - .95, cz + .95), (hw - .15, g - .42, cz - .05), (-hw + .15, g - .42, cz - .05)]; (c2(m, 'str', *p) if m == 'tarp' else q(m, *p)); q('under', *[(x, y - .012, v) for x, y, v in (p[1], p[0], p[3], p[2])]); [bar('dsteel', (s * (hw - .2), g - .96, cz + .92), (s * (hw - .2), g - .62, .02), .022, .022) for s in (-1, 1)]; bar('dsteel', (-hw + .15, g - .955, cz + .94), (hw - .15, g - .955, cz + .94), .022, .022)
    if lod < 2:
        for k in range(1, n):
            if r.random() < .75: x = r.uniform(-hw + .6, hw - .6); y = g + f * (k - 1) + .16; box('wwhite', x - .39, x + .39, y, y + .54, .16, .42, 'fudlr', b=.01); S.lathe('dark', (x - .09, y + .27, .423), 'z', [(.215, 0), (.0, .001)], 14); [box('dsteel', x + s * .3 - .015, x + s * .3 + .015, y - .04, y, .0, .42, 'fdlr') for s in (-1, 1)]
        x = (hw - .17) * r.choice((-1, 1)); S.cyl('pvc', (x, 0, .28), (x, top + .4, .28), .038, 7, caps=False)
    if lod < 2 and r.random() < .6: x, zt = r.uniform(-hw + .9, hw - .9), -2.4; S.cyl('inox', (x, top + .5, zt), (x, top + 1.9, zt), .46, 14); S.lathe('inox', (x, top + 1.9, zt), 'y', [(.46, 0), (.30, .12), (.0, .16)], 14); [S.cyl('dsteel', (x + a_ * .34, top, zt + b_ * .34), (x + a_ * .34, top + .5, zt + b_ * .34), .025, 5, caps=False) for a_ in (-1, 1) for b_ in (-1, 1)]
    if r.random() < .5: x = r.uniform(-hw + .8, hw - .8); n0 = len(S.C); S.lathe('dish', (0, 0, 0), 'z', [(.0, .001), (.42, .05), (.78, .19)], 14); S.lathe('dish', (0, 0, 0), 'z', [(.78, .188), (.42, .046), (.0, -.004)], 14); [bar('dsteel', (math.cos(t) * .76, math.sin(t) * .76, .18), (0, 0, .78), .016, .016, ends=False) for t in (.5, 2.6, 4.7)]; S.moved(n0, turn=(-52, r.uniform(-20, 20), 0), at=(x, top + 1.5, -1.2)); S.cyl('dsteel', (x, top, -1.25), (x, top + 1.45, -1.25), .03, 6, caps=False)
def rows():
    o = lm(.9); z = 26.0      # the west row, in the morning's sun, facing +x
    for i, (w, n, wl, wn, sh, sg) in enumerate(((4.2, 3, 'wblue', 'balc', 'half', 3), (4.2, 3, 'wblue', 'balc', 'roll', None), (4.0, 2, 'wcream', 'wood', 'open', 2), (4.0, 2, 'wcream', 'wood', 'wood', None), (4.2, 3, 'wpink', 'bars', 'rollg', 4), (4.2, 3, 'wgrey', 'slide', 'roll', 7), (4.0, 2, 'wgreen', 'wood', 'wood', 5), (4.4, 4, 'wwhite', 'slide', 'roll', 6), (4.2, 3, 'wyel', 'balc', 'rollg', 9))):
        lod = 0 if z < 41 else 1; S.lm = .9 if z < 41 else .45; n0 = len(S.C); shophouse(w, n, wl, wn, sh, sg, lod, i + 1, 'awn' if i in (0, 2, 4, 6) else '', i == 0); S.moved(n0, turn=(0, 90, 0), at=(W0, 0, z + w / 2)); z += w
    S.lm = .45; z = 42.4      # the east row, older, timber over the shops, facing -x
    for i, (w, n, wl, wn, sh, sg) in enumerate(((4.0, 2, 'teak9', 'wood', 'wood', 8), (4.0, 2, 'teak9', 'wood', 'open', 1), (4.0, 2, 'teak9', 'wood', 'wood', None), (4.2, 3, 'wcream', 'bars', 'roll', 10), (4.2, 3, 'wgreen', 'balc', 'rollg', 11))): n0 = len(S.C); shophouse(w, n, wl, wn, sh, sg, 1, i + 31, 'awn' if i in (1, 3) else '', i == 4); S.moved(n0, turn=(0, -90, 0), at=(-W0, 0, z + w / 2)); z += w
    box('boardw', 6.35, 17.2, 0, 7.4, 42.24, 42.30, 'b'); [(box('teak9', x - .55, x + .55, y, y + 1.1, 42.20, 42.25, 'bud'), [box('dark', x - .5 + k * .5, x - .03 + k * .5, y + .05, y + 1.05, 42.19, 42.21, 'b') for k in (0, 1)]) for x, y in ((8.6, 4.5), (12.4, 4.5), (10.4, 1.1))]; S.cyl('pvc', (6.7, 0, 42.16), (6.7, 7.2, 42.16), .04, 7, caps=False)      # (the first house's side, boards lying down, as such old ones are)
    S.lm = .2; x = -50.0      # across the far street, facing the temple
    for i in range(24): w = 4.1; n0 = len(S.C); shophouse(w, (3, 3, 4, 2, 3, 3, 4, 3)[i % 8], list(HUE)[(i * 3 + 1) % 7], ('slide', 'bars', 'balc', 'slide')[i % 4], ('roll', 'rollg', 'roll')[i % 3], (i * 5 + 2) % 12 if i % 2 else None, 2, i + 71, '', i == 23); S.moved(n0, turn=(0, 180, 0), at=(x + w / 2, 0, CZ1 + 2.6)); x += w
    S.lm = o
# ================================================================ THE GARDEN WALL AND THE OLD HOUSE, east of the road
def house():
    o = lm(.8); x, z0, z1 = 6.5, 23.4, 42.0; gate0, gate1 = 29.2, 32.0
    for a, b in ((z0, gate0), (gate1, z1)):
        box('wwhite', x - .07, x + .07, 0, .55, a, b, 'lru'); box('wwhite', x - .09, x + .09, 1.33, 1.42, a, b, 'lud'); n = round((b - a) / .39); s = (b - a) / n
        for i in range(n):
            for j in range(2): u, v = a + i * s, .55 + j * .39; m = 'vent' if (i // 4) % 2 else 'ventp'; [box(m, x - .05, x + .05, *e, 'l' + k) for e, k in (((v, v + .39, u, u + .05), 'b' if 0 else 'f'), ((v, v + .39, u + s - .05, u + s), 'b'), ((v, v + .05, u + .05, u + s - .05), 'u'), ((v + .34, v + .39, u + .05, u + s - .05), 'd'), ((v + .05, v + .34, u + s / 2 - .022, u + s / 2 + .022), 'fb'), ((v + .172, v + .218, u + .05, u + s - .05), 'ud'))]
        [box('wwhite', x - .16, x + .16, 0, 1.75, p - .16, p + .16, 'fbulr', b=.012) for p in (a, b)]; [blob('conc', x, 1.86, p, .30, .26, .30, 2.0) for p in (a, b)]
    for s, p in ((1, gate0 + .1), (-1, gate1 - .1)):      # a steel gate, one leaf open
        n0 = len(S.C); L = 1.28; [box('ironw', *e, -.02, .02, 'fblr') for e in ((0, .05, .12, 1.6), (L - .05, L, .12, 1.6))]; [box('ironw', 0, L, y, y + .045, -.02, .02, 'fbud') for y in (.14, .86, 1.55)]; [box('ironw', i * L / 10 - .008, i * L / 10 + .008, .18, 1.56, -.008, .008, 'fblr') for i in range(1, 10)]; S.moved(n0, turn=(0, -90 * s + (52 if s > 0 else 0), 0), at=(x, 0, p))
    X0, X1, Z0, Z1 = 17.6, 26.2, 26.4, 35.0; H = 3.5; W = Z1 - Z0; n0 = len(S.C)      # one floor on a plinth, its west face to the road
    holes = [(-W / 2 + .8, 1.25, -W / 2 + 2.5, 2.6), (-.6, .42, .6, 2.6), (W / 2 - 2.5, 1.25, W / 2 - .8, 2.6)]; rects('wcream', -W / 2, W / 2, .0, H, holes); [window(h, 'wood', 'wcream', R9, 0) for h in holes if h[1] > .9]; h = holes[1]; reveal(h, .14, 'wcream'); [box('teak9', h[0] + i * .6 + .01, h[0] + (i + 1) * .6 - .01, .44, 2.58, -.12, -.08, 'f') for i in range(2)]
    box('pave', -W / 2 - .2, W / 2 + .2, 0, .42, 0, 2.3, 'fulr'); [box('wwhite', x_ - .1, x_ + .1, .42, 2.95, 2.0, 2.2, 'fblr') for x_ in (-W / 2 + .1, -1.5, 1.5, W / 2 - .1)]; [box('pave', -.9, .9, 0, .42 * (2 - i) / 3, 2.3 + i * .3, 2.6 + i * .3, 'fulr') for i in range(2)]; q('dtile', (-W / 2 - .5, 2.90, 2.7), (W / 2 + .5, 2.90, 2.7), (W / 2 + .5, 3.55, -.1), (-W / 2 - .5, 3.55, -.1)); q('under', (W / 2 + .5, 2.87, 2.7), (-W / 2 - .5, 2.87, 2.7), (-W / 2 - .5, 3.52, -.1), (W / 2 + .5, 3.52, -.1)); S.moved(n0, turn=(0, -90, 0), at=(X0, 0, (Z0 + Z1) / 2))      # (a veranda along it)
    for zz, s in ((Z0, 180), (Z1, 0)): n0 = len(S.C); L = X1 - X0; hh = [(-2.6, 1.25, -1.1, 2.6), (1.1, 1.25, 2.6, 2.6)]; rects('wcream', -L / 2, L / 2, 0, H, hh); [window(h, 'wood', 'wcream', R9, 1) for h in hh]; S.moved(n0, turn=(0, s, 0), at=((X0 + X1) / 2, 0, zz))
    e, rh = .8, 2.0; a, b, c, d = (X0 - e, H - .12, Z0 - e), (X1 + e, H - .12, Z0 - e), (X1 + e, H - .12, Z1 + e), (X0 - e, H - .12, Z1 + e); m1, m2 = ((X0 + X1) / 2, H + rh, Z0 + 3.2), ((X0 + X1) / 2, H + rh, Z1 - 3.2)      # a hipped roof of old tiles
    q('dtile', a, d, m2, m1); q('dtile', c, b, m1, m2); S.poly('dtile', [(0, 0), (b[0] - a[0], 0), ((b[0] - a[0]) / 2, math.hypot(rh + .12, 3.2 + e))], b, (-1, 0, 0), unit((0, rh + .12, 3.2 + e))); S.poly('dtile', [(0, 0), (b[0] - a[0], 0), ((b[0] - a[0]) / 2, math.hypot(rh + .12, 3.2 + e))], d, (1, 0, 0), unit((0, rh + .12, -3.2 - e))); down('under', X0 - e, X1 + e, Z0 - e, Z1 + e, H - .14)
    [bar('dtile', p, r_, .20, .10) for p, r_ in ((a, m1), (b, m1), (c, m2), (d, m2), (m1, m2))]; [bar('teak9', p, r_, .04, .18) for p, r_ in ((a, b), (b, c), (c, d), (d, a))]; S.lm = o
# ================================================================ POLES AND WIRES
def pole9(x, z, h=8.4, ry=0.0, lamp=False):
    """a square concrete pole, its notches, its steel arm with three insulators, the rack for the four low wires, a street lamp on its arm"""
    n0 = len(S.C); a, b = .125, .085; C_ = [(-1, -1), (1, -1), (1, 1), (-1, 1)]; B, T = [(s * a, 0, t * a) for s, t in C_], [(s * b, h, t * b) for s, t in C_]
    for i in range(4): j = (i + 1) % 4; q('conc', B[j], B[i], T[i], T[j])
    q('conc', *T[::-1]); [q('dark', (-.028, 1.4 + i * .62, .003 + a - (a - b) * (1.4 + i * .62) / h), (.028, 1.4 + i * .62, .003 + a - (a - b) * (1.4 + i * .62) / h), (.028, 1.56 + i * .62, .003 + a - (a - b) * (1.56 + i * .62) / h), (-.028, 1.56 + i * .62, .003 + a - (a - b) * (1.56 + i * .62) / h)) for i in range(9)]
    box('dsteel', -.95, .95, h - .35, h - .25, -.06, .06, 'fbudlr', b=.006); [bar('dsteel', (s * .6, h - .34, .03), (s * .09, h - .85, .06), .035, .012) for s in (-1, 1)]; [S.lathe('porc', (d, h - .25, 0), 'y', [(.02, 0), (.055, .045), (.025, .07), (.065, .085), (.03, .115), (.045, .13), (.0, .175)], 8) for d in (-.82, 0, .82)]
    box('dsteel', -.03, .03, h - 2.35, h - 1.25, .09, .12, 'fudlr'); [S.cyl('porc', (0, h - 1.4 - k * .26, .15), (0, h - 1.4 - k * .26 - .08, .15), .04, 7) for k in range(4)]
    if lamp: S.bend('dsteel', [(0, h - 2.6, .08), (0, h - 2.1, .5), (0, h - 1.95, 1.3), (0, h - 1.95, 1.75)], .028, 6); box('pvc', -.11, .11, h - 2.02, h - 1.90, 1.65, 2.25, 'fbudlr', b=.02); q('tubel', (-.08, h - 2.022, 1.72), (.08, h - 2.022, 1.72), (.08, h - 2.022, 2.18), (-.08, h - 2.022, 2.18))
    S.moved(n0, turn=(0, ry, 0), at=(x, 0, z))
def wires(p, r, h=8.4, off=(1, 0), n=7, thick=True):
    """three high, four low, and the bundles of thirty years of telephone and cable under them, each with its own sag"""
    (x0, z0), (x1, z1) = p, r; ox, oz = off
    def span(d, y, sag, rad, m='wire', k=3): P_ = [(x0 + (x1 - x0) * i / n + ox * d, y - sag * 4 * (i / n) * (1 - i / n), z0 + (z1 - z0) * i / n + oz * d) for i in range(n + 1)]; S.tube(m, P_, rad, k)
    [span(d, h - .08, .35, .008) for d in (-.82, 0, .82)]; [span(-.17, h - 1.44 - k * .26, .42, .007) for k in range(4)]
    if thick: [span(-.16 - .05 * k, h - 2.75 - .11 * k, .5 + .13 * k, rd) for k, rd in enumerate((.030, .022, .034, .018, .026))]
def poles():
    o = lm(.4); L = [(4.95, 24.2), (4.95, 45.4), (4.95, 65.0)]; [pole9(x, z, lamp=True, ry=-90) for x, z in L]; [wires(a, b) for a, b in zip(L, L[1:])]; S.lm = .25      # (its arm over the road: west)
    E = (29.0, 22.6); pole9(*E, ry=0); wires(E, L[0], off=(0, 1)); F = [(-46, 75.2), (-20, 75.2), (6.5, 75.2), (33, 75.2), (59, 75.2)]; [pole9(x, z, ry=0) for x, z in F]; [wires(a, b, off=(0, 1), n=6, thick=False) for a, b in zip(F, F[1:])]; wires(L[2], F[2], n=4, thick=False); S.lm = o
# ================================================================ BEFORE THE WALL: THE ALMS STALL, THE BREAKFAST STALL, THE BANNER
def ring(m, x, y, z, R, r, n=12):
    """a garland hung on a rail: a loop of blossoms, longer than it is wide"""
    S.bend(m, [(x + math.sin(2 * math.pi * i / n) * R * .62, y - R + math.cos(2 * math.pi * i / n) * R, z) for i in range(n)], r, 5, closed=True, k=1)
def alms():
    x0, x1, z0, z1 = -8.9, -5.5, 16.5, 19.0; o = lm(1.3); [S.cyl('pvc', (x, 0, z), (x, 2.28 if z > 18 else 2.62, z), .022, 7, caps=False) for x in (x0, x1) for z in (z0, z1)]; p = [(x0 - .25, 2.20, z1 + .45), (x1 + .25, 2.20, z1 + .45), (x1 + .25, 2.70, z0 - .25), (x0 - .25, 2.70, z0 - .25)]; c2('tarp', 'str', *p); q('tblue', *[(x, y - .01, z) for x, y, z in (p[1], p[0], p[3], p[2])]); [bar('pvc', p[i], p[(i + 1) % 4], .03, .03) for i in range(4)]
    tz0, tz1, ty = 17.35, 18.35, .76; box('ply', x0 + .2, x1 - .2, ty - .04, ty, tz0, tz1, 'fbudlr', b=.006); q('wyel', (x0 + .2, .12, tz1 + .012), (x1 - .2, .12, tz1 + .012), (x1 - .2, ty - .01, tz1 + .012), (x0 + .2, ty - .01, tz1 + .012)); box('ply', x0 + .3, x1 - .3, ty + .24, ty + .27, tz0, tz0 + .42, 'fudlr'); [box('ply', x - .02, x + .02, ty, ty + .24, tz0 + .04, tz0 + .38, 'flr') for x in (x0 + .5, x1 - .5)]      # a step at the back
    r = random.Random(3)
    def pail(x, y, z, s=1.0):      # a monk's pail: orange, full, wrapped in yellow film and tied
        S.lathe('buck', (x, y, z), 'y', [(.0, .001), (.092 * s, .0), (.125 * s, .20 * s), (.132 * s, .205 * s), (.132 * s, .22 * s)], 14); S.lathe('robe', (x, y + .212 * s, z), 'y', [(.118 * s, 0), (.112 * s, .035 * s), (.06 * s, .062 * s), (.0, .066 * s)], 12); S.lathe('cello', (x, y + .215 * s, z), 'y', [(.129 * s, 0), (.124 * s, .045 * s), (.088 * s, .088 * s), (.020 * s, .112 * s), (.050 * s, .150 * s), (.058 * s, .158 * s), (.0, .150 * s)], 12); S.lathe('kr', (x, y + .322 * s, z), 'y', [(.0, .0), (.030 * s, .002), (.030 * s, .016 * s), (.0, .018 * s)], 8)
    for i in range(7): pail(x0 + .55 + i * .385, ty + .27, tz0 + .2 + r.uniform(-.01, .01))
    for i in range(5): pail(x0 + .62 + i * .36, ty, tz0 + .62, .92)
    for i in range(4): x = x1 - 1.02 + (i % 2) * .36; z = tz1 - .24 - (i // 2) * .28; [box('robe', x - .15, x + .15, ty + k * .055, ty + k * .055 + .05, z - .11, z + .11, 'fulr', b=.012) for k in range(3 - i // 2)]      # folded robes
    yr = 2.06; S.cyl('pvc', (x0, yr, z1), (x1, yr, z1), .014, 6, caps=False)
    for i in range(19):
        x = x0 + .22 + i * .165
        if i in (6, 7, 12): continue
        ring('mari' if i % 3 else 'mari2', x, yr, z1, .19 + .05 * (i % 2), .021, 10); S.lathe('lotusw', (x, yr - .50 - .1 * (i % 2), z1), 'y', [(.0, 0), (.02, .03), (.012, .09), (.0, .11)], 6)
    for bx, mt in ((x0 + .15, 'lotus'), (x0 + .52, 'lotusw')):      # lotus buds in pails of water on the ground
        S.lathe('tblue' if mt == 'lotus' else 'inox', (bx, .014, z1 + .1), 'y', [(.0, .002), (.13, .0), (.165, .30), (.172, .31), (.150, .295)], 14)
        for k in range(13): t = k * 2.4; rr = .03 + .018 * (k % 7); bx1, bz1 = bx + math.cos(t) * rr * 1.9, z1 + .1 + math.sin(t) * rr * 1.9; h = .56 + .05 * (k % 4); S.cyl('stem', (bx + math.cos(t) * rr, .12, z1 + .1 + math.sin(t) * rr), (bx1, h, bz1), .0055, 4, caps=False); S.lathe(mt, (bx1, h - .01, bz1), 'y', [(.0, .0), (.026, .035), (.021, .08), (.0, .125)], 6)
    S.cyl('tubel', (x0 + .9, 2.30, 17.7), (x1 - .9, 2.30, 17.7), .015, 6); c2('prt', 's0', (x0 + .3, .18, tz1 + .018), (x1 - .3, .18, tz1 + .018), (x1 - .3, .68, tz1 + .018), (x0 + .3, .68, tz1 + .018)); S.lm = o
def breakfast():
    """grilled pork and sticky rice: a steel cart, its glass case, the grill with its coals, an umbrella over it"""
    n0 = len(S.C); o = lm(1.3); box('inox', -.85, .85, .32, .84, -.32, .32, 'fbudlr', b=.012); [S.cyl('black', (x, .16, z), (x, .16, z + .05), .16, 14) for x in (-.6, .6) for z in (-.36, .31)]; [box('inox', x - .02, x + .02, .84, 1.42, z - .02, z + .02, 'fblr') for x in (-.83, .05) for z in (-.30, .30)]; box('inox', -.86, .08, 1.42, 1.46, -.33, .33, 'fbudlr', b=.006); box('inox', -.83, .05, 1.12, 1.135, -.30, .30, 'fud')
    [q('glass', *e) for e in (((-.81, .86, .31), (.03, .86, .31), (.03, 1.41, .31), (-.81, 1.41, .31)), ((-.84, .86, -.29), (-.84, .86, .29), (-.84, 1.41, .29), (-.84, 1.41, -.29)))]; r = random.Random(5)
    for y, c in ((1.14, 9), (.845, 9)): [blob(('sack', 'curt')[k % 2], -.74 + k * .088, y + .035, r.uniform(-.08, .1), .078, .062, .13, 2.4, r.uniform(-20, 20), 8, 5) for k in range(c)]      # (rice in its little bags)
    box('dsteel', .16, .82, .84, .98, -.24, .24, 'fbudlr', b=.008); up('ember', .20, .78, -.20, .20, .984); [S.cyl('steel', (.18, 1.0, -.2 + k * .1), (.80, 1.0, -.2 + k * .1), .006, 5, caps=False) for k in range(5)]
    for k in range(11): x = .225 + k * .052; blob('meat', x, 1.022, -.02, .036, .024, .20, 2.6, 0, 7, 4); S.cyl('sack', (x, 1.018, .07), (x, 1.014, .30), .0028, 4, caps=False)
    c2('prt', 's12', (-.80, .40, .325), (.80, .40, .325), (.80, .76, .325), (-.80, .76, .325)); ux, uz = .55, -.55; S.cyl('pvc', (ux, .0, uz), (ux, 2.5, uz), .021, 8, caps=False); S.lathe('conc', (ux, .014, uz), 'y', [(.0, .09), (.23, .085), (.25, .0)], 14) if 0 else S.lathe('conc', (ux, .014, uz), 'y', [(.25, .0), (.23, .085), (.0, .09)], 14)
    K = 8; RA = 1.25; cols = ('tred', 'mari2')      # the umbrella: eight gores, a valance
    for i in range(K): a0, a1 = 2 * math.pi * i / K, 2 * math.pi * (i + 1) / K; e0, e1 = (ux + math.sin(a0) * RA, 2.06, uz + math.cos(a0) * RA), (ux + math.sin(a1) * RA, 2.06, uz + math.cos(a1) * RA); t = (ux, 2.52, uz); n_ = unit(X3(A(e1) - A(e0), A(t) - A(e0))); S.chart(cols[i % 2], [e0, e1, t], [(0, 1, 2)], [(0, 0), (.95, 0), (.47, 1.3)], n_); S.chart('under', [e1, e0, t], [(0, 1, 2)], [(0, 0), (.95, 0), (.47, 1.3)], -n_); q(cols[i % 2], (e0[0], 1.90, e0[2]), (e1[0], 1.90, e1[2]), e1, e0); q('under', (e1[0], 1.90, e1[2]), (e0[0], 1.90, e0[2]), e0, e1); bar('pvc', e0, (ux, 2.49, uz), .010, .010, ends=False)
    S.cyl('tubel', (ux - .35, 2.02, uz + .25), (ux - .20, 2.02, uz + .25), .03, 8); S.moved(n0, turn=(0, -8, 0), at=(-12.0, .014, 17.8)); S.lm = o
M['meat'] = flat('#8a4a22', .35)
def banner():
    o = lm(1.0); z = 15.24; y = 1.0; x0, x1 = 6.3, 11.0; c2('prt', 'ban', (x0, y, z), (x1, y, z), (x1, y + 1.14, z), (x0, y + 1.14, z)); [bar('pvc', (x0, v, z + .005), (x1, v, z + .005), .02, .02) for v in (y, y + 1.14)]; S.lm = o
def hills():
    """the town's own hills, a day's walk behind the far street: two ridges, each a strip the morning's haze closes"""
    o = lm(.004); r = random.Random(11)
    for zc, h0, amp, m in ((128, 17, 9, 'hill'), (160, 27, 13, 'hill')):
        n = 46; P_ = [(-170 + 340 * i / n, h0 + amp * (.55 * math.sin(i * .31 + zc) + .3 * math.sin(i * .83 + 2) + .15 * math.sin(i * 2.1)) * math.sin(math.pi * i / n) ** .4) for i in range(n + 1)]
        for (a, ya), (b, yb) in zip(P_, P_[1:]): q(m, (b, -4, zc), (a, -4, zc), (a, ya, zc + 30), (b, yb, zc + 30))
    S.lm = o
S.evened = .2
# ================================================================ WHAT OTHERS MODELLED, stood on it (each credited in src/props/credits.json); its light is read off the sheets here (`lists`)
NAMES = dict(scooter='scooter', plant='palmpot', mono='monobloc', chair='plchair', gas='gascyl', table='foldtable', palm='coconut', fruit='fruitbk', van='carvan', sedan='carsedan', hatch='carhatch')
def goods():
    T = S.thing; r = math.radians; V = '/home/user/obja/glb/'
    for i, (x, y, z, t) in enumerate(((-5.0, .15, 31.0, 84), (-5.05, .15, 32.1, 92), (-4.95, .15, 33.2, 88), (-5.05, .15, 38.9, 95), (-5.0, .15, 40.0, 86), (-10.2, .014, 20.6, 160), (7.3, .014, 16.5, 4), (8.3, .014, 16.45, -6), (9.25, .014, 16.5, 3))): T(V + '2205f4e6.glb', x, y, z, ry=r(t), h=1.08, name='scooter')
    for x, y, z, h, t in ((3.95, .014, 16.1, 1.45, 0), (-3.95, .014, 16.1, 1.5, 70), (5.75, PZ, 26.3, 1.25, 20), (5.8, PZ, 28.3, 1.05, 130), (5.75, PZ, 33.0, 1.35, 200), (5.8, PZ, 35.6, 1.0, 300), (5.75, PZ, 38.6, 1.2, 50), (-5.9, PZ, 30.1, 1.1, 10)): T(V + 'fc568005.glb', x, y, z, ry=r(t), h=h, name='plant')
    T(V + 'dba1b427.glb', -13.6, .014, 20.5, ry=r(6), h=.74, name='table'); [T(V + '06d0836f.glb', x, .014, z, ry=r(t), h=.82, name='mono') for x, z, t in ((-14.5, 20.3, 84), (-12.7, 20.6, -96), (-13.5, 21.3, 184))]; T(V + '18ca9f49.glb', -10.85, .014, 17.1, ry=.4, h=.72, name='gas'); T(V + '3f63a5ab.glb', -7.2, .014, 16.9, ry=r(8), h=.8, name='chair')
    for x, z, h, t in ((13.2, 25.2, 7.6, 20), (23.5, 24.6, 8.8, 140), (20.4, 38.4, 8.2, 260), (-19.0, 23.6, 9.0, 80)): T(V + '26e787f2.glb', x, 0, z, ry=r(t), h=h, name='palm')
    if sys.argv[1] == 'out': T('box', 13.6, .014, 18.6, ry=r(91), h=1.9, name='van', bake=False); T('box', 2.55, .014, 48.0, ry=r(180), h=1.45, name='sedan', bake=False); T('box', -2.5, .014, 57.5, ry=r(1), h=1.45, name='hatch', bake=False)
def lists():
    """the light of each thing's spot, read off the sheets round about it: from above, from below, how much sun (as masters/up/e3c3/street/set.py does)"""
    import json; out = []
    def read(x, z, up, y):
        best = None
        for i, K in enumerate(S.C):
            if i >= len(S.uv1) or S.uv1[i] is None or K[6] > 1 or abs(K[5][0][1] - (1 if up else -1)) > .01 or S.M[K[0]].get('unlit'): continue
            P_ = K[1]
            if not (P_[:, 0].min() - .01 <= x <= P_[:, 0].max() + .01 and P_[:, 2].min() - .01 <= z <= P_[:, 2].max() + .01) or np.ptp(P_[:, 0]) * np.ptp(P_[:, 2]) < .8: continue
            h = P_[0, 1]; d = (y - h) if up else (h - y)
            if d < -.05 or (best and d >= best[0]): continue
            best = (d, i)
        if not best: return None
        i = best[1]; K = S.C[i]; P_ = K[1]; a = A([P_[:, 0], P_[:, 2], np.ones(len(P_))]).T; w = np.linalg.lstsq(a, S.uv1[i], rcond=None)[0]; u = A([x, z, 1.]) @ w * S.size; RGB, V = S.lit['ab'[K[6]]]; r = 5; X, Y = int(np.clip(u[0], r, S.size - r - 1)), int(np.clip(u[1], r, S.size - r - 1)); return RGB[Y - r:Y + r + 1, X - r:X + r + 1].mean((0, 1)), float(V[Y - r:Y + r + 1, X - r:X + r + 1].mean())
    for t in S.things:
        x, y, z = t['at']; r = max([t[q_] or 0 for q_ in 'hwd'] + [.5]) * .5 + .45; r = min(r, 1.6); L_ = [v for v in (read(x + r * math.cos(a), z + r * math.sin(a), True, y + .1) for a in np.linspace(0, 2 * math.pi, 9)[:-1]) if v]; L_.sort(key=lambda v: float(v[0].sum())); u = (np.mean([v[0] for v in L_[len(L_) // 2:]], 0), float(np.median([v[1] for v in L_]))) if L_ else (A([.5, .55, .6]), .6)
        k = {q_: round(float(t[q_]), 3) for q_ in 'hwd' if t[q_]}; out.append(['ph_' + NAMES[t['name']], *[round(float(v), 3) for v in (x, y, z, t['ry'])], k, [round(float(v), 3) for v in u[0]], [round(float(v), 3) for v in u[0] * .45], round(u[1], 2)])
    open('/home/user/Encounters/masters/up/e3c1/parts/road_things.js', 'w', encoding='utf-8').write('''  /* (made by masters/up/e3c1/road/road.py `out`: what others modelled, where each stands outside the gate, and the light of its spot: [file, x, y, z, turn, size, light from above, from below, how much sun]) */
  const ROAD_THINGS = ''' + json.dumps(out).replace('], ["ph', '],\n    ["ph') + ';\n'); print('things', len(out))
def build(): S.things = []; S.page = 0; ground(); alms(); breakfast(); banner(); house(); goods(); S.page = 1; rows(); poles(); hills(); S.page = 0
def outside():
    """what else shades this place, as shade alone: the temple's wall and gate, the trees he planted outside it"""
    S.page = 9; o = lm(.1); [box('conc', a, b, 0, 2.5, 14.82, 15.17, 'fbulr') for a, b in ((-15, -2.8), (2.8, 21.5))]; [box('conc', s * 2.5 - .45, s * 2.5 + .45, 0, 4.3, 14.55, 15.45, 'fblru') for s in (-1, 1)]; box('conc', -3.2, 3.2, 3.9, 6.0, 14.5, 15.5, 'fbudlr')
    for x, y, z, r, h in ((-4.6, 3.6, 17.2, 1.2, 2.0), (4.6, 3.4, 17.4, 1.1, 1.9), (10.2, 5.0, 27.0, 1.7, 2.6), (11.0, 5.4, 37.4, 1.7, 3.0), (24, 7, 21.5, 2.4, 4)): blob('leafy', x, y, z, r * 2, h, r * 2, 2.2); S.cyl('beam', (x, 0, z), (x, y, z), .16, 7)
    for x, z, w, h, d in ((13.6, 18.6, 4.6, 1.9, 1.75), (2.55, 48.0, 1.75, 1.45, 4.5), (-2.5, 57.5, 1.7, 1.45, 4.2)): blob('black', x, h / 2 + .15, z, w, h, d, 4.0)
    S.lm = o
FILL = ((.19, .17, .16), 5.0); PAGES = 2; SUN = (16, 6.5, 18); COL = (1, .72, .46); POW = 4.4; SKYK = .8; TOP = 1.9; OUT, KEY = 'wroad', 'ph_wroad'; ENV = [(0, 1.6, 24.0)]; ENVX = -.7; SIZES = {}
at = lambda x, y, z, dx, dy, dz: ((x, y, z), (x + dx, y + dy, z + dz))
C = dict(f0=at(.2, 1.62, 26, 0, .27, -1), f1=at(.1, 1.62, 21, 0, .29, -1), p0=at(0, 1.62, 13.6, 0, -.03, 1), p1=at(0, 1.62, 13.6, -.5, -.02, 1), p2=at(0, 1.62, 13.6, .5, -.02, 1), r0=at(1.2, 1.62, 24, -.35, .0, 1), r1=at(-1.2, 1.62, 27, .8, .03, .6), s0=at(-3.6, 1.55, 21.6, -.75, -.1, -.75), s1=at(-9.2, 1.55, 21.0, -.6, -.1, -.8), e0=at(2, 1.62, 21, .9, .0, .5))
C = {**C, **{k + 'W': v for k, v in C.items()}}
if __name__ == '__main__':
    import runpy; sys.modules.pop('set', None); import importlib.util; sp = importlib.util.spec_from_file_location('stage_set', '/home/user/Encounters/masters/up/e2c1/tekong/set.py'); m_ = importlib.util.module_from_spec(sp); sp.loader.exec_module(m_); m_.run(globals()); lists() if sys.argv[1] == 'out' else 0
