# tools/lab/cab: a rider measured against the taxi's cabin (v33.0 build 167, R154/R155)

Written for the driver ("Why is the driver clipping through his seat", "Why is he so bent? ... Without clipping at all angles"). They run in an open scene lab
(`LABHOME=<the lab's folder>`, its `q.py` there; the lab held inside the opening's cab shot, e.g. `python3 fshots.py <lab> e 30`). The lab's name is `n` in them.

- `fit.js`, then `inside.js` (once a lab): the cabin's triangles near the front seats in the cab's own frame (`window.__CABT`), the seat's front, rear and cushion faces
  (`__SG`), and `__SD(x, y, z, R)`: the signed distance from a point to the nearest cabin triangle (trust it for the first 4 cm only: a seat has inner sheets).
- `drvcheck.py <film second> ...`: READ-ONLY. The driver as the game's own code poses him: his lean, head top, soles over the floor, hand-to-leg gap, his back against the
  seat's front by height, and every skin point inside a surface, by part and by place. A film second must be inside the cab shot (an outside shot hides him).
- `apply.py '<json>'`: a fit computed from a CLEAN pose (every bone first set from the take's own tracks) and installed in `WORLD.CAB.drvFit` and `seats.driver` through the
  game's code: `{"t":30,"tilt":14,"x":0.42,"y":0.06,"z":-0.39,"fp":20,"gap":0.008,"margin":0,"pole":{"Left":[0.12,-0.22,0.16],"Right":[0.08,-0.22,0.16]},
  "kx":{"Left":-0.08,"Right":0.20},"feet":{"Left":[0.33,0.352,-0.83],"Right":[0.48,0.352,-0.83]},"hands":{"Left":[0.27,0.74,-0.28],"Right":[0.565,0.74,-0.28]}}` (cab frame,
  metres: +x the car's right, +y up, +z the rear). It prints the numbers for b_world.js (the arms' `at` there are in the group's frame: the game wants them in the thigh's).
- `face.js`: where each rider's face points, and the steering wheel's rim (its box, its lowest height across its width). `arms.js`: each arm's joints against its target.
- `cabview.py <out.jpg> "<eye x,y,z>" "<look x,y,z>" <fov> [film second]`: a picture from a place given in the cab's frame (give `out` as a full path).
