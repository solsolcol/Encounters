"""koh.py · MR KOH'S COURT AND HIS ROOMS, AS SUCH A HOME REALLY IS (2 Jan 2027, Chad's R391, R392 "Many chapters still look bad", R344, R346, R454). Episode 4 chapter 5: the court where the nine are fought, and the living and dining rooms where Mr Koh tells what presses on his chest, were flat painted faces with painted pools of light.
It is the same home, on his very numbers and in his own colours: the court of concrete pavers open to the sky between walls three storeys high, its darker path, its dado of small brown tiles over a grey plinth, the slab's band at each storey; the front of the house with its door and two windows; inside, polished stone-look tiles, warm plaster, a cornice, dark timber at the
doors and the floor's edge. What a real one has beside: the windows set into the thickness of the wall with a sill that throws the rain off, a drain under its grating along the court's foot, lined and framed doorways, switches, sockets and the breaker box, a cornice run in plaster, a ceiling lamp of opal glass in the sitting room.
From photographs (looked at on the working machine, never committed): StackedHomes' pages of old freehold apartments, of odd layouts in old condominiums and of units of the week (cream polished floors that give back the lamps, white cornices, pendants low over the table, timber at the doors, a patio's rough rendered wall).
His furniture, lamps, door, gate, planters, glass, curtains, pictures and everything beyond the wall stay his and stand in this light. Followed once for each of: the sky over the court and beyond the glass, the court's two wall lamps, the pendant over the table (the one that flickers), the table lamp with the sitting room's own.
   python koh.py look|bake|out|env|surf|behind [camera ..]"""
import os, sys, math, random
DK = os.path.dirname(os.path.abspath(__file__)); MF = '/home/user/Encounters/masters/up/e4c4/flat/mala.py'; __file__ = MF; srcm = open(MF, encoding='utf-8').read(); exec(compile(srcm[:srcm.index("FT = tiles('mala30b.png'")], 'mala.py', 'exec'), globals()); __file__ = DK + '/koh.py'
T40 = tiles('kohpave40.png', 4, (168, 160, 146), .075, 3.4, (84, 79, 72), .8, 28503); T30 = tiles('kohpath30.png', 4, (138, 128, 116), .07, 3.2, (70, 64, 58), .7, 28504); T15 = tiles('kohdado15.png', 4, (176, 168, 152), .06, 2.6, (124, 116, 104), .25, 28527); T60 = tiles('kohin60.png', 2, (214, 200, 178), .028, 1.6, (126, 114, 98), .45, 28506)
M = dict(pave=dict(tex=T40, tile=(1.6, 1.6), rough=.84, envk=.15, dirt=.5), path=dict(tex=T30, tile=(1.2, 1.2), rough=.78, envk=.18, dirt=.45), dado=dict(tex=T15, tile=(.6, .6), rough=.34, envk=.35, dirt=.4), cwall=P('#ddd5c4', .93, 2.6, dirt=.62), face9=P('#e7e1d3', .92, 2.6, dirt=.55), band=scan('concrete_wall_006', '#8f8a82', 2.4, .86, .7, dirt=.5), sill=scan('concrete_wall_006', '#a29b8f', 2.4, .8, .6, dirt=.55),
         floor9=dict(tex=T60, tile=(1.2, 1.2), rough=.15, envk=.6, dirt=.10), wall=IN('#e3d9c6', .88, dirt=.10), ceil=IN('#e8e4da', .94, dirt=.03), cove=IN('#ebe7dd', .9), timber=scan('oak_veneer_01', '#4a3526', .9, .42, .35, True, dirt=.15), skirt9=scan('oak_veneer_01', '#54402f', .9, .45, .35, True, dirt=.2), steel=dict(col=(.52, .53, .54), rough=.34, metal=.85, dirt=.3), iron=dict(col=tuple(lin('#3f4144').tolist()), rough=.5, metal=.5), dark=flat('#0b0a0c', .95),
         white=flat('#ece9df', .38), whitem=flat('#dedacd', .6), black=flat('#141516', .5), brass=dict(col=tuple(lin('#a07c3c').tolist()), rough=.35, metal=.8), opal=dict(col=tuple(lin('#fff1d6').tolist()), unlit=True, glow=1.0, lamp=5.0, lg='side'),
         skyl=lamp('#ffffff', 1.9, 'sky'), courtl=lamp('#ffca86', 520.0, 'court'), pendl=lamp('#ffd9a4', 120.0, 'pend'), pendb=lamp('#ffd9a4', 210.0, 'pend'), sidel=lamp('#ffd6a0', 90.0, 'side'), opall=lamp('#ffe2b6', 15.0, 'side'), gobo=dict(col=(.18, .13, .09), rough=.8, gobo=1))
S = Set(M, dens=54, cut=3.2); q, box = S.q, S.box
a_, b_ = src_.index('def lm(k):'), src_.index('def living():'); helpers = src_[a_:b_].replace(src_[src_.index('X0, X1, Z0, Z1, H, TH = '):src_.index('up = lambda m')], ''); exec(compile(helpers, 'flat4.py', 'exec'), globals())
CX0, CX1, CZ0, CZ1, TOPW, ST = -12.5, -4.5, -16.6, -5.8, 8.85, 2.95; GX, DA0, DA1, DHH = -8.5, -8.9, -8.1, 2.10; WA, WB = (-10.95, .85, -10.0, 2.10), (-7.0, .85, -6.05, 2.10); SW9 = [(-16.0, -14.8), (-12.4, -11.2), (-8.8, -7.6)]; UW9 = [(-10.45, -9.25), (-7.75, -6.55)]
LX0, LX1, LZ0, LZ1, DX1, DZ1, HH = -12.3, -5.1, -5.5, -1.6, -8.5, 1.6, 2.70; TZ0, TZ1, TH9 = -4.7, -2.6, 2.15; VZ0, VZ1, VY0, VY1 = -.75, .75, .9, 2.1
def band(*a, **k9):
    """a band, a plinth or a coping runs in one piece, as it is cast: never cut into lengths (the inventory read the lengths as an empty space where his long side had been, 2 Jan 2027)"""
    c9, S.cut = S.cut, 30.0; box('band', *a, **k9); S.cut = c9
def hole_z(x, f, z0, z1, y0, y1, d=.10, sill=True):
    """a window's opening in a wall that runs along z: its reveals, and a sill of cast stone that stands out and falls outward"""
    a, b = sorted((x, x - f * d)); o = lm(.8); wz('cwall', a, b, y0, y1, z0, 1); wz('cwall', a, b, y0, y1, z1, -1); down('cwall', a, b, z0, z1, y1)
    if sill: box('sill', *sorted((x - f * d, x + f * .06)), y0 - .05, y0, z0 - .05, z1 + .05, 'udfb' + ('r' if f > 0 else 'l'), b=.008)
    S.lm = o
def hole_x(z, f, x0, x1, y0, y1, d=.10, sill=True, m='cwall'):
    a, b = sorted((z, z - f * d)); o = lm(.8); wx(m, a, b, y0, y1, x0, 1); wx(m, a, b, y0, y1, x1, -1); down(m, x0, x1, a, b, y1)
    if sill: box('sill', x0 - .05, x1 + .05, y0 - .05, y0, *sorted((z - f * d, z + f * .06)), 'udlr' + ('f' if f > 0 else 'b'), b=.008)
    S.lm = o
def court():
    o = lm(1.0); up('pave', CX0, GX - .6, CZ0 + .2, CZ1, 0); up('pave', GX + .6, CX1, CZ0 + .2, CZ1, 0); up('path', GX - .6, GX + .6, CZ0, CZ1, .004); up('pave', GX - .84, GX - .6, CZ0, CZ0 + .2, 0); up('pave', GX + .6, GX + .84, CZ0, CZ0 + .2, 0)
    # the side walls, storey by storey, with the homes' windows
    for x, f in ((CX0, 1), (CX1, -1)):
        H9 = [(a, k * ST + .9, b, k * ST + 2.1) for k in (1, 2) for a, b in SW9] + ([(-9.1, 1.0, -7.7, 2.15)] if f > 0 else []); S.lm = 1.0; wallx('cwall', CZ0, CZ1, .8, 3.4, x, f, H9); S.lm = .55; wallx('cwall', CZ0, CZ1, 3.4, TOPW, x, f, H9)
        for a, y0, b, y1 in H9: S.lm = 1.0; hole_z(x, f, a, b, y0, y1)
        S.lm = 1.0; wx('dado', CZ0 + .2, CZ1, .15, .8, x + f * .008, f); box('dado', *sorted((x, x + f * .012)), .792, .806, CZ0 + .2, CZ1, 'u' + ('r' if f > 0 else 'l'), b=.003); band( *sorted((x, x + f * .022)), 0, .155, CZ0 + .2, CZ1, 'u' + ('r' if f > 0 else 'l'), b=.006); S.lm = .6
        for k in (1, 2): band( *sorted((x, x + f * .06)), k * ST - .13, k * ST + .09, CZ0, CZ1, 'ud' + ('r' if f > 0 else 'l') + 'f', b=.010)
        band( *sorted((x - f * .2, x + f * .05)), TOPW, TOPW + .2, CZ0, CZ1, 'ud' + ('r' if f > 0 else 'l'), b=.015)
    # the front of his house, and the two homes over it
    F9 = [WA, (DA0, 0, DA1, DHH), WB]; S.lm = 1.15; wallz('cwall', CX0, CX1, .8, 3.0, CZ1, -1, F9); S.lm = .6; wallz('cwall', CX0, CX1, 3.0, TOPW, CZ1, -1, [(a, k * ST + .9, b, k * ST + 2.1) for k in (1, 2) for a, b in UW9]); S.lm = 1.15
    for a, b in ((CX0, DA0 - .06), (DA1 + .06, CX1)): wz('dado', a, b, .15, .8, CZ1 - .008, -1); box('dado', a, b, .792, .806, CZ1 - .012, CZ1, 'ub', b=.003); band( a, b, 0, .155, CZ1 - .022, CZ1, 'ub', b=.006)
    for h in (WA, WB): hole_x(CZ1, -1, h[0], h[2], h[1], h[3], d=.103)
    for k in (1, 2):
        S.lm = .6; band( CX0, CX1, k * ST - .13, k * ST + .09, CZ1 - .06, CZ1, 'udb', b=.010)
        for a, b in UW9: hole_x(CZ1, -1, a, b, k * ST + .9, k * ST + 2.1)
    band( CX0, CX1, TOPW, TOPW + .2, CZ1 - .05, CZ1 + .2, 'udb', b=.015)
    # the low front wall: inside face, top, its ends at the gate's posts; the walkway sees its other face
    S.lm = .9
    for a, b in ((CX0, GX - 1.05), (GX + 1.05, CX1)):
        wz('cwall', a, b, .8, 1.5, CZ0 + .2, 1); wz('cwall', a, b, 0, 1.5, CZ0, -1); wz('dado', a, b, .15, .8, CZ0 + .208, 1); band( a, b, 0, .155, CZ0 + .2, CZ0 + .222, 'uf', b=.006); box('sill', a, b, 1.49, 1.56, CZ0 - .04, CZ0 + .24, 'udfblr', b=.014); wx('cwall', CZ0, CZ0 + .2, 0, 1.5, a if a > GX else b, -1 if a > GX else 1)
    # the drain along the west wall under its grating, the falls to it, a floor trap by the door
    S.lm = 1.2; gx0, gx1 = CX0 + .10, CX0 + .26
    up('dark', gx0, gx1, CZ0 + 1.9, CZ1 - .35, .002); [box('steel', *sorted((x, x + w)), .002, .010, CZ0 + 1.9, CZ1 - .35, 'ulr', b=.002) for x, w in ((gx0 - .012, .020), (gx1 - .008, .020))]
    for i in range(44): z = CZ0 + 1.95 + i * .195; box('steel', gx0 + .006, gx1 - .006, .003, .009, z, z + .026, 'ufb', b=.0015)
    S.lathe('steel', (DA1 + .55, 0, CZ1 - .42), 'y', [(.075, 0), (.075, .005), (.060, .007), (0, .007)], 20)
    S.lm = o
def arch(x0, x1, z, f, h=2.1, w=.07, t=.018):
    """a doorway's lining and its architrave in dark timber, in a wall along x"""
    a, b = sorted((z, z + f * t)); m = 'f' if f > 0 else 'b'; box('timber', x0 - w, x0, 0, h + w, a, b, m + 'lr', b=.003); box('timber', x1, x1 + w, 0, h + w, a, b, m + 'lr', b=.003); box('timber', x0, x1, h, h + w, a, b, m + 'ud', b=.003)
def rooms():
    o = lm(1.0); up('floor9', LX0, LX1, LZ0, LZ1, 0); up('floor9', LX0, DX1, LZ1, DZ1, 0); up('floor9', DA0, DA1, CZ1, LZ0, .001); down('ceil', LX0, LX1, LZ0, LZ1, HH); down('ceil', LX0, DX1, LZ1, DZ1, HH)
    F9 = [WA, (DA0, 0, DA1, DHH), WB]; wallz('wall', LX0, LX1, 0, HH, LZ0, 1, F9); wallx('wall', LZ0, LZ1, 0, HH, LX1, -1); wallz('wall', DX1, LX1, 0, HH, LZ1, -1, [(-6.15, 0, -5.35, 2.1)]); wallx('wall', LZ1, DZ1, 0, HH, DX1, -1, [(.25, 0, 1.05, 2.1)]); wallz('wall', LX0, DX1, 0, HH, DZ1, -1); wallx('wall', LZ0, DZ1, 0, HH, LX0, 1, [(TZ0, 0, TZ1, TH9), (VZ0, VY0, VZ1, VY1)]); S.lm = 1.1
    for h in (WA, WB):      # the front windows from inside, to the glass in the wall's middle; a timber board for a sill
        hole_x(LZ0, 1, h[0], h[2], h[1], h[3], d=.20, sill=False, m='wall'); box('timber', h[0] - .04, h[2] + .04, h[1] - .022, h[1] + .002, LZ0 - .20, LZ0 + .035, 'udflr', b=.004)
    wx('wall', CZ1, LZ0, 0, DHH, DA0, 1); wx('wall', CZ1, LZ0, 0, DHH, DA1, -1); down('wall', DA0, DA1, CZ1, LZ0, DHH); arch(DA0, DA1, LZ0, 1, DHH); arch(-6.15, -5.35, LZ1, -1); wx('wall', LZ1, LZ1 + .06, 0, 2.1, -6.15, 1); wx('wall', LZ1, LZ1 + .06, 0, 2.1, -5.35, -1); down('wall', -6.15, -5.35, LZ1, LZ1 + .06, 2.1)
    n0 = len(S.C); arch(-.40, .40, 0, 1); S.moved(n0, turn=(0, -90, 0), at=(DX1, 0, .65)); wz('wall', DX1, DX1 + .06, 0, 2.1, .25, 1); wz('wall', DX1, DX1 + .06, 0, 2.1, 1.05, -1); down('wall', DX1, DX1 + .06, .25, 1.05, 2.1)
    for z0, z1, y0, y1 in ((TZ0, TZ1, 0, TH9), (VZ0, VZ1, VY0, VY1)): a, b = LX0 - .06, LX0; wz('wall', a, b, y0, y1, z0, 1); wz('wall', a, b, y0, y1, z1, -1); down('wall', a, b, z0, z1, y1)
    box('timber', LX0 - .06, LX0 + .035, VY0 - .022, VY0 + .002, VZ0 - .04, VZ1 + .04, 'udrfb', b=.004); S.lm = .9
    # the cornice, run round the two rooms as one; the timber at the floor's edge
    prof = [(0, -.085), (.010, -.085), (.010, -.070), (.022, -.052), (.046, -.030), (.066, -.018), (.066, 0)]
    def run(ax, c, f, a, b, m=0):      # a moulding along one wall: its profile (out from the wall, down from the ceiling)
        for (u0, v0), (u1, v1) in zip(prof, prof[1:]):
            a0, a1 = a - m * u0, a - m * u1      # (m 1: mitred round an outer corner at its first end)
            if ax == 'z': p = [(a0, HH + v0, c + f * u0), (b, HH + v0, c + f * u0), (b, HH + v1, c + f * u1), (a1, HH + v1, c + f * u1)]
            else: p = [(c + f * u0, HH + v0, b), (c + f * u0, HH + v0, a0), (c + f * u1, HH + v1, a1), (c + f * u1, HH + v1, b)]
            q('cove', *(p if f > 0 else p[::-1]))
    run('z', LZ1, -1, DX1, LX1, 1); run('x', DX1, -1, LZ1, DZ1, 1); run('z', DZ1, -1, LX0, DX1); run('x', LX0, 1, LZ0, DZ1); run('z', LZ0, 1, LX0, LX1); run('x', LX1, -1, LZ0, LZ1)
    skirts('skirt9', [('z+', LX0, WA[0] - .0, LZ0), ('z+', WA[0], DA0 - .07, LZ0), ('z+', DA1 + .07, LX1, LZ0), ('x-', LZ0, LZ1, LX1), ('z-', -5.28, LX1, LZ1), ('z-', DX1, -6.22, LZ1), ('x-', LZ1, .18, DX1), ('x-', 1.12, DZ1, DX1), ('z-', LX0, DX1, DZ1), ('x+', LZ0, TZ0, LX0), ('x+', TZ1, DZ1, LX0)], h=.10, t=.014)
    S.lm = 1.6; plate(DA1 + .28, 1.25, LZ0 + .0005, 'z+', 3, .146); plate(DX1 - .0005, 1.25, .05, 'x-', 2); plate(LX1 - .0005, .32, -2.2, 'x-', kind='socket'); plate(-11.9, .32, DZ1 - .0005, 'z-', kind='socket'); plate(-8.9, .32, DZ1 - .0005, 'z-', kind='socket'); plate(-5.28 + .28, 1.25, LZ1 - .0005, 'z-', 1)
    bx, by = DX1, 1.86; box('white', bx - .075, bx, by, by + .24, -1.35, -.97, 'udlfb', b=.008); box('whitem', bx - .079, bx - .074, by + .05, by + .19, -1.31, -1.01, 'udlfb', b=.003); box('black', bx - .081, bx - .078, by + .10, by + .14, -1.27, -1.05, 'l')
    S.lathe('brass', (-8.9, HH, -3.55), 'y', [(0, -.020), (.150, -.020), (.205, -.014), (.212, 0)], 32); S.lathe('opal', (-8.9, HH - .018, -3.55), 'y', [(0, -.105), (.060, -.101), (.115, -.086), (.158, -.060), (.182, -.026), (.186, 0)], 32)
    S.lm = o
def light():
    """what gives light and is not drawn: the sky over the court, beyond the gate's low wall and past the glass; the two wall lamps; the pendant; the table lamp; the opal bowl"""
    S.page = 9; o = lm(.05); down('skyl', CX0 - .4, CX1 + .4, -19.0, CZ1, 10.6); wz('skyl', CX0 - .6, CX1 + .6, 1.3, 10.0, -19.6, 1); wx('skyl', -7.2, 2.4, -.5, 4.2, -15.2, 1)
    box('face9', CX0, CX1, 2.75, 2.95, -18.5, CZ0 - .02, 'udfb'); box('face9', CX0, CX1, 5.7, 5.9, -18.5, CZ0 - .02, 'udfb'); box('face9', -13.95, -13.80, 0, 1.0, TZ0 - .6, TZ1 + .6, 'urlfb'); box('face9', -13.9, LX0 - .12, 2.75, 3.0, TZ0 - .6, TZ1 + .6, 'udlfb'); up('pave', -13.8, LX0 - .12, TZ0 - .6, TZ1 + .6, -.02)
    for s in (-1, 1): S.lathe('courtl', (GX + s * .78, 1.86, CZ1 - .13), 'y', [(0, -.055), (.032, -.030), (.040, .005), (.030, .040), (0, .055)], 12)
    S.lathe('pendl', (-10.4, 1.985, -.15), 'y', [(0, 0), (.165, 0), (.165, .004), (0, .004)], 24); S.lathe('pendb', (-10.4, 2.10, -.15), 'y', [(0, -.050), (.036, -.030), (.046, 0), (.036, .030), (0, .050)], 14); S.lathe('sidel', (-9.78, 1.17, 1.277), 'y', [(0, -.075), (.060, -.070), (.066, 0), (.050, .070), (0, .075)], 14); S.lathe('opall', (-8.9, HH - .050, -3.55), 'y', [(0, -.090), (.120, -.070), (.196, -.020), (.198, .020)], 24)
    box('dark', CX0 - .6, CX0 - .25, 0, TOPW, CZ0, CZ1, 'l'); S.lm = o
def furniture():
    if os.path.exists(DK + '/occ-koh.npz'): stand_occ(DK + '/occ-koh.npz')
def build(): S.page = 0; court(); S.page = 1; rooms(); S.page = 0
def outside(): furniture(); light(); S.page = 0
SUN = (0, 1, 0); COL = (1, 1, 1); POW = 1e-6; SKYK = 0.0; PAGES = 2; TOP = 2.2; FILL = ((.030, .032, .040), 2.0); FILLTO = 'sky'; OUT, KEY = 'koh', 'ph_koh'; ENV = [(-8.5, 1.6, -11.0), (-9.4, 1.4, -2.6)]; ENVX = .2; SHAPE = {'court': (.10, .5)}; LG = ['sky', 'court', 'pend', 'side']; SHARE = dict(a=(('sky',), ('court',), ('pend', 'side')), b=(('sky',), ('pend',), ('side', 'court')))
LEAN = dict(a=2048, b=2048, am=1024, bm=1024); SIZES = {k: (1024, 1024) for k in ('kohpave40.png', 'kohpath30.png', 'kohin60.png')}; SIZES['kohdado15.png'] = (512, 512)
at = lambda x, y, z, dx, dy, dz: ((x, y, z), (x + dx, y + dy, z + dz)); C = dict(gate=at(-8.4, 1.62, -16.0, 0, .02, 1), back=at(-8.5, 1.62, -6.6, .1, .05, -1), up=at(-8.0, 1.5, -13.0, -.45, .75, .6), west=at(-5.6, 1.6, -12.0, -1, .03, .35), sit=at(-5.9, 1.5, -2.3, -1, -.06, -.45), dine=at(-7.4, 1.5, -3.4, -.8, -.08, 1), door=at(-9.6, 1.5, -2.0, .35, -.03, -1), table=at(-11.7, 1.45, -2.4, .5, -.14, 1))
C = {**C, **{k + 'W': v for k, v in C.items()}}
if __name__ == '__main__':
    import importlib.util; sp = importlib.util.spec_from_file_location('stage_set', '/home/user/Encounters/masters/up/e2c1/tekong/set.py'); m_ = importlib.util.module_from_spec(sp); sp.loader.exec_module(m_); m_.run(globals())
