# R70, R74 to R76 (13 Dec 2026): the frame = every head triangle thinner than THIN (dfacethick.py: a rim, the bridge, an arm), inside the
# glasses' band, never the nose below the bridge (its nostrils are thin too) or the pads. Writes {m}-frameF.npy (WITH_IN=1: the inner faces too, as frame2.py)
import numpy as np, sys, os
W, m = sys.argv[1], sys.argv[2]; THIN = float(sys.argv[3]) if len(sys.argv) > 3 else 0.006
P = np.fromfile(f'{W}/{m}-p0-P.f32', np.float32).reshape(-1, 3).astype(np.float64); I = np.fromfile(f'{W}/{m}-p0-I.u32', np.uint32).reshape(-1, 3).astype(np.int64)
th = np.load(f'{W}/{m}-thick.npy'); C = (P[I[:, 0]] + P[I[:, 1]] + P[I[:, 2]]) / 3
band = (C[:, 1] > 1.50) & (C[:, 1] < 1.64) & (C[:, 2] > -0.12)
NOSE = (np.abs(C[:, 0]) < 0.03) & (C[:, 1] < 1.530) & (C[:, 2] > 0.06)
PAD = (np.abs(C[:, 0]) < 0.0095) & (C[:, 1] < 1.5600) & (C[:, 1] > 1.535) & (C[:, 2] > 0.06)
keep = (th < THIN) & band & ~NOSE & ~PAD
# (R70) the frame's thicker parts (its hinges, an arm's top by the hinge: 6 to 12 mm), never the ears (behind the temples)
EARS = (np.abs(C[:, 0]) > 0.065) & (C[:, 2] < -0.005)
keep |= (th >= THIN) & (th < 0.012) & band & ~NOSE & ~PAD & ~EARS
# (R71) the rims' inner faces beside the nose, fused onto it (so neither thin nor flagged): in front of the nose's skin there
IN = (np.abs(C[:, 0]) >= 0.006) & (np.abs(C[:, 0]) <= 0.016) & (C[:, 1] >= 1.552) & (C[:, 1] <= 1.574) & (C[:, 2] >= 0.093) & ~PAD
keep |= IN if os.environ.get("WITH_IN") else False
# the bridge is fused onto the top of his nose (not thin): it is taken from the depth-flagged frame's one connected piece
# (dfaceframe.py, no growth: {m}-frameK.npy), only between the lenses
import os
if os.path.exists(f'{W}/{m}-frameK.npy'):
    K = np.load(f'{W}/{m}-frameK.npy')
    BR = (np.abs(C[:, 0]) < 0.022) & (C[:, 1] > 1.556) & (C[:, 1] < 1.585) & (C[:, 2] > 0.085)
    keep |= K & BR & ~PAD
np.save(f'{W}/{m}-frameF.npy', keep); print('frame triangles', int(keep.sum()))
