"""v30.0 (E5C2 THINGS) · w52sign: the door's hanging sign, made in code (plan §5, beat 1: Darren flips it to CLOSED; the
sign drawn into the world is art, v14.5): a black acrylic board 0.26 x 0.095, 5 mm thick, its edges eased, CLOSED in white
on its front (-Y in Blender, glTF +z) and OPEN on its back, hung by a thin cord from both top corners to a clear suction
hook above. Generic, no brand.   $BPY sign.py <out.glb> [px]"""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib2 import *
OUT, PX = args(1024)
reset(5210)
board = paint('board', '#121212', '#1e1e1e', rough=0.28, grime=0.18)
white = paint('letters', '#f2f1ec', '#dedcd4', rough=0.5, grime=0.1)
cord = paint('cord', '#c9c4b8', '#a9a395', rough=0.9, grime=0.3, scale=40)
hookm = plastic('hook', '#dfe3e3', '#c9cecf', rough=0.25)
W, Hb, T = 0.26, 0.095, 0.005
parts = [box('board', W, T, Hb, at=(0, 0, Hb / 2), bev=0.0018, segs=2, mat=board)]
parts.append(text_obj('closed', 'CLOSED', 0.052, at=(0, -T / 2 - 0.0002, Hb / 2), depth=0.00025, mat=white))
parts.append(text_obj('open', 'OPEN', 0.056, at=(0, T / 2 + 0.0002, Hb / 2), depth=0.00025, mat=white, rot=(math.radians(90), 0, math.radians(180))))
for sx in (-1, 1):
    parts.append(cyl('eyelet', 0.004, T + 0.001, at=(0, 0, 0), n=16, mat=white))
    parts[-1].rotation_euler = (math.radians(90), 0, 0); parts[-1].location = (sx * (W / 2 - 0.012), (T + 0.001) / 2, Hb - 0.010)
HY = Hb + 0.085
pts = [(-(W / 2 - 0.012), 0, Hb - 0.010), (-0.004, 0, HY - 0.006), (0.004, 0, HY - 0.006), ((W / 2 - 0.012), 0, Hb - 0.010)]
parts.append(tube_path('cord', pts, 0.0011, n=8, mat=cord))
parts.append(cyl('cup', 0.016, 0.004, at=(0, 0, 0), n=32, mat=hookm, r2=0.012))
parts[-1].rotation_euler = (math.radians(-90), 0, 0); parts[-1].location = (0, 0.012, HY + 0.004)
parts.append(tube_path('hookarm', [(0, 0.010, HY + 0.004), (0, -0.002, HY + 0.002), (0, -0.004, HY - 0.006), (0, 0.001, HY - 0.009)], 0.0016, n=8, mat=hookm))
ob = finish(parts, 'sign', OUT, PX)
export([ob], OUT)
