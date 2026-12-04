"""v30.0 (E5C2 THINGS) · w52table: a café table, made in code: a 0.70 square honed white marble top 20 mm thick, its edge
eased, on a black cast-iron pedestal (a fluted column, a cross foot 0.56 across with levelling feet); 0.75 high. Half the
tables carry chairs upturned on them after closing (the chairs are their own things).   $BPY table.py <out.glb> [px]"""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib2 import *
OUT, PX = args(1024)
reset(5207)
mar = marble('marble')
iron = paint('iron', '#1b1b1b', '#2b2a28', rough=0.5, chips=0.04, chipcol='#5b5148', grime=0.3, scale=6)
rub = rubber('glides')
H = 0.75; S = 0.70; T = 0.02
parts = [box('top', S, S, T, at=(0, 0, H - T / 2), bev=0.004, segs=3, mat=mar)]
parts.append(box('apron', 0.30, 0.30, 0.012, at=(0, 0, H - T - 0.006), bev=0.002, mat=iron))
parts.append(lathe('column', [(0.0, 0.035), (0.045, 0.035), (0.045, 0.05), (0.030, 0.07), (0.026, 0.12), (0.024, 0.60),
                               (0.028, 0.66), (0.040, 0.69), (0.050, H - T - 0.012), (0.0, H - T - 0.012)], n=40, mat=iron))
for a in (45, 135, 225, 315):
    r = math.radians(a)
    leg = beam('foot', (0.03 * math.cos(r), 0.03 * math.sin(r), 0.045), (0.27 * math.cos(r), 0.27 * math.sin(r), 0.026), 0.045, 0.03, bev=0.006, mat=iron)
    parts.append(leg)
    parts.append(cyl('glide', 0.018, 0.012, at=(0.265 * math.cos(r), 0.265 * math.sin(r), 0.0), n=20, mat=rub))
ob = finish(parts, 'table', OUT, PX)
export([ob], OUT)
