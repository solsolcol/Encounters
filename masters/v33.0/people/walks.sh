#!/bin/sh
# walks.sh · HER WALK AND HIS, MADE EVEN, AND THEIR HURRY (R207, 24 Dec 2026: "I dont know why cheryl walks as though she has a limp, and she walks slowly. Even during the option when she say lets hurry and leave the room, she still walks
# slow"; looked for in every walk of the finale). No take bought: each is Meshy's own walk of that body, averaged with its own mirror image half a stride later (tools/evenwalk.mjs says how), so its left step is its right one's twin; four
# strides long, no two quite alike; and a hurry, the same walk with a longer stride. Wrists and fingers as they were (their rest's hands, laid by takeblend).
#   measured (tools/gaitsym.mjs)    left / right step    uneven    foot lifted, knee    made at
#   his Walking, before             39.0 / 34.7 cm       12 %      7 %, 2 %             1.32 m/s, his head 9 cm from side to side
#   his Walk_Even                   37.6 / 37.1           1 %      0 %, 0 %             1.36, 6.4 cm
#   his Walk_Hurry                  42.0 / 41.5           1 %      0 %, 0 %             1.52
#   her Quick_Walk, before          29.0 / 29.4           2 %      12 %, 6 %            1.41
#   her Quick_Walk                  29.0 / 29.3           1 %      3 %, 0 %             1.41
#   her Walk_Hurry                  33.9 / 34.3           1 %      3 %, 0 %             1.56
# Run once, on the files as they were before it (sha1 e1066458533e and 2afb961073f6: git show 28102ba3:assets/<file>); `Walking` leaves both, nothing asks for it; her Casual_Walk stays (its arm pulls her case: c_yfilm.js pullCase).
#   sh masters/v33.0/people/walks.sh <his file> <her file> <folder for the two made>
set -e
Z=$1; C=$2; O=$3; T=$(mktemp -d)
node tools/evenwalk.mjs $Z Walking $T/1.glb Walk_Even sway=0.7 narrow=2.5
node tools/evenwalk.mjs $T/1.glb Walking $T/2.glb Walk_Hurry sway=0.7 narrow=2.5 reach=1.12 drop=Walking
node tools/takeblend.mjs $T/2.glb $O/p55zav.glb "Walk_Even=Walk_Even+Idle_3@0:hand" "Walk_Hurry=Walk_Hurry+Idle_3@0:hand"
node tools/evenwalk.mjs $C Quick_Walk $T/3.glb Walk_Hurry period=1 reach=1.14 vary=0.1
node tools/evenwalk.mjs $T/3.glb Quick_Walk $T/4.glb Quick_Walk period=1 drop=Walking
node tools/takeblend.mjs $T/4.glb $O/p55cheryl.glb "Quick_Walk=Quick_Walk+Idle_Calm@0:hand" "Walk_Hurry=Walk_Hurry+Idle_Calm@0:hand"
