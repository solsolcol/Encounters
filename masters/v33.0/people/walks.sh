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
# HER HURRY IS A FRIGHTENED ONE (24 Dec 2026, a blind judge of the walks above: "NO FEAR IN HER HURRY: the trunk upright, arms straight, hands flat"). The longer stride (Walk_Hurry) is what hurry looks like in a man who is late; people walking in fear were measured to go in SHORT quick steps
# with their elbows bent and every swing small (sources: tools/fleewalk.mjs). So her hurry is her own Quick_Walk's legs under the trunk, the shoulders and the arms of a run the game has (Meshy's Running, Mei Ling's of episode 5 chapter 4, laid on her rig; no credit spent). Walk_Hurry leaves her file: nothing asks for it.
#   measured: trunk 4 degrees forward -> 7; elbows 21 -> 70; wrists' swing 50 cm -> 38; left step 29.0 cm, right 29.3, as her walk; 1.85 m a second at 157 steps a minute in ending B
# (made on 24 Dec 2026 by these two lines alone, on her file as it stood: assets/p55cheryl.glb read, the result written beside it and moved over it)
node tools/retarget.mjs assets/p54meiling.glb $O/p55cheryl.glb $T/5.glb Running same --align --hips
node tools/fleewalk.mjs $T/5.glb Quick_Walk Running $O/p55cheryl.glb Walk_Flee arms=0.7 swing=0.45 spine=0.8 lift=4 low=0.015 drop=Running,Walk_Hurry
