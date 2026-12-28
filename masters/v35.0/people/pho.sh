#!/bin/bash
# masters/v35.0/people/pho.sh · GRANDMASTER PHO'S MOVING FACE, assets/phohf.glb (28 Dec 2026, Chad's R307: "facial animations"). His own model as he delivered it is not touched: the one piece of pho.glb that holds his face and hands is read, the face cut out of it is given its movements,
# and the file holds that face alone (its mouth, its lids), laid on whichever of his bodies a chapter draws (folk.mjs `beside`: pho.glb and p5pho.glb; one parsed file for both, `twin`), at rest the same to the point, his own weights, his own sheet's own bytes, unlit but for his robe (look D: `unlit`).
#   bash masters/v35.0/people/pho.sh <work folder>       about 8 minutes, no Blender; FACERIG_ICT=<the ICT FaceKit's folder> (MIT, credited), the python and node of tools/face
# SECONDK, SECONDW: an old man's creased brow broke in shards when lifted; its skin is let slide over the skull a little more. FLATPAINT: judged on the paint alone, as he is drawn.
# facecheck passes it on nine faults of its own kind, each with its reason in tools/face/standard.json: his narrow old eyes, the scan's flat eyeballs, his wrinkled lids, his pores and the hairs between his brows are his (v12.4)
set -e; H=$(cd "$(dirname "$0")/../../.." && pwd); W=${1:?a work folder}
SECONDK=400 SECONDW=0.0035 FLATPAINT=1 FACEALONE='face and hands' LOWBROW=1 bash "$H/tools/face/headone.sh" pho "$H/assets/pho.glb" man 0.9 "$W"
echo "made $W/phohf.glb: look at $W/pho.sheet.jpg, then lay it over assets/phohf.glb (cp beside it, then mv), and: sh tools/face/facecheck assets/phohf.glb"
