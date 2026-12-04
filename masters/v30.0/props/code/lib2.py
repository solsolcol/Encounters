"""v30.0 (E5C2 THINGS) · more common surfaces for the café's things made IN CODE, beside lib.py (copied word for word from
masters/v29.0/props/code/lib.py, the kit of e5c1's things). Every one is procedural and baked by lib.bake into one sheet
set: never a flat block of colour (Chad's v25.2 and his R13 of e5c1)."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib import *

def args(default_px=1024):
    out = sys.argv[-2] if sys.argv[-1].isdigit() else sys.argv[-1]
    px = int(sys.argv[-1]) if sys.argv[-1].isdigit() else default_px
    return out, px

def ceramic(name, base='#f3f1ea', shade='#e2ded2', gloss=0.12, speck=0.0, craze=0.0):
    """glazed ceramic: a smooth glaze a little uneven in tone, a faint orange peel in the bump, optional specks"""
    m = M(name); co = m.coord('Object')
    pool = m.noise(co, 9, detail=3); peel = m.noise(co, 420, detail=2)
    c = m.mix(m.math('MULTIPLY', pool, 0.5), base, shade)
    if speck:
        sp = m.math('GREATER_THAN', m.noise(co, 300, detail=2), 1.0 - speck)
        c = m.mix(m.math('MULTIPLY', sp, 0.6), c, '#6b6358')
    m.col = c
    m.rough = m.math('ADD', gloss, m.math('MULTIPLY', pool, 0.06))
    m.height = peel; m.bump_strength = 0.015; m.bump_dist = 0.0002
    return proc(m)

def steel(name, tone='#b9bcbf', dark='#8d9093', rough=0.32, metal=0.78, brush_axis='Z', grime=0.15):
    """brushed stainless steel (metal under 1: a full metal draws near black where the scene has no environment, v29.0)"""
    m = M(name); co = m.coord('Object')
    sc = {'X': (0.05, 1, 1), 'Y': (1, 0.05, 1), 'Z': (1, 1, 0.05)}[brush_axis]
    br = m.noise(m.mapping(co, scale=sc), 260, detail=4, rough=0.7)
    gr = m.noise(co, 7, detail=3)
    m.col = m.mix(m.math('ADD', m.math('MULTIPLY', br, 0.35), m.math('MULTIPLY', gr, grime)), tone, dark)
    m.rough = m.math('ADD', rough, m.math('MULTIPLY', br, 0.12))
    m.metal = m.val(metal)
    m.height = br; m.bump_strength = 0.02; m.bump_dist = 0.0002
    return proc(m)

def paint(name, base, shade=None, rough=0.55, chips=0.0, chipcol='#3a3a38', grime=0.25, scale=4.0):
    """painted metal or board: a little uneven, dusty in its low tones, chipped where `chips` > 0"""
    shade = shade or base
    m = M(name); co = m.coord('Object')
    n = m.noise(co, scale, detail=4); fine = m.noise(co, 380, detail=2)
    c = m.mix(m.math('MULTIPLY', n, grime), base, shade)
    if chips:
        ch = m.math('GREATER_THAN', m.noise(co, 55, detail=6, rough=0.7), 1.0 - chips)
        c = m.mix(ch, c, chipcol)
    m.col = c
    m.rough = m.math('ADD', rough, m.math('MULTIPLY', n, 0.12))
    m.height = fine; m.bump_strength = 0.03; m.bump_dist = 0.0003
    return proc(m)

def plastic(name, base, shade, rough=0.45, texture=150, ribs=None):
    """moulded plastic (a bin, a till): a fine matte grain, a darker scuffed tone"""
    m = M(name); co = m.coord('Object')
    g = m.noise(co, texture, detail=3); sc = m.noise(co, 5, detail=4)
    scuff = m.math('MULTIPLY', m.noise(m.mapping(co, scale=(1, 1, 6)), 40, detail=5), m.noise(co, 3, detail=2))
    c = m.mix(m.math('MULTIPLY', sc, 0.4), base, shade)
    m.col = m.mix(m.math('MULTIPLY', scuff, 0.10), c, '#9a9a94')       # a faint scuffed sheen, never spots
    m.rough = m.math('ADD', rough, m.math('MULTIPLY', g, 0.1))
    m.height = g; m.bump_strength = 0.04; m.bump_dist = 0.0003
    return proc(m)

def paper(name, base='#f7f5ef', shade='#e6e2d6', emboss=None):
    m = M(name); co = m.coord('Object')
    fib = m.noise(co, 520, detail=6, rough=0.7); bl = m.noise(co, 12, detail=3)
    m.col = m.mix(m.math('ADD', m.math('MULTIPLY', bl, 0.5), m.math('MULTIPLY', fib, 0.2)), base, shade)
    m.rough = m.val(0.88)
    h = fib if emboss is None else m.math('ADD', m.math('MULTIPLY', fib, 0.3), emboss)
    m.height = h; m.bump_strength = 0.08; m.bump_dist = 0.0004
    return proc(m)

def marble(name, base='#ecebe6', vein='#9a9a96', gloss=0.18):
    """a honed white marble top: a few soft grey veins (the thin level lines of a distorted noise), a faint cloud under"""
    m = M(name); co = m.coord('Object')
    n = m.noise(m.mapping(co, scale=(1.0, 2.2, 1.0), rot=(0.2, 0.4, 0.7)), 2.2, detail=9, rough=0.62, dist=1.4)
    v = m.math('ABSOLUTE', m.math('SUBTRACT', n, 0.5))
    line = m.math('MULTIPLY', m.math('SUBTRACT', 1.0, m.math('MINIMUM', m.math('DIVIDE', v, 0.018), 1.0)), 0.55)
    haze = m.math('MULTIPLY', m.math('SUBTRACT', 1.0, m.math('MINIMUM', m.math('DIVIDE', v, 0.08), 1.0)), 0.18)
    cloud = m.noise(co, 4, detail=5)
    c = m.mix(m.math('ADD', line, haze), base, vein)
    m.col = m.mix(m.math('MULTIPLY', cloud, 0.18), c, '#dcd9d0')
    m.rough = m.math('ADD', gloss, m.math('MULTIPLY', cloud, 0.08))
    m.height = m.noise(co, 300, detail=2); m.bump_strength = 0.01; m.bump_dist = 0.0002
    return proc(m)

def quartz(name, base='#e9e6df', speck='#8f8a80', gloss=0.2):
    """engineered stone: fine grey and white specks in a pale ground"""
    m = M(name); co = m.coord('Object')
    s1 = m.math('GREATER_THAN', m.noise(co, 180, detail=2), 0.66)
    s2 = m.math('GREATER_THAN', m.noise(co, 90, detail=2, dist=0.4), 0.70)
    c = m.mix(m.math('MULTIPLY', s1, 0.55), base, speck)
    m.col = m.mix(m.math('MULTIPLY', s2, 0.5), c, '#ffffff')
    m.rough = m.math('ADD', gloss, m.math('MULTIPLY', s1, 0.05))
    m.height = s1; m.bump_strength = 0.005
    return proc(m)

def vinyl(name, base, shade, rough=0.42):
    """upholstery vinyl: a pebbled leather grain, worn paler on the high points"""
    m = M(name); co = m.coord('Object')
    peb = m.voronoi(co, 700, out='Distance'); wear = m.noise(co, 3, detail=4)
    m.col = m.mix(m.math('MULTIPLY', wear, 0.45), base, shade)
    m.rough = m.math('ADD', rough, m.math('MULTIPLY', peb, 0.25))
    m.height = peb; m.bump_strength = 0.12; m.bump_dist = 0.0003
    return proc(m)

def felt(name, base='#1d1d1f', shade='#2c2c2e'):
    m = M(name); co = m.coord('Object')
    f = m.noise(co, 900, detail=8, rough=0.8); n = m.noise(co, 6, detail=3)
    m.col = m.mix(m.math('ADD', m.math('MULTIPLY', f, 0.4), m.math('MULTIPLY', n, 0.3)), base, shade)
    m.rough = m.val(0.95); m.height = f; m.bump_strength = 0.15; m.bump_dist = 0.0004
    return proc(m)

def rubber(name, base='#1c1c1c'):
    m = M(name); co = m.coord('Object'); n = m.noise(co, 200, detail=3)
    m.col = m.mix(m.math('MULTIPLY', n, 0.3), base, '#2e2e2c'); m.rough = m.val(0.8); m.height = n; m.bump_strength = 0.05
    return proc(m)

def text_obj(name, s, size, at=(0, 0, 0), depth=0.0006, align='CENTER', rot=(math.radians(90), 0, 0), mat=None, bev=0.0):
    """a word as real geometry (letters cut and set proud), Blender's own font; rot (90, 0, 0) stands it facing -Y"""
    cu = bpy.data.curves.new(name, 'FONT'); cu.body = s; cu.size = size; cu.extrude = depth
    cu.align_x = align; cu.align_y = 'CENTER'; cu.bevel_depth = bev; cu.resolution_u = 12
    ob = link(bpy.data.objects.new(name, cu)); ob.rotation_euler = rot; ob.location = at
    bpy.context.view_layer.objects.active = ob
    for o in bpy.context.selected_objects: o.select_set(False)
    ob.select_set(True); bpy.ops.object.convert(target='MESH')
    ob = bpy.context.view_layer.objects.active
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    if mat: ob.data.materials.append(mat)
    return ob

def finish(parts, tag, out, px, margin=0.003, angle=66):
    ob = join(parts, tag)
    stats(ob)
    uv_all(ob, margin=margin, angle=angle)
    bake(ob, px=px, out_dir=os.path.join(os.path.dirname(out), 'sheets'), tag=tag)
    return ob
