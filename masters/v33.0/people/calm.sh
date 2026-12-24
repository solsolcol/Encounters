#!/bin/sh
# v33.0 · HOW THE TWO OF THEM STAND, and his hands as he walks (23 Dec 2026). Run after people.sh, faces.sh or any mend of their paint, on whatever files are in assets/: it adds or writes over
# the takes named and proves everything else in each file unchanged (tools/takeblend.mjs), so running it twice changes nothing.
# THE BODIES MADE AGAIN FROM THEIR SOURCES, IN THIS ORDER: people.sh, faces.sh (his far body), this, walks.sh (it makes Walk_Even and both Walk_Hurry out of the walks as this leaves them, once, and takes `Walking` out of both files).
#   sh masters/v33.0/people/calm.sh
# Every take it uses is in the files already, Meshy's own on their own rigs; nothing is bought and no bone is bent by a number of ours. Measured on their own posed skin by
#   node tools/probes/armhang.mjs assets/p55cheryl.glb assets/p55cheryl.glb "Idle_Calm+Idle@0,Talk_Calm" 10        and        node tools/probes/filejoints.mjs assets/p55zav.glb 12 Walking,Idle_3
cd "$(dirname "$0")/../../.."
set -e
# HER ARMS IN: her stand and her talk, each with the arms leaned 0.45 of the way to the library's calm Idle (c_cast.js TAKES.cheryl: rest and talk); and her wrists as she walks as they are
# when she stands (Casual_Walk holds both hands bent 11 to 18 degrees outward the whole way, 20 to 26 off the hanging line; 0 and 6 now): its arms swing as they did
node tools/takeblend.mjs assets/p55cheryl.glb assets/p55cheryl.glb "Idle_Calm=Idle_3~Idle*0.45:arms" "Talk_Calm=Listening_Gesture~Idle*0.45:arms" "Casual_Walk=Casual_Walk+Idle_Calm@0:hand"
# HER WALK (R207, 24 Dec 2026: "I dont know why cheryl walks as though she has a limp"): Meshy's Quick_Walk, from the takes bought on her second rig, laid on the shipped body in world space (every point of the body as it was) where it is not
# in the file yet, then its wrists as they are when she stands. Casual_Walk above limps and is cast nowhere since build 179; it stays in the file until the body is next made. Every walk is read left against right first: node tools/gaitsym.mjs <file> <take>
T=masters/v33.0/src/people/take-p55cheryl2-walks4.glb
if ! node tools/mergetakes.mjs list assets/p55cheryl.glb | grep -q '"Quick_Walk ('; then
  node tools/retarget.mjs $T assets/p55cheryl.glb assets/.p55cheryl-walk.glb Quick_Walk same --align --hips && mv assets/.p55cheryl-walk.glb assets/p55cheryl.glb
fi
node tools/takeblend.mjs assets/p55cheryl.glb assets/p55cheryl.glb "Quick_Walk=Quick_Walk+Idle_Calm@0:hand"
# HIS HANDS QUIET: the fight's finger keys out of his walk and his stand; his wrists as he walks as they are when he stands
# (24 Dec 2026: since walks.sh his shipped file has no `Walking`: his two walks were made from it, quiet already. Asked for a take that is not there this stopped here with an error, her half done and his not)
if node tools/mergetakes.mjs list assets/p55zav.glb | grep -q '"Walking ('; then
  node tools/takeblend.mjs assets/p55zav.glb assets/p55zav.glb "Walking=Walking-:fingers" "Walking=Walking+Idle_3@0:hand"
fi
node tools/takeblend.mjs assets/p55zav.glb assets/p55zav.glb "Idle_3=Idle_3-:fingers"
