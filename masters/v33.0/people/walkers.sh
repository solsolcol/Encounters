#!/bin/sh
# v33.0 (R65, 21 Dec 2026) · THE BANGKOK STREET'S TWO WALKERS: a walk the game already had laid on two of the Wai Kru crowd's
# near bodies (e4c3), in world space, bone by bone of the same Meshy rig (their names: Hips, Spine02, Spine01, Spine, neck,
# Head ...), the rest poses aligned and the hips' travel carried at the measured ratio of the two rest heights. The crowd's own
# files carry Idle_3, seiza, prostrate and armsopen, no walk (docs/ANIMATION-LIBRARY.md). Run from the repository's root.
set -e
# the young man with the sling bag: Ton's Walking (e4c3; 58 bones, 32 frames over 1.03 s; rest hips 0.925 -> 0.928)
node tools/retarget.mjs assets/e4ton.glb assets/e4devc.glb assets/p55walkc.glb Walking same --align --hips
# the young woman in the white blouse: Pim's Walking (e5c3, Meshy's own woman's walk; 24 bones, 32 frames over 1.07 s;
# rest hips 0.881 -> 0.879); her fingers keep their rest, the walk's file having none
node tools/retarget.mjs assets/p53pim.glb assets/e4devf.glb assets/p55walkf.glb Walking same --align --hips
