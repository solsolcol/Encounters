#!/bin/bash
# HIS BUILD, HIS STAND, HIS WALK AND HIS TURNS (R270 to R273, 25 Dec 2026). After calm.sh and after his heads are made (tools/face, masters/v34.0/faces/rig): the last thing done to his files.
#   "Zavier's walking animation is still robotic, stiff, and his hips still sway too much like he is catwalking, and his shoulders is not set apart enough"; "when zavier is standing still, he stands bent as though his butt is poking out";
#   "why is his hips so wide, larger than his chest? ... It looks like a female body"; "he rotates in place to face the mirror but that animation of him rotating is so stiff awkward and robotic"
# WHAT WAS WRONG, MEASURED: his hips went 3.0 cm aside from under his shoulders at every step (real men 0.7 to 1.5: tools/walkread.mjs, `jut`): the walk was Cheryl's, bent by code five times (calm.sh). He stood leaning forward out of his hips, his seat 10 cm behind his back, on the legs of another take. His shoulders were 1.22 times
# his hips (men in clothes 1.42, women 1.25: tools/breadths.mjs). His turns were his walk at a third of its strength while the body went round like a turntable.
# WHOSE MOTION: the CMU Graphics Lab's library of recorded people (mocap.cs.cmu.edu, "free for use in research and commercial projects worldwide"; made with funding from NSF EIA-0196217), as Bruce Hahne turned it into BVH, fetched from github.com/una-dinosauria/cmu-mocap. 43_01 a man's walk, 69_17 a man turning where he stands. Credited in the game
#   bash masters/v33.0/people/man.sh <a folder for the recordings> [<the folder his files as they were are in: assets>]
set -e; cd "$(dirname "$0")/../../.."; D=${1:?a folder}; A=${2:-assets}; mkdir -p "$D"
get() { [ -s "$D/$2.bvh" ] || curl -sSf -m 60 -L -o "$D/$2.bvh" "https://raw.githubusercontent.com/una-dinosauria/cmu-mocap/master/data/$1/$2.bvh"; echo "$3  $D/$2.bvh" | sha1sum -c - > /dev/null; }
get 043 43_01 2d7c03ab7d7e289f69e509c0c6ddab79c0427142; get 069 69_17 f5fbea13ea47fd303d557d3a937f74d190665744
T=$(mktemp -d -p "$D")
# his build: both bodies and the bag he wears, the same point of space to the same place in all three (his close body's face and teeth to the last bit as they were)
node tools/manshape.mjs $A/p55zav.glb $T/0.glb; node tools/manshape.mjs $A/p55zavh.glb $T/h.glb raw=1; node tools/manshape.mjs $A/w55worn.glb $T/w.glb bones=0 rest=$A/p55zav.glb
# his stand: his own small life (Idle_3) on the body as it was modelled, upright, his feet planted; his shoulders 6 mm higher than modelled and a little back
node tools/manwalk.mjs @Idle_3 $T/0.glb $T/1.glb Rest arch=17.6,-6.4,1.2
# and one picture of him with his arms drawn in, for the gap between the open door of 1203 and the wardrobe (c_yfilm.js hold55): half a metre, and his arms hang free now
node tools/manwalk.mjs @Idle_3 $T/1.glb $T/1b.glb Arms_In still=1 out=3 bend=20 fro=0 arch=17.6,-6.4,1.2; mv $T/1b.glb $T/1.glb
# his walk and his hurry (sixty pictures a second: at thirty his hand, which swings wide now, trembled between them, tools/filmcheck `buzz`; his arms 10.5 degrees out: at 12 he could not go in at 1203 between the open door and the wardrobe without touching one of them)
node tools/manwalk.mjs "$D/43_01.bvh" $T/1.glb $T/2.glb Walk_Even fps=60 own=2 foot=right beat=1.9 wide=3 out=10.5 arch=17.6,-6.4,1.2 lean=4
node tools/manwalk.mjs "$D/43_01.bvh" $T/2.glb $T/3.glb Walk_Hurry fps=60 own=2 foot=right beat=2.1 reach=1.05 fold=1.15 wide=3 out=10.5 arch=17.6,-6.4,1.2 lean=6
# his turns where he stands, one for each angle the films ask of him (c_yfilm.js TURN55 holds the numbers the last line prints)
node tools/manturn.mjs "$D/69_17.bvh" $T/3.glb $T/4.glb fps=60 Turn_132=132:2.1 Turn_157=157:2.3 Turn_123=123:2.0 Turn_70=70:1.3 Turn_88R=-88:1.45 Turn_29R=-28.6:0.9
# his fringe (R275, R277, R278): every lock the colour of the rest of his hair to its own tip (their ends were painted as his forehead), and their shade on his skin with their own edge, in the paint of both his bodies. PY: a python with numpy, scipy and OpenCV
for b in 4 h; do ${PY:-python3} tools/face/locktips.py $T/$b.glb $T/$b.p.glb; ${PY:-python3} tools/face/lonemarks.py $T/$b.p.glb $T/$b.glb --mouth; ${PY:-python3} tools/face/sidelocks.py $T/$b.glb $T/$b.p.glb; mv $T/$b.p.glb $T/$b.glb; done      # (and the two locks beside each ear, hair to their tips: 26 Dec 2026)
for f in "4 p55zav" "h p55zavh" "w w55worn"; do set -- $f; cp $T/$1.glb assets/.tmp.$2.glb; mv assets/.tmp.$2.glb assets/$2.glb; done; rm -r "$T"
# then: the light on him traced again (sh tools/light/shade.sh e5c5 <a folder>), the cuts (assemble.py does them), and c_yfilm.js PACE55 and GAIT55 set by what the walks printed
