"""set.py: what the three sets share: look through his lens, work the light out, write for the game"""
import sys, os; sys.path.insert(0, '/home/user/Encounters/tools/stage'); from kit import *; from PIL import Image; G = '/home/user/gm/'; AS = '/home/user/Encounters/assets/'
def run(g):
    NI = bool(os.environ.get('NIGHT')); what = sys.argv[1]; S, M, OUT, KEY, SUN, POW, COL = (g[k] for k in ('S', 'M', 'OUT', 'KEY', 'SUN', 'POW', 'COL')); [v.setdefault('dirt', 0 if v.get('unlit') or v.get('kind') in ('glass', 'pane') else .7 if k in ('asphalt', 'pave', 'tile', 'floor') else .30) for k, v in M.items()]      # (a camp is painted every year: Chad's R320, "i think you made the bmtc building look too old")
    fresh(); g['build'](); PG = [chr(97 + i) for i in range(g.get('PAGES', 1))]; SKY = g.get('SKYK', .8); print(len(S.C), 'charts'); n0 = len(S.C)
    if what in ('bake', 'out'): S.pack(int(os.environ.get('SIZE', 2048)), len(PG)); O = {k: S.mesh('st_' + k, lambda c, i=i: c[6] == i) for i, k in enumerate(PG)}; print('triangles', S.tris)
    if what != 'out':
        g['outside'](); S.uv1 = (S.uv1 if what == 'bake' else [None] * n0) + [None] * (len(S.C) - n0); (S.mesh('all', (lambda c: c[6] == 9) if what == 'bake' else (lambda c: True)) if what != 'bake' or any(c[6] == 9 for c in S.C) else None); stand(S, what == 'bake'); day(SUN, 0 if NI else POW, sky=g.get('SKYF', G + 'sky2.hdr'), k=0 if NI else SKY, col=COL)
        for m in list(bpy.data.materials):                                                        # glass lets the light through
            if m.name.startswith('mat:') and M.get(m.name[4:], {}).get('kind') == 'pane': T = m.node_tree; t = T.nodes.new('ShaderNodeBsdfTransparent'); t.inputs[0].default_value = (.93, .96, .96, 1); gl = T.nodes.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = .02; mx = T.nodes.new('ShaderNodeMixShader'); mx.inputs[0].default_value = .05; T.links.new(t.outputs[0], mx.inputs[1]); T.links.new(gl.outputs[0], mx.inputs[2]); T.links.new(mx.outputs[0], T.nodes['Material Output'].inputs[0])
    if what == 'look':
        if os.environ.get('BACK'): wrong_way()
        for a in sys.argv[2:] or g['C']: W = a.endswith('W'); look(G + 'look/' + a + '.jpg', *g['C'][a], *((960, 540) if W else (420, 909)), n=int(os.environ.get('N', 24)), exposure=float(os.environ.get('EXP', g.get('EXP', 0))))
    if what == 'twin': [twin(a, int(os.environ.get('N', 24)), float(os.environ.get('EXP', 0))) for a in sys.argv[2:]]
    if what == 'env':
        E = g['ENV'] if isinstance(g['ENV'], list) else [g['ENV']]; [round_look(G + 'out/' + OUT + '-env%d.png' % i, e, w=1024 if len(E) > 1 else 512, exposure=g.get('ENVX', -.7)) for i, e in enumerate(E)]; I = [Image.open(G + 'out/' + OUT + '-env%d.png' % i).convert('RGB') for i in range(len(E))]; im = Image.new('RGB', (I[0].width, I[0].height * len(I))); [im.paste(p, (0, i * p.height)) for i, p in enumerate(I)]; im.save(AS + KEY + 'env.webp', quality=84)      # (two rooms: one over the other)
    if what == 'bake': bake(S, G + 'bake/' + OUT + '-', {(k + 'n' if NI else k): v for k, v in O.items()}, spp=int(os.environ.get('N', 48)), sun_spp=int(os.environ.get('NS', 32)), sun=SUN, power=POW, size=S.size)
    if what == 'out':
        VS = []; lean = lambda im, k: im.resize((g['LEAN'][k],) * 2, Image.BOX) if k in g.get('LEAN', {}) else im      # (LEAN: {'an': 1024}: a page of soft light needs no 2048 points a side, and a phone holds each at twenty megabytes)
        for i, k in enumerate(PG):
            RGB, V = sheet(S, G + 'bake/' + OUT + '-', k, (i,), SUN, POW, COL, top=g.get('TOP', 1.7)); lean(Image.open(G + 'bake/' + OUT + '-' + k + '.png'), k).save(AS + KEY + k + '.webp', quality=int(os.environ.get('Q', 88)), method=4); VS.append(V); S.lit = {**getattr(S, 'lit', {}), k: (RGB, V)}      # (kept: a borrowed thing is lit by its own spot)
            NF = G + 'bake/' + OUT + '-' + k + 'n.npz'
            if os.path.exists(NF): sheet(S, G + 'bake/' + OUT + '-', k + 'n', (i,), SUN, POW, COL, top=g.get('NTOP', 1.0)); lean(Image.open(G + 'bake/' + OUT + '-' + k + 'n.png'), k + 'n').save(AS + KEY + k + 'n.webp', quality=88, method=4)
        sun_out(AS + KEY + 's.webp', VS) if POW > .001 else Image.new('RGB', (8, 8)).save(AS + KEY + 's.webp', lossless=True)      # (a room no sun comes into: nothing to keep of it, and a phone holds a 2048 sheet for nothing)
        os.makedirs(G + 'out', exist_ok=True); write(G + 'out/' + OUT + '.glb', list(O.values())); used = {c[0] for c in S.C}; notes({k: v for k, v in M.items() if k in used}, G + 'out/' + OUT + '.json', g.get('SIZES', {'tksigns.png': (1024, 1024)}))
        print('light', [os.path.getsize(AS + KEY + k + '.webp') // 1024 for k in PG + ['s']], 'KB')
