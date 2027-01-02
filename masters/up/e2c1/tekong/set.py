"""set.py: what the three sets share: look through his lens, work the light out, write for the game"""
import sys, os; sys.path.insert(0, '/home/user/Encounters/tools/stage'); from kit import *; from PIL import Image; G = '/home/user/gm/'; AS = '/home/user/Encounters/assets/'
def planned(S, f, save):
    """WHERE EACH PIECE LIES IN THE SHEET GOES WITH THE LIGHT (1 Jan 2027: worked out on the card and laid down here, two machines packed thousands of tiny pieces in a slightly different order, and a row of shophouses wore its mouldings black, white and yellow at random: each piece read another's light). The machine that bakes writes its plan; whoever lays the light down uses that one, and stops if the pieces are not the same"""
    n = [0 if u is None else len(u) for u in S.uv1]
    if save: np.savez(f, n=np.array(n), u=np.concatenate([u for u in S.uv1 if u is not None]).astype(np.float64)); return
    if not os.path.exists(f): print('NO PLAN beside this light: the order of this machine is taken'); return
    Z = np.load(f); assert list(Z['n']) == n, 'THE LIGHT WAS WORKED OUT FOR OTHER PIECES: bake again (%d pieces there, %d here)' % (len(Z['n']), len(n)); U = Z['u']; i = d = 0
    for k, m in enumerate(n):
        if m: v = U[i:i + m]; d += bool(np.abs(v - S.uv1[k]).max() > 1e-6); S.uv1[k] = v; i += m
    print('the plan that came with the light:', d, 'pieces lay elsewhere by this machine\'s own order')
def run(g):
    NI = bool(os.environ.get('NIGHT')); what = sys.argv[1]; S, M, OUT, KEY, SUN, POW, COL = (g[k] for k in ('S', 'M', 'OUT', 'KEY', 'SUN', 'POW', 'COL')); [v.setdefault('dirt', 0 if v.get('unlit') or v.get('kind') in ('glass', 'pane') else .7 if k in ('asphalt', 'pave', 'tile', 'floor') else .30) for k, v in M.items()]      # (a camp is painted every year: Chad's R320, "i think you made the bmtc building look too old")
    if g.get('FILL'): S.evenly = g['FILL']      # ((red, green, blue), metres): the even light of a place in the dark, soft in its corners
    import re; KW = set(re.findall(r"'(\w+)'", open('/home/user/Encounters/tools/stage/kit.py', encoding='utf-8').read() + open('/home/user/Encounters/masters/up/e2c1/tekong/set.py', encoding='utf-8').read())); odd = ['%s: %s' % (k, w) for k, v in M.items() for w in v if w not in KW]
    if odd: raise SystemExit('A PAINT CARRIES A WORD NOBODY READS: ' + ', '.join(odd[:8]))      # (2 Jan 2027, Chad's R397, R410: `lampn` for `nlamp`: the lamps of a whole street never burnt in its night, and no check said so)
    if NI and not g.get('MOON') and not any(v.get('nlamp') for v in M.values()): raise SystemExit('A NIGHT WITH NO LAMP: no paint of this place has `nlamp`')
    for t_ in (g['TOP'].values() if isinstance(g.get('TOP'), dict) else [g.get('TOP', 1.7)]):
      if not (.005 if g.get('DIM') else .5) <= t_ <= (.5 if g.get('DIM') else 8): raise SystemExit('TOP is the brightest the even light may be (1 to 5), and this place says %s: a name of its own (a roof?) stands in its place' % g['TOP'])      # (1 Jan 2027: the company block's TOP was its roof, 15.6 m, and its shade was drawn at a seventh of its light for two days)
    fresh(); g['build'](); PG = [chr(97 + i) for i in range(g.get('PAGES', 1))]; SKY = g.get('SKYK', .8); print(len(S.C), 'charts'); n0 = len(S.C)
    if what in ('bake', 'out'): S.pack(int(os.environ.get('SIZE', 2048)), len(PG)); planned(S, G + 'bake/' + OUT + '-plan.npz', what == 'bake'); O = {k: S.mesh('st_' + k, lambda c, i=i: c[6] == i) for i, k in enumerate(PG)}; print('triangles', S.tris)
    if what != 'out':
        g['outside'](); S.uv1 = (S.uv1 if what == 'bake' else [None] * n0) + [None] * (len(S.C) - n0); (S.mesh('all', (lambda c: c[6] == 9) if what == 'bake' else (lambda c: chr(97 + c[6]) not in g.get('ONLYIN', {}))) if what != 'bake' or any(c[6] == 9 for c in S.C) else None); stand(S, what == 'bake'); MN = g.get('MOON') if NI else None; day(MN['at'] if MN else SUN, MN['pow'] if MN else 0 if NI else POW, sky=g.get('SKYF', G + 'sky2.hdr'), k=MN['sky'] if MN else 0 if NI else SKY, col=MN['col'] if MN else COL, soft=MN.get('soft', 2.0) if MN else float(os.environ.get('SOFT') or g.get('SOFT', 2.6)))      # (MOON = {at, pow, col, sky}: a night by moonlight, 2 Jan 2027, his flat: all of it in the night's own sheets)
             # (1 Jan 2027, Chad's R395, "very dark and hard edge black shadows": the sun through Singapore's haze is a wide one: a shade's edge widens with how far off what throws it stands)
        for m in list(bpy.data.materials):                                                        # glass lets the light through
            if m.name.startswith('mat:') and M.get(m.name[4:], {}).get('kind') == 'pane': T = m.node_tree; t = T.nodes.new('ShaderNodeBsdfTransparent'); t.inputs[0].default_value = (.93, .96, .96, 1); gl = T.nodes.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = .02; mx = T.nodes.new('ShaderNodeMixShader'); mx.inputs[0].default_value = .05; T.links.new(t.outputs[0], mx.inputs[1]); T.links.new(gl.outputs[0], mx.inputs[2]); T.links.new(mx.outputs[0], T.nodes['Material Output'].inputs[0])
    if what == 'behind': behind(S, {a: g['C'][a] for a in sys.argv[2:] or g['C']})      # (TRACE=1 ... behind [shots]: which pieces turn their back to his shots, by the lines that made them)
    if what == 'look':
        if os.environ.get('BACK'): wrong_way()
        for a in sys.argv[2:] or g['C']: W = a.endswith('W'); look(G + 'look/' + a + '.jpg', *g['C'][a], *((960, 540) if W else (420, 909)), n=int(os.environ.get('N', 24)), exposure=float(os.environ.get('EXP', g.get('EXP', 0))))
    if what == 'twin': [twin(a, int(os.environ.get('N', 24)), float(os.environ.get('EXP', 0))) for a in sys.argv[2:]]
    if what == 'surf':      # (2 Jan 2027, Chad's R454: the place built as it stands, nothing baked again: its paints' physical notes and its surroundings with their lamps' own strength; tools/stage/pbr.py lays them into the game's file)
        E = g['ENV'] if isinstance(g['ENV'], list) else [g['ENV']]; os.makedirs(G + 'out', exist_ok=True); used = {c[0] for c in S.C}; notes({k: v for k, v in M.items() if k in used}, (os.environ['SURFOUT'] + '/' if os.environ.get('SURFOUT') else G + 'out/') + OUT + '.json', g.get('SIZES', {'tksigns.png': (1024, 1024)})); surround((os.environ['SURFOUT'] + '/' if os.environ.get('SURFOUT') else AS) + KEY + 'envx' + ('n' if NI else '') + '.webp', E, n=int(os.environ.get('N', 96)))
    if what == 'env':
        E = g['ENV'] if isinstance(g['ENV'], list) else [g['ENV']]; [round_look(G + 'out/' + OUT + '-env%d.png' % i, e, w=1024 if len(E) > 1 else 512, exposure=g.get('ENVX', -.7)) for i, e in enumerate(E)]; I = [Image.open(G + 'out/' + OUT + '-env%d.png' % i).convert('RGB') for i in range(len(E))]; im = Image.new('RGB', (I[0].width, I[0].height * len(I))); [im.paste(p, (0, i * p.height)) for i, p in enumerate(I)]; im.save(AS + KEY + 'env.webp', quality=84)      # (two rooms: one over the other)
    if what == 'bake' and g.get('LG'):      # (1 Jan 2027, his own shop: A PLACE OF SEVERAL LAMPS, LG = their names; a paint's `lg` says whose it is ('both': the corridor's, day and night): each followed by itself, so that the chapter turns each up and down; a page that stands only in one of them (`ONLYIN` = {'c': 'nite'}: shutters let down) is out of sight of the others
        on = lambda d, l: d.get('lg') == l or d.get('lg') == 'both' and l in ('mall', 'nite') or d.get('lg') == 'sign' and l == 'mall'
        for l in g['LG']:
            for m in bpy.data.materials:
                d = M.get(m.name[4:], {}) if m.name.startswith('mat:') else {}
                if d.get('lg'): [setattr(n.inputs[1], 'default_value', d.get('lamp', d.get('glow', 1)) if on(d, l) else 0) for n in m.node_tree.nodes if n.type == 'EMISSION']
            only = g.get('ONLYIN', {}); [setattr(o, 'hide_render', only.get(k, l) != l) for k, o in O.items()]; print('LAMP', l, flush=True)
            bake(S, G + 'bake/' + OUT + '-', {k + '.' + l: o for k, o in O.items() if only.get(k, l) == l}, spp=int(os.environ.get('N', 48)), sun_spp=1, sun=SUN, power=POW, size=S.size)
            import numpy as np9; best9 = max(float(np9.percentile(np9.load(G + 'bake/' + OUT + '-' + k + '.' + l + '.npz')['all'].max(2).astype(float), 99.9)) for k in O if only.get(k, l) == l)      # (2 Jan 2027: A LAMP THAT LIGHTS NOTHING STOPS THE RUN. The army washroom's tube had been shut inside a copy of his own batten; each page had its other lamps, so nothing was wholly black, and the room stood dark in the game)
            if best9 < 2e-3 and not os.environ.get('BLACKOK'): raise SystemExit('LAMP ' + l + ' LIGHTS NOTHING (%.5f at its brightest): is it shut in something that stands for its own fitting?' % best9)
    elif what == 'bake': bake(S, G + 'bake/' + OUT + '-', {(k + 'n' if NI else k): v for k, v in O.items()}, spp=int(os.environ.get('N', 48)), sun_spp=0 if NI and g.get('MOON') else int(os.environ.get('NS', 32)), sun=SUN, power=POW, size=S.size)
    if what == 'out':
        VS = []; lean = lambda im, k: im.resize((g['LEAN'][k],) * 2, Image.BOX) if k in g.get('LEAN', {}) else im      # (LEAN: {'an': 1024}: a page of soft light needs no 2048 points a side, and a phone holds each at twenty megabytes)
        for i, k in enumerate(PG if g.get('LG') else []):      # (all the lamps together as the page's light, and beside it each one's part of it, its square root, three colours: which lamps share a page's three is `SHARE` = {'a': (('led',), ('ceil',), ('mall',)), ..})
            T3 = []
            for L3 in g['SHARE'][k]:
                t = 0
                for l in L3:
                    S.evenly = g.get('FILL') if l == g.get('FILLTO', g['LG'][0]) else None      # (2 Jan 2027: A PLACE'S OWN EVEN LIGHT IS LAID ONCE, with the lamp that is always on (FILLTO). It was laid with every lamp of a place of several, four times over, and went up and down with each: a boy's bedroom stood blue and its altar lit nothing)
                    if os.path.exists(G + 'bake/' + OUT + '-' + k + '.' + l + '.npz'): t = t + sheet(S, G + 'bake/' + OUT + '-', k + '.' + l, (i,), SUN, POW, COL, top=g.get('TOP', 1.7))[0] * g.get('WEIGH', {}).get(l, 1.0)
                    if l in g.get('SHAPE', {}):      # (2 Jan 2027: HOW FAR A LAMP REACHES IS HIS. SHAPE = {lamp: (the level that stays as it is, the power)}: under one, what is near it burns less and what is far off is lit more (his wall lanterns lit a whole court evenly); over one, the far walls give its colour up sooner (an altar's red stays by the altar). Held to a fifth and five times)
                        p9, w9 = g['SHAPE'][l]; y9 = np.maximum(t9 := np.asarray(t, np.float32), 0).max(-1, keepdims=True) if len(L3) == 1 else None
                        if y9 is not None: t = t9 * np.clip((np.maximum(y9, 1e-7) / p9) ** (w9 - 1), .2, 5)
                T3.append(t if not np.isscalar(t) else np.zeros((S.size, S.size, 3), np.float32))
            A_ = sum(T3); Y = [t @ A([.2126, .7152, .0722], np.float32) for t in T3]; sm = np.maximum(sum(Y), 1e-6); v = np.clip(A_ / (g['TOP'][k] if isinstance(g['TOP'], dict) else g['TOP']), 0, 1); print('PAGE', k, 'over its top: %.2f of 100' % (100 * float((v.max(-1) >= .999).sum()) / max(1, float((A_.sum(-1) > 0).sum()))), 'parts', [round(float((y[sm > 1e-5] / sm[sm > 1e-5]).mean()), 3) for y in Y]); v = np.where(v <= .0031308, v * 12.92, 1.055 * v ** (1 / 2.4) - .055)
            sh = np.sqrt(np.clip(np.stack([y / sm for y in Y], -1), 0, 1)); pic_ = lambda a: Image.fromarray((np.clip(a[::-1], 0, 1) * 255 + .5).astype(np.uint8), 'RGB'); lean(pic_(v), k).save(AS + KEY + k + '.webp', quality=int(os.environ.get('Q', 90)), method=4); lean(pic_(sh), k + 'm').save(AS + KEY + k + 'm.webp', quality=92, method=4); VS.append(A_[..., 0] * 0); S.lit = {**getattr(S, 'lit', {}), k: (A_, A_[..., 0] * 0)}
        for i, k in enumerate(PG if g.get('LG') and g.get('NLG') else []):      # (2 Jan 2027, the boy's flat: ONE LAMP MORE than a page's three colours can tell apart, `NLG` = its name: kept as the place's night, in a picture of its own; the chapter turns it with U.hour({ night }))
            if os.path.exists(G + 'bake/' + OUT + '-' + k + '.' + g['NLG'] + '.npz'): sheet(S, G + 'bake/' + OUT + '-', k + '.' + g['NLG'], (i,), SUN, POW, COL, top=(lambda t: t[i] if isinstance(t, (list, tuple)) else t)(g.get('NTOP', 1.0))); lean(Image.open(G + 'bake/' + OUT + '-' + k + '.' + g['NLG'] + '.png'), k + 'n').save(AS + KEY + k + 'n.webp', quality=88, method=4)
        for i, k in enumerate(PG if not g.get('LG') else []):
            RGB, V = sheet(S, G + 'bake/' + OUT + '-', k, (i,), SUN, POW, COL, top=g.get('TOP', 1.7)); lean(Image.open(G + 'bake/' + OUT + '-' + k + '.png'), k).save(AS + KEY + k + '.webp', quality=int(os.environ.get('Q', 88)), method=4); VS.append(V); S.lit = {**getattr(S, 'lit', {}), k: (RGB, V)}      # (kept: a borrowed thing is lit by its own spot)
            NF = G + 'bake/' + OUT + '-' + k + 'n.npz'
            if os.path.exists(NF): sheet(S, G + 'bake/' + OUT + '-', k + 'n', (i,), SUN, POW, COL, top=(lambda t: t[i] if isinstance(t, (list, tuple)) else t)(g.get('NTOP', 1.0))); lean(Image.open(G + 'bake/' + OUT + '-' + k + 'n.png'), k + 'n').save(AS + KEY + k + 'n.webp', quality=88, method=4)
        sun_out(AS + KEY + 's.webp', VS) if POW > .001 else Image.new('RGB', (8, 8)).save(AS + KEY + 's.webp', lossless=True)      # (a room no sun comes into: nothing to keep of it, and a phone holds a 2048 sheet for nothing)
        os.makedirs(G + 'out', exist_ok=True); write(G + 'out/' + OUT + '.glb', list(O.values())); used = {c[0] for c in S.C}; notes({k: v for k, v in M.items() if k in used}, G + 'out/' + OUT + '.json', g.get('SIZES', {'tksigns.png': (1024, 1024)}))
        dark = [k for k in PG if k not in g.get('ONLYIN', {}) and np.percentile(np.asarray(Image.open(AS + KEY + k + '.webp').convert('L')), 99) < (24 if POW < .01 else 90)]
        if dark: raise SystemExit('THE LIGHT CAME BACK TOO DARK on sheet %s: under an open sky its brightest point stands at 120 of 255 or over' % ' '.join(dark))      # (1 Jan 2027: a card that lit nothing; and R395: the square and the camp saved in another form than they are read in, their shade at a tenth of its light for two days)
        print('light', [os.path.getsize(AS + KEY + k + '.webp') // 1024 for k in PG + ['s']], 'KB')
