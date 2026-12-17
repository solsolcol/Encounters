#!/bin/sh
# v32.0 · THE THINGS OF EPISODE 5 CHAPTER 4: every file this chapter's world is drawn from that was MADE here, and how.
# Run from the repo's root. Each step can be run again: it writes its file whole.
set -e

# ---- THE ROAD'S TREES (14 Dec 2026; the tracker's CP5.1b, his R6, and CP5.6). The road first stood episode 4's rain tree
# (34,787 triangles) and its angsana (27,684): against the night's new sky their leaves were shards as long as a forearm.
# Both are THIS CHAPTER'S OWN now, made his way: a reference picture each (PROMPTS.txt; src/trees/refs/rain-a1.png and
# ang-a1.png on the working machine, never committed), Meshy's image-to-3D at 300,000 as the picture stands
# (props/jobs-rain.json, task 01a276d0-3ece-7704-81f3-b299f7668cf5; props/jobs-ang.json, task
# 01a276e0-0e08-73f2-8606-87b0bdde10b4; 35 credits each with its pre-remesh), then Meshy's own remesh twice each (5
# credits a time): 60,000 for the one he walks beside, 20,000 to about 45 m. Neither needed tools/treecross.mjs: each
# came back a tree from every side (the rain tree 1.40 wide for 0.82 deep at unit height; the angsana 11.4 x 8.0 m).
# Past 45 m each is its FAR BODY, made from the 60,000 by tools/farbody.cjs (a generated tree's sheet cannot be
# simplified, every edge a seam: the far body's paint is on its points). Sizes: the rain tree at UNIT height (the road
# sizes each one), the angsana at 11 m (as episode 4's was, so the road's numbers stand).
#   python3 -I masters/v32.0/people/meshy.py model masters/v32.0/props/jobs-rain.json   (and jobs-ang.json)
#   python3 -I masters/v32.0/people/meshy.py remesh raintree 60000 ; ... remesh raintree 20000 ; the same of angsana
TRUNK=0.08,0.2 node tools/prepmeshy.mjs masters/v32.0/src/people/remeshed-raintree-60000.glb assets/w54rainhd.glb 1 h 1 0 2048
TRUNK=0.08,0.2 node tools/prepmeshy.mjs masters/v32.0/src/people/remeshed-raintree-20000.glb assets/w54rain.glb 1 h 1 0 1024
TRUNK=0.08,0.2 node tools/prepmeshy.mjs masters/v32.0/src/people/remeshed-angsana-60000.glb assets/w54anghd.glb 11 h 1 0 2048
TRUNK=0.08,0.2 node tools/prepmeshy.mjs masters/v32.0/src/people/remeshed-angsana-20000.glb assets/w54ang.glb 11 h 1 0 1024
node tools/farbody.cjs assets/w54rainhd.glb assets/w54rainfar.glb 6500
node tools/farbody.cjs assets/w54anghd.glb assets/w54angfar.glb 5600
# ---- THE VILLAGE'S EDGE (14 Dec 2026; the tracker's CP5.3)
# The hawker centre's row of stalls is two pictures of four stalls each (PROMPTS.txt: made with every signboard blank,
# kept on the working machine under src/place, never committed); stallboards.py draws each board's words here (plain
# food words in English, Chinese and Malay, no real stall's name) and the centre's own name board.
python3 -I masters/v32.0/props/stallboards.py
# The car park's far row: light bodies of the game's sedan and SUV, drawn only from 17 m and more (b_zvillage.js). The
# full files are 30,000 triangles each: eight parked cars would be 240,000 triangles of a frame for things half lit.
node tools/farbody.cjs assets/e4sedanfar.glb assets/w54carfar.glb 4200 0.03 --smooth
node tools/farbody.cjs assets/e4suvfar.glb assets/w54suvfar.glb 4200 0.03 --smooth

# ---- THE NIGHT'S SKY (14 Dec 2026; the tracker's CP5.4): the picture made for it (PROMPTS.txt; src/sky/sky-a2.png on the
# working machine) toned for the game's night and written as assets/w54sky.webp; its levels are printed.
python3 -I masters/v32.0/props/sky.py

# ---- THE TREE (14 Dec 2026; the tracker's M4): the chapter's own old fig. Its reference picture (PROMPTS.txt; src/trees/
# refs/fig-a1.png on the working machine, never committed) went to Meshy as it stands (props/jobs-tree.json: image-to-3D,
# 300,000 triangles, no pose, no symmetry; task 01a276aa-c288-779e-a15a-2b4f8686aae1, 35 credits), then Meshy's own remesh
# at 120,000 (5 credits): src/people/remeshed-tree-120000.glb. MEASURED as it came (normalised): 1.875 wide, 1.827 tall,
# 0.705 deep: right from its front, A FAN from beside it (a generator given one side view of a tree presses that view
# flat). Not made a second time (v28.0): mended here at no credits, from its own surfaces, by tools/treecross.mjs: the
# model whole, and its own crown again (above 0.40 of the height, without the long limb and what grows at its end) turned
# 97 degrees about the trunk's own axis at 0.94 of its size: 212,353 triangles, 14.2 m deep for 19.5 wide. Then the prep
# (19 m tall, the bole on the origin, nothing simplified, sheets at 2048), and its far body (13,795 triangles).
#   python3 -I masters/v32.0/people/meshy.py model masters/v32.0/props/jobs-tree.json
#   python3 -I masters/v32.0/people/meshy.py remesh tree 120000
T54=${T54:-/tmp/e54tree}; mkdir -p "$T54"
# ITS TWO HANGING ROOTS came as hoses 13 cm thick, the colour of a young shoot, down to 1.1 m over the footway's middle
# (seen walking under them, 14 Dec 2026: two pale tubes, one through his face). On the model's own surfaces (--roots):
# drawn in to a third of their thickness round each root's own middle line, cut off under 2.4 m as the parks board trims
# what hangs over a path, their texels multiplied to bark (--roottint; the tool prints their mean and the limb's).
node tools/treecross.mjs masters/v32.0/src/people/remeshed-tree-120000.glb "$T54/cross.glb" --above=0.40 --limb=0.23,0.52+0.66,0.64 --turn=97 --size=0.94 --roots=0.44,0.535,-0.047,0.03,0.285,0.126,0.33,0.487 --roottint=0.62,0.55,0.75
TRUNK=0.08,0.2 node tools/prepmeshy.mjs "$T54/cross.glb" assets/w54tree.glb 19 h 1 0 2048
node tools/farbody.cjs assets/w54tree.glb assets/w54treefar.glb 14000

# ---- THE BANK'S BUSH (17 Dec 2026; his R108: "But if u already have the 3d model now then use it"). The bank's bushes were
# episode 4 chapter 5's clipped ixora, a smooth dome over a ring of flowers. A wild simpoh air (Dillenia suffruticosa), this
# island's shrub on every untended bank: its reference picture (PROMPTS.txt; src/trees/refs/bush-a1.png on the working
# machine, never committed) went to Meshy as it stands (props/jobs-bush.json: image-to-3D, 300,000, no pose, no symmetry;
# task 01a28241-3eb4-75d0-af39-c83e3ba9b2a7, 35 credits), then Meshy's remesh at 4,000 (task 01a28243-e515-7593-b10e-
# 6b467001fd94, USED) and at 6,000 (01a28245-8adc-7677-bdd5-af3b9c0040f5), 5 credits each. MEASURED as it came: 1.87 wide,
# 1.89 tall, 0.85 deep, a fan from beside it; so crossed with its own crown (above 0.12 of its height) turned 90 degrees
# about its stems' own axis at 0.9 of its size: 7,628 triangles, 0.99 x 0.89 m at unit height (the road sizes each one).
#   python3 -I masters/v32.0/people/meshy.py model masters/v32.0/props/jobs-bush.json
#   python3 -I masters/v32.0/people/meshy.py remesh bush 4000 ; ... remesh bush 6000
node tools/treecross.mjs masters/v32.0/src/people/remeshed-bush-4000.glb "$T54/bushcross.glb" --above=0.12 --bole=0.0,0.06 --turn=90 --size=0.9
TRUNK=0.0,0.06 node tools/prepmeshy.mjs "$T54/bushcross.glb" assets/w54bush.glb 1 h 1 0 1024
