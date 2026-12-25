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
# (25 Dec 2026) A FILE THAT STANDS ON ONE LEG HAS THIS LINE AND THE OLDER ONES BELOW ALREADY: laid again over the newest they would set its feet and its forearms back, so each asks first, and the whole recipe may be run again on what it made
NEW() { ! node tools/standsee.mjs assets/$1.glb Idle --at 0 | grep -q 'ON ONE LEG'; }
if NEW p55cheryl; then
  node tools/carriage.mjs assets/p55cheryl.glb assets/p55cheryl.glb --cm 39 "Idle=toes=6,9;sole;lean=1.8@0"
fi
# HER ARMS IN: her stand and her talk, each with the arms leaned 0.45 of the way to the library's calm Idle (c_cast.js TAKES.cheryl: rest and talk); and her wrists as she walks as they are
# when she stands (Casual_Walk holds both hands bent 11 to 18 degrees outward the whole way, 20 to 26 off the hanging line; 0 and 6 now): its arms swing as they did
if NEW p55cheryl; then
  node tools/takeblend.mjs assets/p55cheryl.glb assets/p55cheryl.glb "Idle_Calm=Idle_3~Idle*0.45:arms" "Talk_Calm=Listening_Gesture~Idle*0.45:arms" "Casual_Walk=Casual_Walk+Idle_Calm@0:hand"
fi
# AND UPRIGHT AS SHE TALKS, HER ARMS HANGING (24 Dec 2026, the same judges: "she stoops like an old woman, arms behind her body"): her talk leaned 15 degrees forward from the hips and both arms hung 12 to 24 behind her; and her left arm stood 12 degrees off her side as she rests
if NEW p55cheryl; then
  node tools/carriage.mjs assets/p55cheryl.glb assets/p55cheryl.glb --cm 39 "Idle_Calm=on=Idle:0;arms=9.2,3" "Talk_Calm=on=Idle:0;trunk=3;neck=4;arms=8.5,2"
fi
# HER WALK (R207, 24 Dec 2026: "I dont know why cheryl walks as though she has a limp"): Meshy's Quick_Walk, from the takes bought on her second rig, laid on the shipped body in world space (every point of the body as it was) where it is not
# in the file yet, then its wrists as they are when she stands. Casual_Walk above limps and is cast nowhere since build 179; it stays in the file until the body is next made. Every walk is read left against right first: node tools/gaitsym.mjs <file> <take>
T=masters/v33.0/src/people/take-p55cheryl2-walks4.glb
if ! node tools/mergetakes.mjs list assets/p55cheryl.glb | grep -q '"Quick_Walk ('; then
  node tools/retarget.mjs $T assets/p55cheryl.glb assets/.p55cheryl-walk.glb Quick_Walk same --align --hips && mv assets/.p55cheryl-walk.glb assets/p55cheryl.glb
fi
if NEW p55cheryl; then
  node tools/takeblend.mjs assets/p55cheryl.glb assets/p55cheryl.glb "Quick_Walk=Quick_Walk+Idle_Calm@0:hand"
fi
# HER WALK UPRIGHT, HER ARMS BY HER SIDES (24 Dec 2026, a judge of ending D: "holds both arms out from her sides at once", "her knees stay deep-bent as she walks away"). The knee that bears her bent 23 to 25 degrees long after the heel (people's: 17 at most, 4 to 8 by the
# middle of the step); both upper arms hung 12 degrees out and 13 behind her the whole stride and swung through 42 (people's at her pace: about 34), 24 and 27 in the hurry, where her elbows stood bent 71 degrees and a hand at her belly (a runner's; 50 now: more than her walk's 21, as fear bends them, tools/fleewalk.mjs); and her neck was bent back 30 degrees from the line she was modelled with, her head behind her shoulders
# until she stood. Read left against right again by tools/gaitsym.mjs: even; no picture of it held twice
# HER FEET A PERSON'S WIDTH APART (25 Dec 2026, a judge of ending A: "her trailing shin swings out sideways across the other leg"): Meshy's walk was one along a line, each foot standing 2 cm past her middle, on the other foot's side, and swung round it 13 cm out. 2 cm to its own side now as it stands, 7.5 as it passes (people's: 8 to 10 cm from ankle to ankle)
if NEW p55cheryl; then
  node tools/carriage.mjs assets/p55cheryl.glb assets/p55cheryl.glb --cm 39 "Quick_Walk=tall=14;track=2,7.5;swing=32;neck=4;fore=5;arms=8.5,-7" "Walk_Flee=tall=14;track=2,7.5;neck=4;elbow=50;arms=12,-16"
fi
# HER FEAR ON HER FEET (24 Dec 2026): Meshy's Tremble crouches below the waist from 2.45 to 4.2 s (both knees 46 to 50 degrees, her head 18 cm before her hips: tools/stance.mjs), and a film held it for two seconds. Its upper body on the hips and legs of her own
# calm stand: knees 2 and 9. A take that stands is read by tools/stance.mjs before it is cast, as a walk is by tools/gaitsym.mjs
if NEW p55cheryl; then
  node tools/takeblend.mjs assets/p55cheryl.glb assets/p55cheryl.glb "Shaken=Tremble+Idle@0:lower"
fi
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
if NEW p55zav; then
  node tools/carriage.mjs assets/p55zav.glb assets/p55zav.glb --cm 40 "Idle=toes=9,12;sole;lean=1.8@0" "Idle_3=on=Idle:0;neck=1;arms=7.5,4" "Walk_Even=tall=21;fore=-9;arms=6.3,2" "Walk_Hurry=tall=21;fore=-9;arms=6.3,2"
fi
# HOW THEIR ARMS HANG, AND THE LEG THAT CARRIES THEM (25 Dec 2026; three judges: "an ape's walk, not a tired man's", "at attention, both hands flat paddles before her thighs", "both arms bowed", "shop dummies"; the first cut of it, build 228, won 25 pairs of 30). The library's takes
# showed the world the backs of both hands (his palms 60 to 75 degrees behind straight at the thigh; people at rest 10 to 40) and stood on both legs alike. People's numbers, from photographs and three performers: docs/research/V34.0-BODIES.md
# HIS ELBOW FIRST (the second cut, his alone so far: a judge kept it 17 pairs to 5, and hers not yet; "the arm still flares outward from the elbow"): with the whole arm turned until the palm looked at the thigh, his elbow folded 26 degrees OUTWARD, and each degree of bend sent the wrist further out. The library's upper arm was right, its forearm too far
# turned: the upper arm folds 18 to 20 degrees inward now, as people's do, the forearm brings the palm (34 and 33 degrees, under sleeves; R20's 35 held), the elbow bent 12 to 16 on its true hinge: his wrists hang under his elbows (4.1 cm out of them before). No wrist and no finger bent (R17, R20, R35 to R37). No two sides alike, and the two of them not alike: he nearly even on his feet with his chest turned a little, she on her right leg
# HER SHOULDERS LET DOWN (they stood 2.7 cm under the neck's joint, a shrug; a grown woman's 5 to 6): of all of it what shows most. Upper arm 24 cm as the game draws her
node tools/shoulders.mjs assets/p55cheryl.glb assets/p55cheryl.glb --cm 24 "Idle_Calm=16,-5.6,-1" "Talk_Calm=16,-5.6,-1" "Quick_Walk=16,-5.6,-1"
node tools/carriage.mjs assets/p55cheryl.glb assets/p55cheryl.glb --cm 39 "Quick_Walk=palm=12,17;arms=7,-7,7.5,-7"
# HER ARMS AGAINST HER, HER WEIGHT SEEN (the third cut of her stand, 25 Dec 2026; a judge of the second: "her arms never rest against her: a gap from elbow to hand on both sides", "at 90 she tips over with no hip under it"). `hang` had her FOREARM a hair off her shirt's loose hem and left the hands 2 to 5 cm off
# her trousers; `rest` brings the hand itself, from the knuckles down, to the cloth beside it as somebody in front sees it, and keeps it there as she shifts. Both elbows fold 20 degrees inward, so the forearm hangs straight down from them. Her talk rocks a third as far
# THE SAME ARMS ON A STRAIGHT TRUNK (the fifth cut, the same day; the judge of the fourth, live in build 240: "her chest has slid over to her right and her belly sticks out, as if pregnant"): that hip stood 6 degrees up and her neck over the foot that bears her, so her back made an S: read on her shirt from in front, the chest's middle was 3 to 5 cm
# to one side of the waist's. 3.5 degrees now, the neck over the hips' middle, the chest's middle within 1.5 cm of the hips' all the way up, her shirt falling straight from the bust; the free foot 10 cm before the other
R="fold=20,20;elbow=16,18;palm=10,16;arms=6,-4,6,-4;rest=-0.2,-0.4,2"
node tools/carriage.mjs assets/p55cheryl.glb assets/p55cheryl.glb --cm 39 "Idle=weight=-1,3.5,2,14,14,6,22,-3" "Idle_Calm=on=Idle:0;tilt=1,0.6;turn=4;$R" "Talk_Calm=on=Idle:0;tilt=1,0.6;sway=5.1;turn=4;$R"
node tools/carriage.mjs assets/p55cheryl.glb assets/p55cheryl.glb --cm 39 "Shaken=legs=Idle:0;trunk=3;tilt=1,0.6;fold=20,20;elbow=22,20;palm=12,18;arms=6,-3,6,-3;rest=-0.2,-0.4,2"
# (the clerk's arms: clerk.sh)
node tools/carriage.mjs assets/p55zav.glb assets/p55zav.glb --cm 40 "Idle=weight=1,4.5,5.5,21,10,8,14,-4"
# HIS SHOULDERS OVER HIS CHEST FROM THE SIDE TOO (the judge of build 240, D 134.2 on a desktop, he in the foreground: "round-shouldered, the neck poked forward, the upper arm pushed back"): the shoulders R237 opened stood 3.2 cm behind the foot of his neck as he stands (2.3 more on the side his chest turns to), as he was modelled 0.9.
# Level with it now, as wide and as high as they were (37 cm from joint to joint, 36.2 before), and the arms hang straight down from them
node tools/shoulders.mjs assets/p55zav.glb assets/p55zav.glb --cm 24.1 "Idle_3=17.8,-7.0,0.6"
node tools/carriage.mjs assets/p55zav.glb assets/p55zav.glb --cm 40 "Idle_3=on=Idle:0;trunk=3;tilt=-1,-1.5;turn=-5;fold=18,20;elbow=16,12;palm=27,24;arms=8,0,7,0"
# (trunk=3 and the last -4, 25 Dec 2026: at A 163, seen from the side, he leaned back, "the head behind the feet": against the foot that bears him his hips stood 1 cm before it, his shoulders 4 and his head 1 behind; now 4 before, 1 before and 5 before, as people's)
# HIS WALK (25 Dec 2026, R246: "Zavier shoulders is still tight and compressed together while walking compared to when he is standing still"). Measured on his skin: the shoulders were as wide walking as standing (50 cm of coat, 36.7 from joint to joint, the same slope); his upper arms were not:
# 6 to 12 degrees out as he stands, 9 IN to 2 out as he walked, a forearm across his belly, the chest swung 15 degrees each way. And the library's Walking bends the leg it lands on 36 degrees (people 20) and leaves the other straight behind: both knees bent, "as if creeping". So his walk is
# the one in the game whose knees are people's (Quick_Walk, Meshy's, already hers: 8 16 22 15 9 18 38 55 54 41 degrees through the stride; people 4 18 20 12 7 16 39 63 55 25, Winter 1991), laid on his rig, its steps his pace's (1.26 m a second as made, the hurry 1.49), his own shoulders, his arms as
# wide as he stands, the chest 8 degrees each way. c_yfilm.js PACE55 and GAIT55 and c_cast.js `loops` hold its numbers. Again from the top it is made again from hers
T=$(mktemp -d); node tools/retarget.mjs assets/p55cheryl.glb assets/p55zav.glb $T/1.glb Quick_Walk same --align --hips
node tools/evenwalk.mjs $T/1.glb Quick_Walk $T/2.glb Walk_Even period=1 reach=0.88 sway=0.8
node tools/evenwalk.mjs $T/2.glb Quick_Walk $T/3.glb Walk_Hurry period=1 reach=1.03 sway=0.8 drop=Quick_Walk
node tools/shoulders.mjs $T/3.glb $T/4.glb --cm 24.1 "Walk_Even=17.6,-7.0,-1.8" "Walk_Hurry=17.6,-7.0,-1.8"
node tools/carriage.mjs $T/4.glb assets/p55zav.glb --cm 40 "Walk_Even=trunk=1;twist=9;fold=4,4;palm=22,24;arms=8,-5,7,-5" "Walk_Hurry=trunk=3;twist=9;fold=4,4;palm=22,24;arms=8,-5,7,-5"
rm -r $T
# HIS HIPS AS A MAN'S (R263, 25 Dec 2026: "Zavier's walking animations move his hips too much that he looks like he is catwalking"): that walk is hers, a woman's, and his hips tipped 14.1 degrees in all through a stride and turned 12.1; men's tip some 8 and women's 11 to 12, and turn 8 (tools/carriage.mjs says whose numbers). His feet stay where they were to a millimetre or two, his trunk and arms as they were held
node tools/carriage.mjs assets/p55zav.glb assets/p55zav.glb --cm 40 "Walk_Even=pelvis=6.5,8,4" "Walk_Hurry=pelvis=7,9,4"
# SHE WAITS UNEASY, NOT SHAKING (R263: "way too fidgety that she looks crazy, slow it down and ease it more"): last of hers, on her stand as all of the above leaves it
node tools/takesoft.mjs assets/p55cheryl.glb assets/p55cheryl.glb Shaken:0.933:4.467:0.45 Idle_Calm Shaken soft=0.22 size=0.8 share=0.85
# THE TAXI'S SEAT (25 Dec 2026; measured in the cabin itself, whose backrest leans 23.8 degrees): both sat up from it like people on a stool. Hers: hips to neck 10 degrees back, her shoulder blades 13 to 18 cm off the backrest, her trousers 1 to 5 cm OVER the cushion; his: 17, 11 to 15 off it, 3 to 6 cm in it, his neck bent back 40 to hold his
# head up. People in a car's seat that leans 23 degrees (Reed and Ebert 2018, UMTRI-2018-2, 24 of them): pelvis 53, low back 21, chest 6.5, neck 1, a C, hips to neck about 18. The pelvis cannot turn so far on a skirtless rig without opening the trousers: 36 and 34, the rest of the C over it, hips to neck 21 and 20; their backs 1.5 cm in the
# backrest, her trousers 2 in the cushion and his 5 (b_world.js CAB.seats, found by contact), and every lens of the taxi gone with their heads. Legs, arms and hands: Meshy's own
node tools/carriage.mjs assets/p55cheryl.glb assets/p55cheryl.glb --cm 39 "Chair_Sit_Idle_M=sit=36,16,9,5,2,8@10"
node tools/carriage.mjs assets/p55zav.glb assets/p55zav.glb --cm 40 "Chair_Sit_Idle_M=sit=34,15,10,8,0,8@10"
# LEFT TO THE LAST BIT AS THEY WERE, for a hand does something in each: Casual_Walk (the arm that pulls the case), Walk_Flee (her hand at door 916), Step_Back, the fall, both seated takes, the doze. Proved: node tools/sametakes.mjs <the file before> <the file now>
