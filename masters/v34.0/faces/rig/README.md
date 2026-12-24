# The face-movement pipeline: how it is run

```sh
sh run.sh zavier            # one head, whole: fit, transfer, carry, write, measure
sh run.sh cheryl draw pairs # the same, and every pair measured, and every picture drawn
```

**What it needs beside it** (`FACERIG_DATA=<a folder>`, else this one; made once, kept out of the repository for its size): `ict/ict.npz`, 23 MB, the shared face, by `ict/fetch.py` run inside a folder holding `vertex_indices.json` and `raw/generic_neutral_mesh.obj` of USC-ICT/ICT-FaceKit (MIT, `ict/LICENSE-ICT-FaceKit`), with `ict/mp478.npz` and `ict/shut.npy` copied beside it; `dump/<file>/`, the head's own file taken apart (tools/face, as facerig reads it); `eyes/` (here).

**A finished head for the game**: `tables.py <who> <out.npz>`, then `node toglb.mjs <the shipped .glb> <out.npz> <head.glb>`; proved by `node ../engine/headtest.mjs <head.glb> <faces.json> <folder>` and `headref.py <who> <folder>`.

Python with numpy, scipy, Pillow, matplotlib (here `/home/user/mpenv`; `PY=<python>` for another). No GPU, no browser, about 650 MB of memory. Give a big job a queue with `HEAVY="sh <queue script>"`.

**Time a head** (this box, one core and a half, two other jobs running): fit 6 to 22 s, transfer 2 to 4 s, carry with lids, folds and the inner mouth 50 s, measures 50 s (with every pair 4 to 5 minutes), all pictures 4 minutes. Nothing is set by hand for a head that has been through the face recipe.

## A new head

It must have been through the game's own face recipe first (`tools/face/newface.sh`): that gives the cut lips, the inner mouth, the lids, the lashes and the eyes' lines. Then one row in `common.py` `WHO`: its file, its size in the game, its 478 landmarks (`*.npy`), and its eyes' lines (`eyes/<who>.npz`), and `FOLD` in `shapes.py` (how deep this person folds: 0.65 a young woman, 0.9 a man; an old face over 1).

## What each file does

| File | What |
|---|---|
| `ict/`, `ictlib.py` | the shared face (ICT-FaceKit, MIT), its 53 movements, and what is put right on it ONCE for everybody: the raise of the upper lip, the chin's shrug, the dimple, the nostrils |
| `fit.py` | the shared face laid on a head: 478 landmarks, 100 faces' proportions, then the skin itself (non-rigid). Out: `fit-<who>.npz` |
| `transfer.py` | every movement in this head's own proportions (deformation transfer, 2004). Out: `move-<who>.npz` |
| `carry.py` | the head's triangles made finer where skin folds (its surface unchanged); each of its points finds its place on the shared face and takes that place's movement; the lips' edges, the eyes' edges, the join with the body, the hair |
| `rig.py` | the inner mouth: it follows the lips, the lower teeth follow the jaw, and it never comes before the skin |
| `shapes.py` | the lower lid's rail, the wide eye, the fourteen folds, the pairs' corrections, and THE RULES (below) |
| `export.py` | the finished head: `out/<who>.npz`, and a line a movement in `out/<who>.txt` |
| `measure.py`, `rest.py`, `cracks.py` | the proof: skin turned over or seen from inside, holes, the mouth's inside outside the lips, the join; at rest against the shipped head, point for point and pixel for pixel |
| `sheet.py`, `expr.py`, `close2.py`, `roadb.py` | the pictures (`pic/`) |

## What is in `out/<who>.npz`

`pos ix nor uv uv1` the finer skin (metres, in the game's size); `old` the eleven movements the game has now, carried to the new points; for each movement `i_<name>` the points it touches and `d_<name>` how far, in whole 1/64 mm; `mi_` and `md_` the same for the inner mouth; `ci_<a>+<b>` and `cd_` the inner mouth's correction when two movements come together (depth only, multiplied by the product of the two amounts, the greatest one taken, never their sum).

## THE RULES the game must keep (all in `shapes.py`: `drive`, `lipmeet`, `posed`)

1. A chin raised takes the upper lip with it (0.85); `mouthShrugUpper` never goes further than `mouthShrugLower`.
2. `cheekSquint`, `noseSneer`, `mouthSmile`, `mouthUpperUp` raise one cheek between them: their sum is held to one reach; the lower lid likewise (`eyeSquint` gives way).
3. Folds are never set by hand: they come with what squeezes them, late (nothing under a fifth of the movement) and soft.
4. A squint brings the upper lid down a fifth of a blink. The blink, the gaze, the lids and the lashes stay the game's own.
5. After everything is added, lips that would cross give way to each other by half, the linings with them.
6. The skin's directions must be worked out again from the moved shape (rest direction + how the moved surface has turned since rest). Without that a smile does not catch the light: today only the blink carries them.

A blink of one eye, a squint of one eye: today's blink is one number for both eyes; it must become two.
