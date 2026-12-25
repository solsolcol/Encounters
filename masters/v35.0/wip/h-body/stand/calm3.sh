#!/bin/sh
# v33.0 · HOW THE TWO OF THEM STAND, and his hands as he walks (23 Dec 2026). Run after people.sh, faces.sh or any mend of their paint, on whatever files are in assets/: it adds or writes over
# the takes named and proves everything else in each file unchanged (tools/takeblend.mjs), so running it twice changes nothing.
# THE BODIES MADE AGAIN FROM THEIR SOURCES, IN THIS ORDER: people.sh, faces.sh (his far body), this, walks.sh (it makes Walk_Even and both Walk_Hurry out of the walks as this leaves them, once, and takes `Walking` out of both files).
#   sh masters/v33.0/people/calm.sh
# Every take it uses is in the files already, Meshy's own on their own rigs; nothing is bought and no bone is bent by a number of ours. Measured on their own posed skin by
#   node tools/probes/armhang.mjs assets/p55cheryl.glb assets/p55cheryl.glb "Idle_Calm+Idle@0,Talk_Calm" 10        and        node tools/probes/filejoints.mjs assets/p55zav.glb 12 Walking,Idle_3
cd "$(dirname "$0")/../../.."
set -e
# HER FEET ON THE FLOOR, HER HIPS OVER THEM (24 Dec 2026; judges who had not read each other: "float", "shop dummies", "tips forward from the ankles"). Read on her posed skin in the films (tools/gpu/q/feet.js): her right shoe stood 1.4 cm over the floor whole,
# her left heel 1.5, and her hips 5.1 cm before her ankles, 4 degrees: the library's Idle was made on a body with other shoes. Both soles flat as she was modelled, the feet under her (1.8 degrees, a person's) and pointing where she faces (they stood 58 degrees open; people's 14), in the take once; hips, trunk, arms and head where
# they were. First of all, for every stand of hers is on these legs, Shaken's too. Thigh 39 cm as the game draws her
node tools/carriage.mjs assets/p55cheryl.glb assets/p55cheryl.glb --cm 39 "Idle=toes=6,9;sole;lean=1.8@0"
# HER ARMS IN: her stand and her talk, each with the arms leaned 0.45 of the way to the library's calm Idle (c_cast.js TAKES.cheryl: rest and talk); and her wrists as she walks as they are
# when she stands (Casual_Walk holds both hands bent 11 to 18 degrees outward the whole way, 20 to 26 off the hanging line; 0 and 6 now): its arms swing as they did
node tools/takeblend.mjs assets/p55cheryl.glb assets/p55cheryl.glb "Idle_Calm=Idle_3~Idle*0.45:arms" "Talk_Calm=Listening_Gesture~Idle*0.45:arms" "Casual_Walk=Casual_Walk+Idle_Calm@0:hand"
# AND UPRIGHT AS SHE TALKS, HER ARMS HANGING (24 Dec 2026, the same judges: "she stoops like an old woman, arms behind her body"): her talk leaned 15 degrees forward from the hips and both arms hung 12 to 24 behind her; and her left arm stood 12 degrees off her side as she rests
node tools/carriage.mjs assets/p55cheryl.glb assets/p55cheryl.glb --cm 39 "Idle_Calm=on=Idle:0;arms=9.2,3" "Talk_Calm=on=Idle:0;trunk=3;neck=4;arms=8.5,2"
# HER WALK (R207, 24 Dec 2026: "I dont know why cheryl walks as though she has a limp"): Meshy's Quick_Walk, from the takes bought on her second rig, laid on the shipped body in world space (every point of the body as it was) where it is not
# in the file yet, then its wrists as they are when she stands. Casual_Walk above limps and is cast nowhere since build 179; it stays in the file until the body is next made. Every walk is read left against right first: node tools/gaitsym.mjs <file> <take>
T=masters/v33.0/src/people/take-p55cheryl2-walks4.glb
if ! node tools/mergetakes.mjs list assets/p55cheryl.glb | grep -q '"Quick_Walk ('; then
  node tools/retarget.mjs $T assets/p55cheryl.glb assets/.p55cheryl-walk.glb Quick_Walk same --align --hips && mv assets/.p55cheryl-walk.glb assets/p55cheryl.glb
fi
node tools/takeblend.mjs assets/p55cheryl.glb assets/p55cheryl.glb "Quick_Walk=Quick_Walk+Idle_Calm@0:hand"
# HER WALK UPRIGHT, HER ARMS BY HER SIDES (24 Dec 2026, a judge of ending D: "holds both arms out from her sides at once", "her knees stay deep-bent as she walks away"). The knee that bears her bent 23 to 25 degrees long after the heel (people's: 17 at most, 4 to 8 by the
# middle of the step); both upper arms hung 12 degrees out and 13 behind her the whole stride and swung through 42 (people's at her pace: about 34), 24 and 27 in the hurry, where her elbows stood bent 71 degrees and a hand at her belly (a runner's; 50 now: more than her walk's 21, as fear bends them, tools/fleewalk.mjs); and her neck was bent back 30 degrees from the line she was modelled with, her head behind her shoulders
# until she stood. Read left against right again by tools/gaitsym.mjs: even; no picture of it held twice
# HER FEET A PERSON'S WIDTH APART (25 Dec 2026, a judge of ending A: "her trailing shin swings out sideways across the other leg"): Meshy's walk was one along a line, each foot standing 2 cm past her middle, on the other foot's side, and swung round it 13 cm out. 2 cm to its own side now as it stands, 7.5 as it passes (people's: 8 to 10 cm from ankle to ankle)
node tools/carriage.mjs assets/p55cheryl.glb assets/p55cheryl.glb --cm 39 "Quick_Walk=tall=14;track=2,7.5;swing=32;neck=4;fore=5;arms=8.5,-7" "Walk_Flee=tall=14;track=2,7.5;neck=4;elbow=50;arms=12,-16"
# HER FEAR ON HER FEET (24 Dec 2026): Meshy's Tremble crouches below the waist from 2.45 to 4.2 s (both knees 46 to 50 degrees, her head 18 cm before her hips: tools/stance.mjs), and a film held it for two seconds. Its upper body on the hips and legs of her own
# calm stand: knees 2 and 9. A take that stands is read by tools/stance.mjs before it is cast, as a walk is by tools/gaitsym.mjs
node tools/takeblend.mjs assets/p55cheryl.glb assets/p55cheryl.glb "Shaken=Tremble+Idle@0:lower"
# HER BACK STRAIGHTER IN HER FEAR (25 Dec 2026, the judge of ending A, 125.8 s: "bends again at the hips, her face on the door frame"): Meshy's Tremble leans its trunk 6 degrees forward from the hips the whole way (people at their ease 0 to 3), and the film's own fear leans it again. 3 now, her arms hanging as she stands
node tools/carriage.mjs assets/p55cheryl.glb assets/p55cheryl.glb --cm 39 "Shaken=trunk=3;arms=9,-5"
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
# FINISHED THE SAME NIGHT (two judges: "shoulders at his chin", "coat-hanger shoulders", "head pushed forward"): the first cut held both joints 4.3 cm under the neck's, nearer his ears than he was modelled; as he was modelled now, 7 under, and as wide open as they were
node tools/shoulders.mjs assets/p55zav.glb assets/p55zav.glb --cm 24.1 "Idle_3=17.6,-7.0,-1.8" "Walk_Even=17.6,-7.0,-1.8" "Walk_Hurry=17.6,-7.0,-1.8" "Listening_Gesture=17.6,-7.0,-1.8" "Long_Breathe_and_Look_Around=17.6,-7.0,-1.8" "Chair_Sit_Idle_M=17.2,-6.5,-1.2;chest=4,1@9.45-10.55"
# HIS FEET ON THE FLOOR, HIS HEAD OVER HIS SHOULDERS (the same judges: "he stands on his toes, heels in the air"): his left heel stood 3.6 cm off the floor, his right 1.7, his hips 5.1 cm before his ankles; his neck leaned 5 to 8 degrees further forward than he was
# modelled with. Both soles flat, the feet under him and pointing where he faces (they stood 73 degrees open, a dancer's), the neck back on its line, his face as it was; his walks' bearing knee 29 degrees to 21 (his step is long for his leg: as near a person's as it lets), and his forearms go forward as they swing, no longer across him with the elbows out. Thigh 40 cm as the game draws him.
# WHERE SOMEBODY'S FEET COME DOWN, THE SHADE UNDER THE SHOES IS TOLD: b_worldz_people.js PLWHO `ank`, the lower ankle over the floor as they stand (tools/gpu/q/feet.js reads it)
node tools/carriage.mjs assets/p55zav.glb assets/p55zav.glb --cm 40 "Idle=toes=9,12;sole;lean=1.8@0" "Idle_3=on=Idle:0;neck=1;arms=7.5,4" "Walk_Even=tall=21;fore=-9;arms=6.3,2" "Walk_Hurry=tall=21;fore=-9;arms=6.3,2"
