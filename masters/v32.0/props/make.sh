#!/bin/sh
# v32.0 · THE THINGS OF EPISODE 5 CHAPTER 4: every file this chapter's world is drawn from that was MADE here, and how.
# Run from the repo's root. Each step can be run again: it writes its file whole.
set -e

# ---- THE ROAD'S TREES, THEIR FAR BODIES (14 Dec 2026; the tracker's CP5.1 and CP5.6)
# The road stands eighteen old trees (episode 4's rain tree, 34,787 triangles, and its angsana, 27,684), ten of them
# inside the lens at once: 305,000 triangles of trees at 45 to 100 m on a night that hides most of each. A generated
# tree's sheet cannot be simplified (every edge a seam), so tools/farbody.cjs makes each a far body whose paint is on
# its points: the same shape and place, 6,652 and 5,621 triangles. Drawn only past about 45 m (b_xroad.js roadCull);
# the model itself everywhere nearer, the rain tree's fuller model for the one he stands by.
node tools/farbody.cjs assets/e4raintree.glb assets/w54rainfar.glb 7000
node tools/farbody.cjs assets/w4angsana.glb assets/w54angfar.glb 6000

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
