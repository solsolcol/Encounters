"""inside.py · THE GOLDEN MILE'S INSIDE AS IT WAS (30 Dec 2026, Chad's R323: "better to replace them with real models that are better. I still see a lot of badly generated stuff in your screenshots of the older chapters"; R339: "You really need to push the graphics to a higher level"): the shop corridor and the amulet shop's own room, from photographs of the place before it closed (Remember Singapore, May 2023: the
supermarket's hall with its beige speckled tiles, white ceiling and small round lamps; a corridor under stained ceiling tiles with folding gates; the long hall with its shops. Singapore Kindness Movement: a jewel shop at night, a stair, a food court). Every wall, shopfront, column, lift and counter where his film's corridor and room had them (x -14 to 14, z 0 to 5, 3.6 m; the shop x -4.5 to 4.5, z -7 to 0, 2.9 m), so his lens,
his walk and every person are where they were. EVE=1: the same after hours (episode 3 chapter 5): shutters down, half the lamps out.
   HALL=1: THE ENTRANCE HALL (1 Jan 2027, Chad's R399: "it suddenly cuts from walking outside the building, to being inside the building ... make it more seamless and show him walk the indoors a little more"): ten metres from the glass doors on Beach Road (z 15, where the street's own model stands at its z 0) to the corridor (z 5), at x 8, where a phone shop's front stood; a file of its own (ph_gmhall), its light followed with the corridor standing, so that the same hall is walked into from the street and out of into the corridor.
   python inside.py look|twin|bake|out|env      what stands in the room already (the altar, the counters, the shelves) throws its shade here: occ-e3c3.npz and occ-e3c5.npz, tools/stage/occ.py"""
import sys, os, json, math, random, re; D_ = os.path.dirname(os.path.abspath(__file__)); exec(compile(open(D_ + '/set.py', encoding='utf-8').read().split("\nif __name__ == '__main__':")[0], 'set.py', 'exec'), globals()); exec(compile(open('/home/user/Encounters/masters/up/e2c1/tekong/set.py', encoding='utf-8').read(), 'run.py', 'exec'), globals())
EVE = bool(os.environ.get('EVE')); HALL = bool(os.environ.get('HALL')); HX, HW, HZ = 8.0, 1.85, 15.0; OCC = 'occ-e3c5.npz' if EVE else 'occ-e3c3.npz'; pt = lambda col, rough=.5, t=5, **k: dict(tex=G + 'clean.png', tile=(t, t), col=col, rough=rough, **k)
def sheets2():
    """a floor of 30 cm speckled tiles, the shop's white 60s, ceiling tiles in their bars, small cream mosaic: drawn once, a tile unlike its neighbour"""
    from PIL import Image, ImageFilter; g = np.random.default_rng(11); n = 1024
    def cloud(s): return np.asarray(Image.fromarray((g.random((s, s)) * 255).astype(np.uint8)).resize((n, n), Image.BICUBIC), float) / 255
    def tiles(k, base, var, gap, gcol, spk):
        a = np.ones((n, n, 3)) * A(base, float); c = n // k; yy, xx = np.mgrid[0:n, 0:n]
        for i in range(k):
            for j in range(k): a[i * c:(i + 1) * c, j * c:(j + 1) * c] *= 1 + var * (g.random() - .5) + var * .35 * (g.random(3) - .5)
        if spk: s = g.random((n, n)); s2 = np.asarray(Image.fromarray((g.random((n // 2, n // 2)) * 255).astype(np.uint8)).resize((n, n), Image.BILINEAR), float) / 255; a *= (1 - spk * np.clip((s2 - .80) / .12, 0, 1) - spk * .5 * (s > .93) + spk * .5 * (s < .05))[..., None]
        a *= (1 + .05 * (cloud(9) - .5) + .035 * (cloud(40) - .5))[..., None]; e = np.minimum(np.minimum(xx % c, c - 1 - xx % c), np.minimum(yy % c, c - 1 - yy % c)); m = np.clip((gap - e) / 1.4, 0, 1)[..., None]; return a * (1 - m) + A(gcol, float) * m, e, c
    a, _, _ = tiles(4, (.700, .640, .545), .10, 1.7, (.42, .38, .32), .20); Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).save(G + 'gtile.png')
    a, _, _ = tiles(2, (.845, .840, .820), .030, 1.5, (.60, .59, .565), 0); v = cloud(6) * .5 + cloud(17) * .3 + cloud(48) * .2; a *= (1 + .045 * (v - .5) + .02 * (np.asarray(Image.fromarray((g.random((n // 3, n // 3)) * 255).astype(np.uint8)).resize((n, n), Image.BICUBIC), float) / 255 - .5))[..., None]; Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).save(G + 'stile.png')
    a, e, c = tiles(2, (.86, .855, .835), .035, 0, (1, 1, 1), 0); h = np.asarray(Image.fromarray((g.random((n // 3, n // 3)) * 255).astype(np.uint8)).resize((n, n), Image.BICUBIC), float) / 255; a *= (1 - .30 * np.clip((h - .84) / .08, 0, 1))[..., None]; bar = (e < 10)[..., None]; ln = ((e >= 10) & (e < 13))[..., None]; a = np.where(bar, A([.88, .88, .87]), np.where(ln, a * .62, a)); Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).save(G + 'ceil60.png')
    a, _, _ = tiles(12, (.74, .69, .60), .16, 2.2, (.50, .47, .42), 0); Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).save(G + 'mosaic.png')
M.update(day=dict(col=(.84, .93, 1.0), unlit=True, glow=1, lamp=7.5), rugby=dict(col=(.035, .036, .038), rough=.95, dirt=.4), leafgold=dict(col=(.50, .29, .075), rough=.38, metal=.55), gtile=dict(tex=G + 'gtile.png', tile=(1.2, 1.2), rough=.17, dirt=.45), stile=dict(tex=G + 'stile.png', tile=(1.2, 1.2), rough=.14, dirt=.25), ceil=dict(tex=G + 'ceil60.png', tile=(1.2, 1.2), rough=.95, dirt=.35, grey=.6), ceil2=dict(tex=G + 'ceil60.png', tile=(1.2, 1.2), rough=.95, dirt=.35, grey=.6), mosaic=dict(tex=G + 'mosaic.png', tile=(.6, .6), rough=.30, dirt=.5), plaster=pt((.72, .70, .65), .85, 6, dirt=.35), plasterw=pt((.845, .83, .785), .85, 6, dirt=.22, grey=.35),
         band=dict(col=(.115, .080, .060), rough=.20, dirt=.3), skirt=dict(col=(.10, .062, .042), rough=.35, dirt=.2), alu=dict(col=(.40, .412, .425), rough=.38, dirt=.15), inox=dict(tex=G + 'clean.png', tile=(3, 3), col=(.52, .53, .54), rough=.22, metal=.85, dirt=.1), pane=dict(col=(.62, .70, .70), rough=.03, kind='pane', alpha=.06, env=.55), black=dict(col=(.016, .017, .019), rough=.4, dirt=0), exit=dict(col=(.05, .62, .22), unlit=True, glow=.9, lamp=.8),
         led=dict(col=(1, .985, .955), unlit=True, glow=1.05, lamp=22.0 if EVE else 15.0), ledx=dict(col=(.62, .62, .61), rough=.5, dirt=0), spot=dict(col=(1, .93, .80), unlit=True, glow=1.1, lamp=60.0), spotx=dict(col=(.70, .69, .66), rough=.4, dirt=0), shopled=dict(col=(1, .985, .95), unlit=True, glow=1.05, lamp=12.0), posters=dict(tex=G + 'insigns.png', uv='cell', rough=.42, dirt=0), postlit=dict(tex=G + 'insigns.png', uv='cell', unlit=True, glow=.55 if EVE else .95, lamp=.5 if EVE else 1.3), brown=dict(col=(.10, .035, .02), rough=.45, dirt=.1), navy=dict(col=(.012, .03, .12), rough=.4, dirt=.1), cream=pt((.82, .76, .64), .35), grille=dict(col=(.20, .20, .20), rough=.7))
CEL.update(json.load(open(G + 'insigns.json'))) if os.path.exists(G + 'insigns.json') else None
for k in ('rooms', 'mart', 'signs'): M[k]['lamp'] = (.9 if k == 'mart' else .10) if EVE and k != 'signs' else 1.7 if k != 'signs' else (.35 if EVE else 1.5)
if EVE: M['signs'] = dict(M['signs'], glow=.50); M['rooms'] = dict(M['rooms'], glow=.2)
S = Set(M, dens=52, cut=6.0); q, box = S.q, S.box; CX0, CX1, CZ, CH = -14.0, 14.0, 5.0, 3.6; SX, SD, SH = 4.5, 7.0, 2.9
SHOPS = [(-12, 'travel', 'travel', 1), (-8, 'grocery', 'mart', 0), (-4, 'kitchen', 'kitchen', 0), (0, 'massage', 'massage', 1), (4, 'money', 'gold', 1), (12, 'clothes', 'clothes', 2)]; OURS = [(-11.5, 'clothes', 'remit', 2), (-7.5, 'grocery', 'snacks', 0), (7.5, 'money', 'money', 1), (11.5, 'travel', 'tickets', 1)]
def front(kind, name, how):
    """a shop of the row, its opening 3.7 m at z = 0, looking to +z. how: 0 open to the corridor, 1 behind glass, 2 its shutter down"""
    w, y1 = 3.70, 2.72; down = how == 2 or EVE and not (kind == 'grocery' and name == 'mart')
    if not down: S.room(*(('mart', (0, 0, 1, 1)) if name == 'mart' else ('rooms', ROOM[kind][0])), 0, w, .0, y1, -.05, ROOM[kind][1])
    for s in (-1, 1): box('alu', s * w / 2 - .03, s * w / 2 + .03, 0, y1 + .06, -.08, .05, 'flr', b=.006)
    box('alu', -w / 2, w / 2, y1, y1 + .07, -.08, .05, 'fud', b=.006); box('plaster', -2.0, 2.0, y1 + .07, CH, -.10, -.02, 'f'); box('alu' if HALL else 'black', -1.86, 1.86, y1 + .10, y1 + .80, -.02, .15, 'udlr', b=0); sign('signs', name, -1.86, 1.86, y1 + .10, y1 + .80, .152); box('alu', -1.89, 1.89, y1 + .07, y1 + .10, -.02, .165, 'fudlr', b=.004); box('alu', -1.89, 1.89, y1 + .80, y1 + .83, -.02, .165, 'fudlr', b=.004)
    if down: q('shutter', (-w / 2, .05, -.02), (w / 2, .05, -.02), (w / 2, y1, -.02), (-w / 2, y1, -.02)); box('alu', -w / 2, w / 2, 0, .06, -.05, .02, 'fu', b=.004); [box('black', x - .03, x + .03, .30, .42, -.02, .0, 'fudlr', b=.004) for x in (-1.2, 1.2)]
    elif how == 1:
        for x in (-w / 2 + .95, -.02, w / 2 - .95): box('alu', x - .022, x + .022, .05, y1, -.05, .0, 'flrb', b=.004)
        box('alu', -w / 2, w / 2, 0, .05, -.05, .01, 'fu', b=.004); q('pane', (-w / 2, .05, -.025), (w / 2, .05, -.025), (w / 2, y1, -.025), (-w / 2, y1, -.025)); [box('inox', x - .012, x + .012, .85, 1.35, .02, .045, 'fblr', b=.005) for x in (-.12, .08)]
    else: box('inox', -w / 2, w / 2, 0, .012, -.05, .04, 'fu', b=0)
def corridor():
    q('gtile', (CX0, 0, CZ), (CX1, 0, CZ), (CX1, 0, 0), (CX0, 0, 0)); [flat('band', CX0, CX1, z0, z1, .006) for z0, z1 in ((.32, .47), (4.53, 4.68))]; q('ceil', (CX0, CH, 0), (CX1, CH, 0), (CX1, CH, CZ), (CX0, CH, CZ))
    for i in range(7): x = -12 + i * 4; k = 'led' if i % 2 == 0 or not EVE else 'ledx'; box('white', x - .63, x + .63, CH - .018, CH, 2.32, 2.68, 'dfblr', b=0); q(k, (x - .60, CH - .020, 2.35), (x + .60, CH - .020, 2.35), (x + .60, CH - .020, 2.65), (x - .60, CH - .020, 2.65))
    for i in range(14):
        for z in (.75, 4.25): x = -13 + i * 2; S.lathe('white', (x, CH, z), 'y', [(.066, -.012), (.085, -.012), (.085, 0)], 14); S.lathe('spot' if not EVE or (i + (z > 2)) % 2 == 0 else 'spotx', (x, CH - .008, z), 'y', [(0, 0), (.066, 0)], 14)
    for x, z in ((-10, 1.5), (-2, 3.5), (6, 1.5)): box('white', x - .3, x + .3, CH - .014, CH, z - .3, z + .3, 'dfblr', b=0); [box('grille', x - .26, x + .26, CH - .02, CH - .013, z - .25 + k * .055, z - .22 + k * .055, 'd', b=0) for k in range(10)]
    for x in (-11, -5.2, .6, 5.6, 11): S.cyl('inox', (x, CH - .055, 1.9), (x, CH, 1.9), .012, 8); S.lathe('inox', (x, CH - .055, 1.9), 'y', [(0, -.012), (.022, -.012), (.022, 0)], 10)
    for x, z in ((-3.2, 1.2), (9.6, 3.7)): S.lathe('white', (x, CH, z), 'y', [(0, -.055), (.045, -.05), (.06, -.03), (.06, 0)], 14)
    S.lathe('black', (2.2, CH, 4.0), 'y', [(0, -.108), (.03, -.10), (.06, -.075), (.075, -.03), (.075, 0)], 16); box('white', CX0, CX1, CH - .085, CH - .012, .13, .20, 'fdb', b=.006); S.cyl('steel', (CX0, CH - .14, 4.86), (CX1, CH - .14, 4.86), .021, 8, caps=False); [box('steel', x - .015, x + .015, CH - .165, CH, 4.83, 4.89, 'flr', b=0) for x in range(-13, 14, 3)]
    for x, k, n, h in OURS: c = len(S.C); front(k, n, h); S.moved(c, at=(x, 0, 0))
    for x, k, n, h in SHOPS: c = len(S.C); front(k, n, h); S.moved(c, turn=(0, 180, 0), at=(x, 0, CZ))
    if EVE: a, b = HX - HW, HX + HW; q('shutter', (b, .05, CZ + .02), (a, .05, CZ + .02), (a, 3.02, CZ + .02), (b, 3.02, CZ + .02)); box('alu', a, b, 0, .06, CZ, CZ + .05, 'bu', b=.004); box('plaster', a, b, 3.02, CH, CZ - .07, CZ + .08, 'bd')      # (the way out to Beach Road, its shutter down after hours)
    pier = lambda x0, x1, z0, z1, f: (box('mosaic', x0, x1, .12, CH, z0, z1, f, b=.012), box('band', x0 - .012, x1 + .012, 0, .12, z0 - .012, z1 + .012, f + 'u', b=.006))
    [pier(-14 + i * 4 - .15, -14 + i * 4 + .15, CZ - .10, CZ + .10, 'blr') for i in range(1, 7)]; pier(-14.0, -13.65 - .2, CZ - .10, CZ + .1, 'br'); pier(13.85, 14.0, CZ - .1, CZ + .1, 'bl')
    for s in (-1, 1): pier(*sorted((s * 4.5, s * 5.65)), -.10, .06, 'fblr'); pier(*sorted((s * 9.35, s * 9.65)), -.10, .08, 'flr'); pier(*sorted((s * 13.35, s * 14.0)), -.10, .08, 'flr')
    box('plaster', -SX - .02, SX + .02, SH, CH, -.06, .06, 'fd'); box('black', -2.16, 2.16, SH + .04, SH + .68, .06, .13, 'udlr', b=0)
    for s in (-1, 1):                                                                               # the two columns, tiled, a yellow board on each
        x = s * 7.0; box('mosaic', x - .31, x + .31, .14, CH, 2.89, 3.51, 'fblr', b=.03); box('band', x - .335, x + .335, 0, .14, 2.865, 3.535, 'fblru', b=.012); 0
        a = x + s * .0 + .338; n = 'board1' if s > 0 else 'board2'; cell('boards', n, (a, 1.32, 3.385), (a, 1.32, 2.965), (a, 2.18, 2.965), (a, 2.18, 3.385)); box('frame', x + .31, x + .336, 1.30, 2.20, 2.95, 3.40, 'fbudr', b=0)
    lobby(); c = len(S.C); lobby(); S.moved(c, turn=(0, 180, 0), about=(0, 0, CZ / 2))
def lobby():
    """the end he walks toward (his other walk goes the other way): two lifts in steel, the board between them; the way out hung before it"""
    q('plaster', (CX0, 0, CZ), (CX0, 0, 0), (CX0, CH, 0), (CX0, CH, CZ)); box('band', CX0, CX0 + .015, 0, .12, 0, CZ, 'r', b=0)
    for z in (1.05, 3.95):
        box('inox', CX0, CX0 + .07, 0, 2.42, z - .68, z - .56, 'rfb', b=.008); box('inox', CX0, CX0 + .07, 0, 2.42, z + .56, z + .68, 'rfb', b=.008); box('inox', CX0, CX0 + .07, 2.24, 2.42, z - .68, z + .68, 'rud', b=.008); [box('inox', CX0, CX0 + .02, .01, 2.24, *sorted((z + sd * .005, z + sd * .56)), 'r', b=0) for sd in (-1, 1)]; box('black', CX0, CX0 + .03, 2.52, 2.70, z - .26, z + .26, 'rudfb', b=.006); q('spot' if not EVE else 'spot', (CX0 + .032, 2.57, z + .07), (CX0 + .032, 2.57, z - .07), (CX0 + .032, 2.65, z - .07), (CX0 + .032, 2.65, z + .07))
        zz = z + (.86 if z < 2.5 else -.86); box('inox', CX0, CX0 + .02, .98, 1.26, zz - .055, zz + .055, 'rudfb', b=.004)
    box('black', CX0, CX0 + .05, .76, 2.26, 2.0, 3.0, 'rudfb', b=.01); cell('postlit', 'directory', (CX0 + .053, .80, 2.955), (CX0 + .053, .80, 2.045), (CX0 + .053, 2.22, 2.045), (CX0 + .053, 2.22, 2.955))
    x = CX0 + 1.6; box('white', x - .04, x + .04, CH - .57, CH - .27, 2.15, 2.85, 'fblrud', b=.01); [cell('postlit', 'exit', *(((x + d * .042, CH - .545, 2.17 if d < 0 else 2.83), (x + d * .042, CH - .545, 2.83 if d < 0 else 2.17), (x + d * .042, CH - .295, 2.83 if d < 0 else 2.17), (x + d * .042, CH - .295, 2.17 if d < 0 else 2.83)))) for d in (-1, 1)]; [box('steel', x - .006, x + .006, CH - .27, CH, z - .006, z + .006, 'fblr', b=0) for z in (2.25, 2.75)]
def side(s_, m, name, zc, w, y0, y1, d=.03, rim='black'):
    """a board on one of the hall's side walls (s_ -1: the left as one walks in, 1: the right), its rim round it"""
    X = HX + s_ * HW; x = X - s_ * d; a, b = (zc + w / 2, zc - w / 2) if s_ < 0 else (zc - w / 2, zc + w / 2); cell(m, name, (x, y0, a), (x, y0, b), (x, y1, b), (x, y1, a)); box(rim, *sorted((X, X - s_ * (d + .012))), y0 - .04, y0, zc - w / 2 - .04, zc + w / 2 + .04, 'udfb' + ('r' if s_ < 0 else 'l'), b=0)
    box(rim, *sorted((X, X - s_ * (d + .012))), y1, y1 + .04, zc - w / 2 - .04, zc + w / 2 + .04, 'udfb' + ('r' if s_ < 0 else 'l'), b=0); [box(rim, *sorted((X, X - s_ * (d + .012))), y0, y1, *sorted((zc + e * w / 2, zc + e * (w / 2 + .04))), 'fb' + ('r' if s_ < 0 else 'l'), b=0) for e in (-1, 1)]
def hall():
    """in from Beach Road: the glass doors, the mat, an eating shop open on the left, the coach tickets on the right, the lit posters of where the coaches go, and at its end the corridor and the money changer's light"""
    x0, x1 = HX - HW, HX + HW; q('gtile', (x0, 0, HZ), (x1, 0, HZ), (x1, 0, CZ), (x0, 0, CZ)); [q('band', (a, .006, HZ - .55), (a + .15, .006, HZ - .55), (a + .15, .006, CZ + .05), (a, .006, CZ + .05)) for a in (x0 + .30, x1 - .45)]; q('ceil', (x0, CH, CZ), (x1, CH, CZ), (x1, CH, HZ), (x0, CH, HZ))
    for z in (6.9, 9.7, 12.5): box('white', HX - .18, HX + .18, CH - .018, CH, z - .63, z + .63, 'dfblr', b=0); q('led', (HX - .15, CH - .020, z - .60), (HX + .15, CH - .020, z - .60), (HX + .15, CH - .020, z + .60), (HX - .15, CH - .020, z + .60))
    for i in range(5):
        for s_ in (-1, 1): x, z = HX + s_ * 1.42, 5.9 + i * 1.95; S.lathe('white', (x, CH, z), 'y', [(.066, -.012), (.085, -.012), (.085, 0)], 14); S.lathe('spot', (x, CH - .008, z), 'y', [(0, 0), (.066, 0)], 14)
    box('white', HX - .3, HX + .3, CH - .014, CH, 10.8, 11.4, 'dfblr', b=0); [box('grille', HX - .26, HX + .26, CH - .02, CH - .013, 10.85 + k * .055, 10.88 + k * .055, 'd', b=0) for k in range(10)]; S.cyl('inox', (HX + .7, CH - .055, 8.3), (HX + .7, CH, 8.3), .012, 8); S.lathe('inox', (HX + .7, CH - .055, 8.3), 'y', [(0, -.012), (.022, -.012), (.022, 0)], 10); S.lathe('black', (HX - 1.0, CH, 13.5), 'y', [(0, -.108), (.03, -.10), (.06, -.075), (.075, -.03), (.075, 0)], 16)
    for s_, k, n, zc in ((-1, 'kitchen', 'kitchen', 9.15), (1, 'travel', 'tickets', 8.15)):              # the two shops, and plain wall on either side of each, its dark foot, a rail where hands go
        X = HX + s_ * HW; c = len(S.C); front(k, n, 0); S.moved(c, turn=(0, -90 * s_, 0), at=(X, 0, zc))
        for a, b in ((CZ + .08, zc - 2.0), (zc + 2.0, HZ - .34)):
            q('plaster', *((X, y, z) for y, z in (((0, b), (0, a), (CH, a), (CH, b)) if s_ < 0 else ((0, a), (0, b), (CH, b), (CH, a))))); box('band', *sorted((X, X - s_ * .012)), 0, .12, a, b, ('r' if s_ < 0 else 'l') + 'u', b=0); box('mosaic', *sorted((X, X - s_ * .018)), .12, 1.02, a, b, ('r' if s_ < 0 else 'l') + 'ufb', b=0); box('band', *sorted((X, X - s_ * .026)), 1.02, 1.07, a, b, ('r' if s_ < 0 else 'l') + 'udfb', b=.006)
    for i, n in enumerate(('hatyai', 'timetable', 'coach')): side(1, 'postlit', n, 10.95 + i * 1.22, .86, 1.18, 2.38, .05)
    side(-1, 'postlit', 'directory', 12.25, .96, 1.18, 2.62, .05); side(-1, 'posters', 'promo', 13.55, .62, 1.30, 2.17); side(-1, 'posters', 'menu', 6.15, .62, 1.30, 2.17); side(1, 'posters', 'price', 5.72, .50, 1.30, 2.10)
    box('plaster', x0, x1, 3.02, CH, CZ - .07, CZ + .08, 'fbd'); [box('mosaic', HX + s_ * 2.0 - .15, HX + s_ * 2.0 + .15, .12, CH, CZ + .0, CZ + .10, 'f', b=.012) for s_ in (-1, 1)]; z = 6.0; box('white', HX - .35, HX + .35, CH - .57, CH - .27, z - .04, z + .04, 'fblrud', b=.01); cell('postlit', 'exit', (HX + .33, CH - .545, z - .042), (HX - .33, CH - .545, z - .042), (HX - .33, CH - .295, z - .042), (HX + .33, CH - .295, z - .042)); S.text('black', 'SHOPS  &  LIFTS', F + 'Kanit-SemiBold.ttf', .085, (HX + .05, CH - .45, z + .041), width=.50, depth=.004); S.poly('black', [(0, 0), (.055, -.045), (.055, -.016), (.085, -.016), (.085, .016), (.055, .016), (.055, .045)], (HX - .305, CH - .42, z + .0425), (1, 0, 0), (0, 1, 0)); [box('steel', HX + e * .2 - .006, HX + e * .2 + .006, CH - .27, CH, z - .006, z + .006, 'fblr', b=0) for e in (-1, 1)]
    # the doors: a steel frame across the whole mouth, a pane either side, glass over them; the two that slide are the game's (they open as he comes)
    z0, z1 = HZ - .34, HZ - .20; [box('alu', HX + e * HW - (.0 if e < 0 else .09), HX + e * HW + (.09 if e < 0 else .0), 0, CH, HZ - .36, HZ, 'fblr', b=.01) for e in (-1, 1)]; [box('alu', HX + e * 1.02 - .03, HX + e * 1.02 + .03, 0, 2.40, z0, z0 + .06, 'fblr', b=.006) for e in (-1, 1)]; box('alu', x0, x1, 2.40, 2.64, z0 - .02, z1 + .02, 'fbud', b=.01); box('alu', x0, x1, 3.02, CH, z0 - .02, z1 + .02, 'fbd', b=.01)
    for e in (-1, 1): a, b = sorted((HX + e * 1.05, HX + e * (HW - .09))); q('pane', (a, .07, z0 + .03), (b, .07, z0 + .03), (b, 2.40, z0 + .03), (a, 2.40, z0 + .03)); box('alu', a, b, 0, .07, z0, z0 + .06, 'fbu', b=.004); [box('alu', a, b, y, y + .012, z0 + .032, z0 + .036, 'fb', b=0) for y in (1.02, 1.08, 1.14)]
    q('pane', (x0 + .09, 2.64, z0 + .03), (x1 - .09, 2.64, z0 + .03), (x1 - .09, 3.02, z0 + .03), (x0 + .09, 3.02, z0 + .03)); [box('alu', HX + e * .62 - .012, HX + e * .62 + .012, 2.64, 3.02, z0, z0 + .05, 'fblr', b=0) for e in (-1, 1)]
    flat('rugby', HX - 1.0, HX + 1.0, 12.9, 14.35, .008); box('inox', HX - 1.02, HX + 1.02, 0, .010, HZ - .40, HZ - .16, 'u', b=0); pg = S.page; S.page = 9; q('day', (x1, .05, HZ + .55), (x0, .05, HZ + .55), (x0, 3.1, HZ + .55), (x1, 3.1, HZ + .55)); S.page = pg
    T = S.thing; r = math.radians; n0 = len(S.things)
    for z, t in ((11.95, 88), (12.62, 92), (13.28, 90)): T(O + '06d0836f.glb', HX - HW + .34, 0, z, ry=r(t), h=.82, name='monobloc')
    T(O + '9b266e1d.glb', HX + HW - .30, 0, 10.55, ry=r(-70), h=1.02, name='luggage'); T(O + '9b266e1d.glb', HX + HW - .28, 0, 11.0, ry=r(-100), h=.84, name='luggage'); T(O + 'fc568005.glb', HX - HW + .34, 0, 14.15, h=1.35, name='plant'); T(O + 'fc568005.glb', HX + HW - .34, 0, 14.15, ry=2.1, h=1.30, name='plant'); T(O + 'fc568005.glb', HX + HW - .34, 0, 5.55, ry=1.0, h=1.20, name='plant'); [t.update(hall=1) for t in S.things[n0:]]
def shopshell():
    """the amulet shop's own room: white polished tiles, plain walls with their dark skirting, the ceiling's grid with its six lamps and seven small ones where they were"""
    S.lm = 1.15; q('stile', (-SX, 0, 0), (SX, 0, 0), (SX, 0, -SD), (-SX, 0, -SD)); q('ceil2', (-SX, SH, -SD), (SX, SH, -SD), (SX, SH, 0), (-SX, SH, 0)); S.lm = 1.0
    q('plasterw', (-SX, 0, -SD), (SX, 0, -SD), (SX, SH, -SD), (-SX, SH, -SD)); q('plasterw', (-SX, 0, 0), (-SX, 0, -SD), (-SX, SH, -SD), (-SX, SH, 0)); q('plasterw', (SX, 0, -SD), (SX, 0, 0), (SX, SH, 0), (SX, SH, -SD))
    box('skirt', -SX, SX, 0, .10, -SD, -SD + .018, 'fu', b=.004); box('skirt', -SX, -SX + .018, 0, .10, -SD, 0, 'ru', b=.004); box('skirt', SX - .018, SX, 0, .10, -SD, 0, 'lu', b=.004)
    for i, (x, z) in enumerate([(a, b) for a in (-1.5, 1.5) for b in (-1.2, -3.0, -4.8)]): k = 'shopled' if not EVE or i in (1, 2, 3) else 'ledx'; box('white', x - .32, x + .32, SH - .012, SH, z - .62, z + .62, 'dfblr', b=0); q(k, (x - .29, SH - .014, z - .59), (x + .29, SH - .014, z - .59), (x + .29, SH - .014, z + .59), (x - .29, SH - .014, z + .59))
    for x, z in ((-3.2, -1.4), (-3.2, -2.6), (-3.2, -3.8), (3.2, -1.5), (3.2, -2.6), (3.2, -3.6), (0, -6.2)): S.lathe('white', (x, SH, z), 'y', [(.072, -.010), (.092, -.010), (.092, 0)], 16); S.lathe('spot', (x, SH - .007, z), 'y', [(0, 0), (.072, 0)], 16)
    box('white', -.3, .3, SH - .014, SH, -4.0, -3.4, 'dfblr', b=0); [box('grille', -.26, .26, SH - .02, SH - .013, -3.96 + k * .055, -3.93 + k * .055, 'd', b=0) for k in range(10)]; S.cyl('inox', (.9, SH - .05, -2.1), (.9, SH, -2.1), .011, 8)
    yT = 2.25; box('plasterw', -SX, SX, yT, SH, -.065, .0, 'bd'); q('plaster', (-SX, yT, .062), (SX, yT, .062), (SX, SH, .062), (-SX, SH, .062)); box('plaster', -SX, SX, yT, yT + .01, .0, .062, 'd', b=0)
    box('alu', -SX, SX, yT - .035, yT + .035, -.03, .085, 'fbud', b=.006); box('alu', -SX, SX, 0, .07, -.03, .085, 'fbu', b=.006)                                   # the shop's front in its frame, each upright where it stood
    for x in [-SX + .04, -2.6, -.62, .62, 2.6, SX - .04] + ([] if EVE else [0]): box('alu', x - .032, x + .032, .07, yT - .035, -.03, .085, 'fblr', b=.007)
    box('white', -SX, -SX + .25, 2.40, 2.71, -5.69, -4.71, 'rfbud', b=.035); box('grille', -SX + .249, -SX + .253, 2.425, 2.47, -5.62, -4.78, 'rud', b=0); box('white', -SX, -SX + .05, 2.60, 2.67, -SD, -5.69, 'rud', b=.006); box('white', -SX, -SX + .05, .10, 2.60, -SD, -SD + .06, 'rf', b=.006); box('exit', -SX + .249, -SX + .252, 2.50, 2.506, -4.80, -4.77, 'r', b=0)      # the air-conditioner and its pipe

def stands():
    """what stood in the corridor before each shop: the boards, the price list on its easel, the brochures, a table for two, the papers on the glass"""
    def ab(x, z, name, frame, back=False):
        c = len(S.C)
        for s in (1, -1):
            k = len(S.C); box(frame, -.28, .28, .02, .92, -.012, .012, 'fblru', b=.008); s > 0 and cell('posters', name, (-.255, .10, .0135), (.255, .10, .0135), (.255, .895, .0135), (-.255, .895, .0135)); S.moved(k, turn=(-10 * s, 0 if s > 0 else 180, 0) if s > 0 else (-10, 0, 0), at=(0, 0, .16 * s)) if s > 0 else S.moved(k, turn=(10, 0, 0), at=(0, 0, -.16))
        S.moved(c, turn=(0, 180, 0) if back else (0, 0, 0), at=(x, 0, z))
    if not EVE:
        ab(8 - 1.32 if EVE else 10.62, CZ - .62, 'sim', 'navy', True); ab(-4 - 1.32, CZ - .62, 'menu', 'brown', True); ab(-12 - 1.3, CZ - .66, 'coach', 'steel', True); ab(11.5 - 1.3, .66, 'hatyai', 'red')
        c = len(S.C); [box('brown', s * .25 - .014, s * .25 + .014, 0, 1.42, -.012, .012, 'fblru', b=.004) for s in (-1, 1)]; box('brown', -.27, .27, .55, .58, -.02, .035, 'fudlr', b=.004); cell('posters', 'price', (-.235, .60, .014), (.235, .60, .014), (.235, 1.258, .014), (-.235, 1.258, .014)); box('brown', -.245, .245, .59, 1.27, -.006, .012, 'budlr', b=0); S.moved(c, turn=(-8, 0, 0)); k = len(S.C); box('brown', -.012, .012, 0, 1.36, -.012, .012, 'fblru', b=.004); S.moved(k, turn=(14, 0, 0), at=(0, 0, -.57)); S.moved(c, turn=(0, 180, 0), at=(0 + 1.3, 0, CZ - .58))
        c = len(S.C); box('steel', -.21, .21, .0, .03, -.16, .16, 'fblru', b=.006); box('steel', -.02, .02, .03, 1.42, -.02, .02, 'fblru', b=.004)
        for i in range(3):
            k = len(S.C); box('steel', -.20, .20, 0, .015, 0, .07, 'fudlrb', b=0); [cell('posters', n, (-.195 + j * .135, .016, .03), (-.075 + j * .135, .016, .03), (-.075 + j * .135, .19, .0), (-.195 + j * .135, .19, .0)) for j, n in enumerate((('coach', 'hatyai', 'sim'), ('hatyai', 'price', 'coach'), ('menu', 'coach', 'hatyai'))[i])]; S.moved(k, at=(0, .55 + i * .28, .02))
        S.moved(c, turn=(0, 180, 0), at=(-12 + 1.35, 0, CZ - .5))
        x, z = -2.75, CZ - .52; box('cream', x - .32, x + .32, .725, .75, z - .32, z + .32, 'udfblr', b=.012); S.cyl('steel', (x, .02, z), (x, .725, z), .024, 12); S.lathe('steel', (x, 0, z), 'y', [(.22, 0), (.21, .018), (.03, .03)], 20)
    for x, k, n, h in SHOPS + OURS:                                                                  # the papers on the glass, a hand's breadth from its edge
        far = any(x == a[0] and n == a[2] for a in SHOPS); at = dict(travel='hatyai', kitchen=None, massage='price', gold=None, phones='sim', money='rates', tickets='timetable', mart='promo', snacks='promo', clothes='tolet', remit='tolet').get(n)
        if not at or EVE and h != 2 and n != 'mart' or n in ('mart', 'snacks'): continue
        lit = at in ('rates', 'timetable'); w, t = {'rates': (.86, .86), 'timetable': (.80, .80), 'tolet': (.62, .44)}.get(at, (.34, .476)); X, Y, Z = {'rates': (-1.28, 1.42, -.06), 'timetable': (-1.28, 1.42, -.06), 'tolet': (.35, 1.35, .004)}.get(at, (-1.48, 1.28, .002)); c = len(S.C); cell('postlit' if lit else 'posters', at, (X - w / 2, Y, Z), (X + w / 2, Y, Z), (X + w / 2, Y + t, Z), (X - w / 2, Y + t, Z)); lit and box('black', X - w / 2 - .02, X + w / 2 + .02, Y - .02, Y + t + .02, Z - .04, Z - .003, 'fudlrb', b=0); S.moved(c, turn=(0, 180, 0) if far else (0, 0, 0), at=(x, 0, CZ if far else 0))
def goods2():
    T = S.thing; r = math.radians
    if not EVE:
        T(O + '3020e2e3.glb', -8.95, 0, 4.42, ry=r(180), w=1.5, name='fruit'); T(O + '3d9d8983.glb', -6.85, 0, 4.50, ry=r(172), w=.85, name='noodles'); T(O + '3d9d8983.glb', -6.86, .24, 4.50, ry=r(188), w=.85, name='noodles'); T(O + '7e4d5f92.glb', -6.55, 0, .62, ry=r(4), w=.58, name='tray'); T(O + '7e4d5f92.glb', -6.55, .20, .62, ry=r(-6), w=.58, name='tray')
        T(O + '9b266e1d.glb', 10.35, 0, .62, ry=r(25), h=1.02, name='luggage'); T(O + '9b266e1d.glb', -13.3, 0, 4.45, ry=r(200), h=.92, name='luggage'); T(O + 'fc568005.glb', 5.95, 0, .50, h=1.35, name='plant'); T(O + 'fc568005.glb', -5.05, 0, 4.48, ry=2.1, h=1.25, name='plant'); T(O + '3f63a5ab.glb', 12.95, 0, .72, ry=r(20), h=.82, name='chair')
        T(O + 'fba6b5a8.glb', 13.2, 0, 4.4, ry=r(90), h=1.05, name='bins'); T(O + '06d0836f.glb', -2.75 + .56, 0, CZ - .52, ry=r(-90), h=.82, name='monobloc'); T(O + '06d0836f.glb', -2.75 - .56, 0, CZ - .52, ry=r(90), h=.82, name='monobloc'); T(O + 'fc568005.glb', 0 + 1.62 - 3.2, 0, CZ - .42, ry=.7, h=1.05, name='plant')
def build():
    """the corridor and the shop; by day the hall with them. Whose light it is: HALL=1 the hall's, the rest only standing there (page 9); else the other way about"""
    corridor(); shopshell(); stands(); goods2(); n = len(S.C)
    if EVE: return
    hall()
    for i, C in enumerate(S.C): S.C[i] = C[:6] + ((0 if (i >= n) == HALL else 9) if C[6] != 9 else 9,) + C[7:]
def outside():
    """what already stands there, for its shade: taken out of the game as it is in play; nobody (they move), and nothing of the old walls, floor and ceiling that this room stands for"""
    if os.path.exists(D_ + '/' + OCC): stand_occ(D_ + '/' + OCC)
    else: print('NO OCC', OCC)
def inside_spots():
    """what others modelled, where each stands in here, and the light of its spot"""
    out = []; Z = S.lit
    def read(x, z, up, y):
        best = None
        for i, C in enumerate(S.C):
            if S.uv1[i] is None or C[6] > 2 or abs(C[5][0][1] - (1 if up else -1)) > .01 or S.M[C[0]].get('unlit'): continue
            P = C[1]
            if not (P[:, 0].min() - .01 <= x <= P[:, 0].max() + .01 and P[:, 2].min() - .01 <= z <= P[:, 2].max() + .01) or np.ptp(P[:, 0]) * np.ptp(P[:, 2]) < .8: continue
            d = (y - P[0, 1]) if up else (P[0, 1] - y)
            if d < -.05 or (best and d >= best[0]): continue
            best = (d, i)
        if not best: return None
        i = best[1]; C = S.C[i]; P = C[1]; a = A([P[:, 0], P[:, 2], np.ones(len(P))]).T; w = np.linalg.lstsq(a, S.uv1[i], rcond=None)[0]; u = A([x, z, 1.]) @ w * S.size; RGB, V = Z['abc'[C[6]]]; r = 5; X, Y = int(np.clip(u[0], r, S.size - r - 1)), int(np.clip(u[1], r, S.size - r - 1)); return RGB[Y - r:Y + r + 1, X - r:X + r + 1].mean((0, 1))
    for t in S.things:
        if bool(t.get('hall')) != HALL: continue
        x, y, z = t['at']; r = max([t[q] or 0 for q in 'hwd'] + [.5]) * .5 + .35; L = sorted([v for v in (read(x + r * math.cos(a), z + r * math.sin(a), True, y + .1) for a in np.linspace(0, 2 * math.pi, 9)[:-1]) if v is not None], key=lambda v: float(v.sum())); u = np.mean(L[len(L) // 2:], 0) if L else A([.4, .4, .4]); out.append(['ph_' + NAMES[t['name']], *[round(float(v), 3) for v in (x, y, z, t['ry'])], {q: round(float(t[q]), 3) for q in 'hwd' if t[q]}, [round(float(v), 3) for v in u], [round(float(v) * .42, 3) for v in u]])
    J = json.dumps(out).replace('], ["ph', '],\n      ["ph')
    for ch in (['e3c5'] if EVE else ['e3c3', 'e3c4']): open('/home/user/Encounters/masters/up/%s/parts/%s_things.js' % (ch, 'hall' if HALL else 'inside'), 'w', encoding='utf-8').write((LAYHALL if HALL else LAY) % (KEY, LEVEL.get(KEY, '1.0'), TOP, J))
    print('things', len(out))
# how bright each of them stands in the game, where it was set by eye against his own: it stands HERE, for this file writes the game's line (1 Jan 2027: it stood in the game's line alone, and the next run of this recipe put 1.0 back over it: half an hour before a build, unseen by any check)
LEVEL = {'ph_gmev': '2.1 /* (31 Dec 2026, Chad\'s R386 and R360, held against his own: the corridor he walks down has its lights on, a cream floor under them, and stood at a third of that) */'}
LAY = '''  /* THE GOLDEN MILE'S INSIDE AS IT WAS (made by masters/up/e3c3/street/inside.py `out`; 30 Dec 2026, Chad's R323: "better to replace them with real models that are better", R339: "You really need to push the graphics to a higher level"): the shop corridor and the amulet shop's own room, from photographs taken there before it closed, their light followed once. Every wall, front, column and lift stands where the
     old one stood; the old ones stay behind them, laid aside, and are drawn again only if the file never lands. H: { mallG, shopG, shell: the old room's floor, ceiling, walls, lamps and frame }; what others modelled: [file, x, y, z, turn, size, light from above, from below] */
  function insideAsItWas(ctx, THREE, H) {
    const P = ctx.props, KEY = '%s', GAIN = %s, TOP = %s, FILM = 1.25; if (!P || !P.place) return null;
    const THINGS = %s;
    const stays = (o) => { if (o.userData.stay || !o.visible || (o.material && o.material.visible === false) || /^(place:|dress:|props:)/.test(o.name)) return true; let k = false; o.traverse(q => { if (q.isSkinnedMesh || q.userData.stay) k = true; }); return k; };
    const lit = { who: 0.62, film: FILM, shine: 16, sun: [0, 1, 0], gain: GAIN, power: 0.0001, env: KEY + 'env', boxes: [[[-14.05, 0, -0.05], [14.05, 3.6, 5.05], [0, 1.5, 2.5]], [[-4.55, -0.05, -7.05], [4.55, 2.9, 0], [0, 1.45, -3.2]]] };
    return P.place(H.mallG, KEY, { ...lit, light: [KEY + 'a'], shade: KEY + 's', top: TOP, lamp: 1, with: () => [...H.shell, ...H.mallG.children.filter(o => !stays(o))], then: () => {
      for (const T of THINGS) { const q = P.dress(H.mallG, [[T[0], T[1], T[2], T[3], T[4], { ...T[5], soft: false }]]); if (q) q.then(L => { for (const m of (L || []).flat()) if (m) { m.userData.stay = 1; P.stood(m, { film: FILM, sun: [0, 1, 0], gain: GAIN, power: 0.0001, env: KEY + 'env', up: T[6].map(v => v * GAIN), low: T[7].map(v => v * GAIN), vis: 0 }); } }); }
    } });
  }
'''
LAYHALL = '''  /* THE ENTRANCE HALL OF THE GOLDEN MILE (made by masters/up/e3c3/street/inside.py with HALL=1; 1 Jan 2027, Chad's R399: "it suddenly cuts from walking outside the building, to being inside the building ... make it more seamless and show him walk the indoors a little more"): ten metres from the glass doors on Beach Road to the corridor, an eating shop and the coach tickets open on it, the lit posters
     of where the coaches go. It stands beside the corridor it opens into, and, for the opening film, once more behind the doors of the street's own building: the same hall, walked into there and out of here */
  function hallAsItWas(ctx, THREE, H) {
    const P = ctx.props, KEY = '%s', GAIN = %s, TOP = %s, FILM = 1.25; if (!P || !P.place) return null;
    const THINGS = %s;
    const B = [[6.1, -0.05, 4.95], [9.9, 3.6, 15.05], [8, 1.5, 10]];
    return P.place(H.mallG, KEY, { who: 0.62, film: FILM, shine: 5 /* (16, the corridor's, gave the whole bright street back in this floor: a white sheet from the doors to the lens, 1 Jan 2027) */, sun: [0, 1, 0], gain: GAIN, power: 0.0001, env: KEY + 'env', boxes: [B, B], light: [KEY + 'a'], shade: KEY + 's', top: TOP, lamp: 1, then: () => {
      for (const T of THINGS) { const q = P.dress(H.mallG, [[T[0], T[1], T[2], T[3], T[4], { ...T[5], soft: false }]]); if (q) q.then(L => { for (const m of (L || []).flat()) if (m) { m.userData.stay = 1; P.stood(m, { film: FILM, sun: [0, 1, 0], gain: GAIN, power: 0.0001, env: KEY + 'env', up: T[6].map(v => v * GAIN), low: T[7].map(v => v * GAIN), vis: 0 }); } }); }
    } });
  }
'''
SUN = (0, 1, 0); COL = (1, 1, 1); POW = 1e-6; SKYK = 0.0; PAGES = 1; TOP = 2.4; OUT, KEY = ('ineve', 'ph_gmev') if EVE else ('inhall', 'ph_gmhall') if HALL else ('inday', 'ph_gmin'); ENV = [(HX, 1.5, 10.0), (HX, 1.5, 10.0)] if HALL else [(0.0, 1.5, 2.5), (0.0, 1.45, -3.2)]; ENVX = -4.0; SIZES = {'insigns.png': (1536, 768), 'rooms.png': (2048, 768), 'signs.png': (2048, 2048), 'grocery.png': (1024, 768)}
S.dens = 76 if HALL else S.dens
C = dict(hall=((8.5, 1.72, 13.3), (8.05, 1.45, 0)), hallW=((8.5, 1.72, 13.3), (8.05, 1.45, 0)), door=((8.1, 1.85, 18.6), (8.0, 1.5, 4)), corner=((8.5, 1.7, 6.6), (4.0, 1.42, 1.9)), walk=((11.5, 1.6, 2.4), (-14, 1.5, 2.4)), walkW=((11.5, 1.6, 2.4), (-14, 1.5, 2.4)), roomW=((-3.6, 1.6, -.6), (3, 1.2, -6.5)), room2W=((3.6, 1.6, -.9), (-3, 1.2, -6.5)))
if __name__ == '__main__': pictures(); sheets2(); run(globals()); sys.argv[1] == 'out' and inside_spots()
