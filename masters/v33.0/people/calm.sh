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
# HER FEAR ON HER FEET (24 Dec 2026): Meshy's Tremble crouches below the waist from 2.45 to 4.2 s (both knees 46 to 50 degrees, her head 18 cm before her hips: tools/stance.mjs), and a film held it for two seconds. Its upper body on the hips and legs of her own
# calm stand: knees 2 and 9. A take that stands is read by tools/stance.mjs before it is cast, as a walk is by tools/gaitsym.mjs
node tools/takeblend.mjs assets/p55cheryl.glb assets/p55cheryl.glb "Shaken=Tremble+Idle@0:lower"
node tools/stance.mjs assets/p55cheryl.glb Shaken | tail -n 1
# HIS HANDS QUIET: the fight's finger keys out of his walk and his stand; his wrists as he walks as they are when he stands
# (24 Dec 2026: since walks.sh his shipped file has no `Walking`: his two walks were made from it, quiet already. Asked for a take that is not there this stopped here with an error, her half done and his not)
if node tools/mergetakes.mjs list assets/p55zav.glb | grep -q '"Walking ('; then
  node tools/takeblend.mjs assets/p55zav.glb assets/p55zav.glb "Walking=Walking-:fingers" "Walking=Walking+Idle_3@0:hand"
fi
node tools/takeblend.mjs assets/p55zav.glb assets/p55zav.glb "Idle_3=Idle_3-:fingers"
# HIS SHOULDERS (R237, 24 Dec 2026: "Zavier's default shoulders posture seems too squeezed together and slumped downwards, this is both for his sitting and standing poses"). Read in his own chest's frame, centimetres from the neck's joint: he was modelled
# with both 7 below it, 17 out, a little behind; the library's takes, made on other bodies, held them 3 to 5 cm forward as he stands, 10 and 12 below as he walks, and 7 to 8 forward, the right one 5 cm too near, as he sits, his chest bent 20 degrees
# forward and 13 aside. Open and level now in every take he is seen in, his elbows and hands where they were; picked from five carriages side by side (one more and he was a man in armour). Step_Back, Catching_Breath and Tremble are starts of fear: as they were.
# Upper arm 24.1 cm as the game draws him. His hands' places in the taxi's seat go with this chest (b_world.js CAB.zavArms): change one, search the other again
node tools/shoulders.mjs assets/p55zav.glb assets/p55zav.glb --cm 24.1 "Idle_3=17.6,-4.3,-2.6" "Walk_Even=17.6,-4.5,-2.0" "Walk_Hurry=17.6,-4.5,-2.0" "Listening_Gesture=17.6,-4.5,-2.0" "Long_Breathe_and_Look_Around=17.6,-4.3,-2.4" "Chair_Sit_Idle_M=17.2,-5.0,-1.2;chest=4,1@9.45-10.55"
