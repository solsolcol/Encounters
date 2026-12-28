#!/bin/bash
# masters/v32.0/people/moves.sh · HOW EACH OF THE NINE GOES, AND WHO SITS (28 Dec 2026, Chad's R291 and R295: seen from outside they walked, hurried and stood as one person; R270 to R273: how a person walks is somebody's own, recorded, never a take bent by code; docs/V35.0-E5C4.md 8).
#   bash masters/v32.0/people/moves.sh [<folder with the nine p54*.glb>=assets] [<out folder>=the same] [<folder for the recordings>=masters/v32.0/src/cmu]
# ADDS takes, changes none: Walk_Own to all nine, Hurry_Own to eight (Ryan sprints on his rig's own run), Stand_L and Stand_R to five whose hands were in their pockets or in their dress, Sit_Road to Uncle Benny, Sit_Stool and Sit_Say to him and to Auntie Rose. Run it LAST on these files, after whoever changes a body (arms, knees, cloth, a face): it drops its own takes and lays them again, so it may be run any number of times.
# THE RECORDINGS: the CMU library of recorded people (free to use, credited in the game: credits.cmu), as BVH from github.com/una-dinosauria/cmu-mocap; each checked against the sha1 it had when it was chosen. Not kept in the repository (.gitignore: masters/*/src/cmu/).
# TOOLS=<folder>: where manwalk, retarget, groundsit and seatlay stand beside their packages (@gltf-transform/core, functions, extensions, meshoptimizer, three), if the project's own folder has not got them.
# The numbers of GOES54 (c_ygait.js: the ground a stride covers) are read off these takes on these bodies; a new arm or a new cloth changes nothing there, longer or shorter LEGS do.
set -e; cd "$(dirname "$0")/../../.."; IN=${1:-assets}; OUT=${2:-$IN}; REC=${3:-masters/v32.0/src/cmu}; mkdir -p "$OUT" "$REC"; T=${TOOLS:-tools}; W=$(mktemp -d); U=https://raw.githubusercontent.com/una-dinosauria/cmu-mocap/master/data
get() { local s=$(printf %03d $((10#${1%%_*}))); [ -s "$REC/$1.bvh" ] || curl -sSfL --retry 4 -o "$REC/$1.bvh" "$U/$s/$1.bvh"; echo "$2  $REC/$1.bvh" | sha1sum -c --quiet - || { echo "moves: the recording $1 is not the one chosen"; exit 1; }; }
get 02_03 971febce4066f761b87447c0d9f90a776f8a4b91; get 07_04 8c102bd077ac05b1daa1976d425ef23eb5acc957; get 104_06 400f89bf72433119d1f8186144f5fae882b403ca; get 104_19 072c3a431568cd74713cf3c194089c0227e43d55; get 113_07 9484b6113ff14ca28f3dbe55cc09c52c014f76f8; get 113_25 c961179be53ed3bf126b35102f9845d498813514; get 140_04 9cad01546c958292e3b5aefa5f63fbeff26ad137; get 143_32 03521cadd5b0ace87bd5f6b2d0419232059062de; get 16_15 1cffc3f2793490cb66dbb04ae237136d2c31215e; get 16_36 faba3bb79daaddbc634f6bd7569e0b06ae31de20; get 35_01 b894a3f60e9af8c9472d3e453fa2324bd0a6f5fd; get 35_18 33ccd883be4e3f619b96137c4e8988ae8f538a8c; get 45_01 fbb70c3fadb3dc48b9073bfc0280d3503aba6418; get 55_04 8c4051330e0b96f7b7f04022330c5a1d8de2384b; get 69_01 cf5d93018aa7905cb7faa677a7f81f6716b23243; get 81_03 5a6999e6f0406045fa6ef3886acbba3390571b61; get 93_07 0bd23d672232479c4aa304ded0d3e3de5eb90498
# who | its own standing moment | whose walk | how it is laid (tools/manwalk.mjs)            (at the pace the road is gone: 1.2 to 1.35 metres a second)
WALKS='
ryan    Idle_4@1                       16_15  own=1 foot=left beat=1.85 reach=1.14 out=8 lean=3 head=0.4 swing=0.95
jason   Long_Breathe_and_Look_Around@1 104_19 own=1 foot=left cut=1.6-5.6 beat=1.88 reach=1.03 out=14 lean=1 head=0.6 wide=3
lily    Idle_3@1                       45_01  own=1 foot=left beat=2.18 reach=1.14 swing=1 out=13 lean=2 head=0.6 wide=2
desmond Idle_3@1                       35_01  own=1 foot=left beat=2.05 reach=1.06 out=10 lean=5 head=0.5 wide=3
benny   Idle_3@1                       07_04  own=1 foot=left beat=2.02 reach=1.0 swing=0.75 out=15 lean=0 head=0.6 wide=6
rose    Idle_3@1                       69_01  own=1 foot=left beat=2.22 reach=1.10 swing=1 out=12 lean=4 head=0.5 wide=4 glide=0.1
meiling Idle_3@1                       81_03  own=1 foot=left cut=1.6-5.0 beat=2.03 reach=1.08 swing=1.0 out=8 lean=2 head=0.6
ravi    Idle_3@1                       55_04  own=1 foot=left beat=1.92 reach=1.08 out=11 lean=2 head=0.6 wide=2
mala    Walking@0.5                    113_25 own=1 foot=left beat=2.05 reach=1.05 out=10 lean=3 head=0.6 knee=32'
HURRIES='
rose    Idle_3@1                       113_07 own=1 foot=left cut=0.9-4.8 strides=3 beat=2.55 out=14 head=0.7 wide=4 glide=0.07
lily    Idle_3@1                       143_32 own=1 foot=left strides=3 beat=2.90 out=15 lean=6 head=0.7 wide=2
benny   Idle_3@1                       93_07  own=1 foot=left strides=3 beat=2.70 out=17 lean=5 head=0.7 wide=6 swing=0.7 reach=0.9
meiling Idle_3@1                       104_06 own=1 foot=left first=0 cut=0.9-2.8 strides=3 beat=2.75 out=14 lean=8 head=0.6 reach=0.8 glide=0.07
desmond Idle_3@1                       16_36  own=1 foot=left strides=3 beat=2.65 out=14 lean=7 head=0.6 wide=3
jason   Long_Breathe_and_Look_Around@1 35_18  own=1 foot=left strides=3 beat=2.70 out=16 lean=7 head=0.6 wide=3
ravi    Idle_3@1                       02_03  own=1 foot=left strides=3 beat=2.75 out=13 lean=7 head=0.6 wide=2
mala    Walking@0.5                    143_32 own=1 foot=left strides=3 beat=2.80 out=12 lean=6 head=0.7 knee=30'
# (manwalk.mjs says its last line after the file is written, and may fail in saying it: the file is what counts, and that it holds the take)
lay() { local n=$1 ref=$2 b=$3 tk=$4 fps=$5; shift 5; node $T/manwalk.mjs "$REC/$b.bvh" "$W/$n.glb" "$W/$n.t.glb" $tk ref=$ref fps=$fps strides=4 "$@" > "$W/$n.$tk.txt" 2>&1 || true; [ -s "$W/$n.t.glb" ] && grep -aq "$tk" "$W/$n.t.glb" || { echo "moves: $tk did not come out on $n"; tail -2 "$W/$n.$tk.txt"; exit 1; }; mv "$W/$n.t.glb" "$W/$n.glb"; echo "  $n $tk: $b"; }
for n in ryan jason lily desmond benny rose meiling ravi mala; do cp "$IN/p54$n.glb" "$W/$n.glb"; done
while read -r n ref b opt; do if [ -n "$n" ]; then lay $n $ref $b Walk_Own 30 $opt < /dev/null; fi; done <<< "$WALKS"
while read -r n ref b opt; do if [ -n "$n" ]; then lay $n $ref $b Hurry_Own 30 $opt < /dev/null; fi; done <<< "$HURRIES"
# HOW FIVE OF THEM STAND: their rest (Meshy's Hands_Pockets; Mala's and Ravi's Idle_3) has the hands inside the body from every side but the front. A stand on the body's own posture instead, the small life of Idle_3 on it (manwalk.mjs @, as the finale's Zavier stands), once on the left leg and once on the right: both hands hang in sight, 0.5 to 5 cm off the body
STANDS='
desmond feet=21 toe=13 ahead=5 shift=2.2 knee=3,14 out=11 fro=-1 bend=15
benny   feet=25 toe=17 ahead=4 shift=2.0 knee=3,11 out=17 fro=2 bend=19
meiling feet=15 toe=9 ahead=5 shift=2.4 knee=3,15 out=10 fro=-1 bend=16
ravi    feet=20 toe=12 ahead=5 shift=2.2 knee=3,13 out=12 fro=-1 bend=16
mala    feet=14 toe=9 ahead=3 shift=2.0 knee=3,8 out=15 fro=1 bend=17'
stand() { local n=$1 tk=$2 b=$3; shift 3; node $T/manwalk.mjs @Idle_3 "$W/$n.glb" "$W/$n.t.glb" $tk ref=Idle_3@1 fps=12 life=0.7 bear=$b "$@" > "$W/$n.$tk.txt" 2>&1 || true; [ -s "$W/$n.t.glb" ] || { echo "moves: $tk did not come out on $n"; exit 1; }; mv "$W/$n.t.glb" "$W/$n.glb"; echo "  $n $tk"; }
while read -r n opt; do if [ -n "$n" ]; then stand $n Stand_L 1 $opt < /dev/null; stand $n Stand_R -1 $opt < /dev/null; fi; done <<< "$STANDS"
# UNCLE BENNY ON THE ROAD (ending D): a man who has been down and is getting his breath, at 4.75 s of 140_04; both hands and both feet on the ground (tools/groundsit.mjs)
node $T/groundsit.mjs "$REC/140_04.bvh" 4.75 "$W/benny.glb" "$W/benny.t.glb" Sit_Road flat=1 lean=9 spread=-5; mv "$W/benny.t.glb" "$W/benny.glb"
# THE TWO WHO STILL SIT AT THE TABLE (the opening): Pong's upright sitting (episode 4) and the library's seated talk (Marcus, episode 5 chapter 1): both the game's already (R16, R17); laid on these two bodies in world space and set on a stool of 44.5 cm (tools/seatlay.mjs), where the hands lie flat on their thighs as the take has them. Uncle Benny's seat stands on it, Auntie Rose's gives by 2.5 cm
for n in benny rose; do P=0; if [ $n = rose ]; then P=2.5; fi
  node $T/retarget.mjs assets/e4pong.glb "$W/$n.glb" "$W/$n.a.glb" Sit_Upright meshy --align --hips > /dev/null; node $T/retarget.mjs assets/p51marcus.glb "$W/$n.a.glb" "$W/$n.b.glb" Sitting_Answering_Questions same --align --hips > /dev/null
  L=$(node $T/seatlay.mjs "$W/$n.b.glb" "$W/$n.a.glb" Sit_Upright Sit_Stool seat=0.445 press=$P drop=Sit_Upright); echo "$L" | head -1 | cut -c1-230; F=$(echo "$L" | sed -n 's/.*feet=//p')
  L=$(node $T/seatlay.mjs "$W/$n.a.glb" "$W/$n.b.glb" Sitting_Answering_Questions Sit_Talk seat=0.445 press=$P feet=$F drop=Sitting_Answering_Questions); echo "$L" | head -1 | cut -c1-90
  # (while they speak: one arm of that talk alone, the other hand stays on its thigh; brought up beside the body, over the table from above, and back: nothing in the board, whose edge is 32.5 cm before the seat's middle: tools/onearm.mjs)
  if [ $n = benny ]; then A="way=0:6.4,1.7:8.3,3.4:6.4 rise=0.7 fall=0.8"; else A="way=0:6.4,1.0:7.6,2.05:6.4 rise=0.65 fall=0.75"; fi
  L=$(node $T/onearm.mjs "$W/$n.b.glb" "$W/$n.glb" Sit_Stool Sit_Talk Sit_Say $A board=0.325,0.7375,0.7725 drop=Sit_Talk); echo "  $n $(echo "$L" | head -1 | cut -c1-200)"; done
# (nothing is handed over that has not got all of it)
for q in ryan:Walk_Own jason:Hurry_Own lily:Hurry_Own desmond:Hurry_Own benny:Hurry_Own benny:Sit_Road benny:Sit_Stool benny:Sit_Say rose:Hurry_Own rose:Sit_Stool rose:Sit_Say meiling:Hurry_Own ravi:Hurry_Own mala:Hurry_Own mala:Walk_Own desmond:Stand_L desmond:Stand_R benny:Stand_R meiling:Stand_R ravi:Stand_R mala:Stand_R; do grep -aq "\"${q#*:}\"" "$W/${q%%:*}.glb" || { echo "moves: ${q%%:*} has no ${q#*:}"; exit 1; }; done
for n in ryan jason lily desmond benny rose meiling ravi mala; do [ -s "$W/$n.glb" ] && rm -f "$OUT/p54$n.glb" && cp "$W/$n.glb" "$OUT/p54$n.glb"; done; ls -l "$OUT"/p54{ryan,jason,lily,desmond,benny,rose,meiling,ravi,mala}.glb | awk '{print $5, $9}'; rm -rf "${W:?}"
