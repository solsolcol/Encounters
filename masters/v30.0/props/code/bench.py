"""v30.0 (E5C2 THINGS) · w52bench: the café's bench seat along the wall, made in code: 1.80 long, 0.55 deep; a plinth of
teak-stained timber with a recessed kick, a seat cushion of faded teal vinyl with piped edges whose top is at 0.45 (where
Darren lies on his side, plan §5, beat 2), and a channel-stitched back cushion leaning back from 0.47 to 0.90. Its back
(+Y in Blender, glTF -z) goes against the wall.   $BPY bench.py <out.glb> [px]"""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib2 import *
OUT, PX = args(2048)
reset(5208)
tim = wood('timber', dark='#3a2416', mid='#5e3c24', light='#7c5534', grain=40, axis='X', gloss=0.4)
vin = vinyl('vinyl', '#3f6b6a', '#2c4f4f')
blk = paint('kick', '#141414', '#202020', rough=0.7)
L, D = 1.80, 0.55
parts = []
parts.append(box('plinth', L, D - 0.06, 0.37, at=(0, 0.03, 0.04 + 0.37 / 2), bev=0.004, segs=2, mat=tim))
parts.append(box('kick', L - 0.04, D - 0.14, 0.04, at=(0, 0.06, 0.02), bev=0.0, mat=blk))
# the seat cushion: 70 mm thick, its top at 0.45, the corners soft, a slight sag in the middle where people sit
seat = box('seat', L - 0.01, D - 0.06, 0.07, at=(0, 0.02, 0.38 + 0.035), bev=0.018, segs=5, mat=vin)
sub = seat.modifiers.new('sub', 'SUBSURF'); sub.levels = 1; apply_mods(seat)
for v in seat.data.vertices:
    if v.co.z > 0.44:
        v.co.z -= 0.006 * math.cos(v.co.x / (L / 2) * math.pi / 2) ** 2 * math.cos(v.co.y / 0.25 * math.pi / 2) ** 2
parts.append(smooth(seat, 50))
for sy in (-1,):     # the front piping
    parts.append(tube_path('piping', [(-L / 2 + 0.02, 0.02 + sy * ((D - 0.06) / 2 - 0.004), 0.449), (L / 2 - 0.02, 0.02 + sy * ((D - 0.06) / 2 - 0.004), 0.449)], 0.0035, n=8, mat=vin))
# the back: a panel leaning 12 degrees, eight vertical channels (each a soft roll), its back on the wall line
lean = math.radians(12)
nch = 9; cw = (L - 0.02) / nch
for i in range(nch):
    x = -L / 2 + 0.01 + cw / 2 + i * cw
    ch = box('channel', cw - 0.004, 0.07, 0.43, at=(0, 0, 0), bev=0.028, segs=5, mat=vin)
    ch.rotation_euler = (-lean, 0, 0); ch.location = (x, D / 2 - 0.022 - 0.035 / math.cos(lean) - 0.43 / 2 * math.sin(lean) - 0.003, 0.452 + 0.43 / 2 * math.cos(lean))   # its rounded foot resting on the seat
    parts.append(ch)
parts.append(box('backboard', L - 0.006, 0.02, 0.45, at=(0, D / 2 - 0.012, 0.40 + 0.225), bev=0.003, mat=tim))
ob = finish(parts, 'bench', OUT, PX, margin=0.002)
export([ob], OUT)
