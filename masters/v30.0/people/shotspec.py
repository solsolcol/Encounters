#!/usr/bin/env python3
"""v30.0 · Darren's photographs, one spec a take (tools/shootclose.mjs): each moment of the take stands on its own spot of a
diagonal (4 m apart, so no other moment is in its frame), photographed from in front and from his left side, 1000 x 1700,
fov 30 at 3.4 m (a lying or rising take: fov 40 at 3.6 m, aimed lower).
  python3 -I masters/v30.0/people/shotspec.py <file.glb> <outdir> <take>@<share>,<share>... [...]"""
import json, os, sys
f, out = sys.argv[1], sys.argv[2]
for spec in sys.argv[3:]:
    take, shares = spec.split('@'); low = take in ('Lie_Side', 'Sit_Up', 'Sit_Lie_Bed', 'Taken')
    models, shots = [], []
    for i, s in enumerate(shares.split(',')):
        x = z = 4.0 * i
        models.append({'file': f, 'h': 1.72, 'x': x, 'z': z, 'ry': 0, 'aniso': 4, 'clip': take, 'at': float(s)})
        d, fov, ay, cy = (3.6, 40, 0.6, 0.85) if low else (3.4, 30, 0.86, 0.95)
        shots.append({'name': '%s-%s-front' % (take, s), 'w': 1000, 'h': 1700, 'fov': fov, 'pos': [x, cy, z + d], 'at': [x, ay, z]})
        shots.append({'name': '%s-%s-side' % (take, s), 'w': 1000, 'h': 1700, 'fov': fov, 'pos': [x + d, cy, z], 'at': [x, ay, z]})
    j = {'bg': '#5a5e66', 'light': 'studio', 'env': 0.35, 'exposure': 1.15, 'floor': 0, 'models': models, 'shots': shots}
    json.dump(j, open(os.path.join(out, 't-%s.json' % take), 'w'))
