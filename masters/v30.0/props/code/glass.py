"""v30.0 (E5C2 THINGS) · w52glass: the glass of water Zavier fetches from the tap (plan §5, beat 6), made in code. A plain
heavy-based tumbler 0.105 tall, 0.074 across the rim and 0.062 at the foot, a 2.5 mm wall and a 9 mm base, water to
0.072. Two materials of its own, never baked: `glass` and `water` (mats.mjs gives them their see-through look; the game
draws them with depthWrite off).   $BPY glass.py <out.glb>"""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib2 import *
OUT, PX = args(1024)
reset(5203)
def plain(name, col, rough):
    mt = bpy.data.materials.new(name); mt.use_nodes = True; b = mt.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*srgb(col), 1); b.inputs['Roughness'].default_value = rough; return mt
gl = plain('glass', '#dbe9ec', 0.05); wa = plain('water', '#cfe4ea', 0.02)
prof = [(0.0, 0.0), (0.0295, 0.0), (0.0310, 0.0012), (0.0312, 0.004), (0.0345, 0.060), (0.0370, 0.1035), (0.0368, 0.1050),
        (0.0352, 0.1050), (0.0345, 0.1030), (0.0322, 0.060), (0.0290, 0.0110), (0.0270, 0.0092), (0.0, 0.0090)]
g = lathe('glass', prof, n=96, mat=gl)
# the water: the inside's shape below its surface at 0.072, its top a flat disc with a slight meniscus at the wall
wr = lambda z: 0.0290 + (0.0322 - 0.0290) * (z - 0.011) / (0.060 - 0.011) if z < 0.060 else 0.0322 + (0.0345 - 0.0322) * (z - 0.060) / 0.043
wp = [(0.0, 0.0094), (0.0268, 0.0096), (wr(0.0115) - 0.0004, 0.0115), (wr(0.040) - 0.0004, 0.040), (wr(0.0715) - 0.0004, 0.0715),
      (wr(0.072) - 0.0012, 0.0722), (0.0, 0.0720)]
w = lathe('water', wp, n=96, mat=wa)
for o in (g, w): stats(o)
export([g, w], OUT)
