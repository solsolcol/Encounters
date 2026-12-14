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
