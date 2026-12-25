#!/bin/bash
# HER WALK, HER FRIGHTENED HURRY AND HER TURNS (25 Dec 2026, R268 "Are you sure this chapter is completely done?": she walked stiffly in the lobby's wide picture). After calm.sh: the last thing done to her light body's file, which holds the takes of both her bodies.
# WHAT WAS WRONG, MEASURED (tools/walkread.mjs): Meshy's Quick_Walk swung her shoulders 41 degrees at every step (people's 10 to 20), her hips 5.5 cm aside from under them, her arms straight, twelve degrees at the elbow, held off her sides.
# WHOSE MOTION: a woman's own, recorded from a stand to a stand (CMU 113_25, "Walk"; the same library as his: man.sh, credited in the game); only the steady part of it (cut), or its setting off and its stopping leak into every step. Her head stays calm (that woman looked about her as she went: head=0.25)
#   bash masters/v33.0/people/woman.sh <a folder for the recording> [<the folder her file as it was is in: assets>]
set -e; cd "$(dirname "$0")/../../.."; D=${1:?a folder}; A=${2:-assets}; mkdir -p "$D"; [ -s "$D/113_25.bvh" ] || curl -sSf -m 60 -L -o "$D/113_25.bvh" https://raw.githubusercontent.com/una-dinosauria/cmu-mocap/master/data/113/113_25.bvh
echo "c961179be53ed3bf126b35102f9845d498813514  $D/113_25.bvh" | sha1sum -c - > /dev/null; [ -s "$D/69_17.bvh" ] || curl -sSf -m 60 -L -o "$D/69_17.bvh" https://raw.githubusercontent.com/una-dinosauria/cmu-mocap/master/data/069/69_17.bvh; echo "f5fbea13ea47fd303d557d3a937f74d190665744  $D/69_17.bvh" | sha1sum -c - > /dev/null; T=$(mktemp -d -p "$D"); W="$D/113_25.bvh"; B="fps=60 cut=1.0-3.8 own=1 foot=right knee=14 ref=Idle_Calm@1 head=0.25 arch=16,-5.6,1"
node tools/manwalk.mjs "$W" $A/p55cheryl.glb $T/1.glb Walk_Even $B beat=1.85 out=9 wide=3 lean=5 swing=1.5 drop=Quick_Walk
# a frightened walk is quick and short, its elbows bent, every swing small (the sources: tools/fleewalk.mjs)
node tools/manwalk.mjs "$W" $T/1.glb $T/2.glb Walk_Flee $B beat=2.45 reach=1.1 fold=1.9 out=11 wide=2.5 lean=14 swing=1.7
# her turns where she stands, a person's own as his are (69_17: man.sh), one for each angle the films ask of her, on the stand the chapter makes for her (c_cast.js `mix`: written in for the tool, taken out again); c_yfilm.js TURN55 holds the numbers the line prints
node tools/mixtake.mjs $T/2.glb $T/3.glb Rest=Idle_Calm/Idle@0; node tools/manturn.mjs "$D/69_17.bvh" $T/3.glb $T/4.glb fps=60 rest=Rest@0 Turn_83=83.1:1.2 Turn_45R=-44.8:0.95 Turn_162R=-161.7:2.1 Turn_178=178.2:2.3; node tools/mixtake.mjs $T/4.glb $T/5.glb drop=Rest
# her two trouser legs, made as one down to mid thigh (R276: "And you dont see the fucking problem with cheryl's walk?"), cut apart in both her bodies, a plain place of each one's own cloth on their inner sides
node tools/legcut.mjs $T/5.glb $T/6.glb uv=0.29718,0.57436; node tools/legcut.mjs $A/p55cherylh.glb $T/h.glb uv=0.25985,0.48397; # her hair line and her parting (R275): the grey the generator mixed there made the skin's own colour, and the hair's shade on her forehead along the line itself. PY: a python with numpy, scipy and OpenCV
for b in 6 h; do ${PY:-python3} tools/face/locktips.py $T/$b.glb $T/$b.p.glb --tips 0 --shade 0.32; mv $T/$b.p.glb $T/$b.glb; done
cp $T/h.glb assets/.tmp.p55cherylh.glb; mv assets/.tmp.p55cherylh.glb assets/p55cherylh.glb
cp $T/6.glb assets/.tmp.p55cheryl.glb; mv assets/.tmp.p55cheryl.glb assets/p55cheryl.glb; rm -r "$T"
# then: the light on her traced again (sh tools/light/shade.sh e5c5 <a folder>), and c_yfilm.js PACE55 and GAIT55 set by what the walks printed
