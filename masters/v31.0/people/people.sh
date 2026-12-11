#!/bin/sh
# v31.0 (from masters/v30.0/people/people.sh) · Desmond, Pim and Auntie Lily, from their bodies and takes to the game's files:
#   BPY=<Blender's Python with xatlas> sh masters/v31.0/people/people.sh [name ...]
# Each: ONE skeleton (Meshy's rig, NO finger bones: FINGERS=0, 24 joints) and two skins (the plan's 4: a story person, the
# full model within 2.2 m, v26.5):
#   assets/p53<name>.glb    the NEAR body (Meshy's own remesh at 40,000 laid on the rig by tools/riglod.mjs: bodies.sh) with
#                           every take, Meshy's own on the person's own rig, played as they come (R35 to R37);
#   assets/p53<name>h.glb   the generator's own model on the rig, EVERY triangle, drawn within 2.2 m and in close shots; no
#                           takes of its own: bound at run time to the near body's bones by name.
# Nothing is thinned. Each level through tools/prepmonk.mjs: NOTHIN=1, REPAINT (the face three times its share, the head two
# on the near level and one on the full, the hands one and a half: v26.1), FINS, WSMOOTH=0, XSCALE=1000 (e5c1's switches).
# No code pass bends their hands or fingers (R45 to R55): the chapter sets `P.ht = null` for each.
# Each file is written BESIDE (src/people/out-*) and moved over assets/, so no hard link in dist/ or a snapshot changes.
# The takes (Meshy's library on each one's own rig: masters/v31.0/src/jobs.json; the walk the rig's own):
#   desmond  Walking; Idle_3, Listening_Gesture, Stand_and_Chat, Talk_with_Hands_Open, Chair_Sit_Idle_M (243, 47, 56, 313, 33)
#   pim      Walking; Idle_3, Stand_and_Chat, Talk_with_Right_Hand_Open (243, 56, 314)
#   lily     Walking; Idle_3, Stand_and_Chat, Talk_with_Right_Hand_Open, Sitting_Answering_Questions, Chair_Sit_Idle_M (243, 56, 314, 307, 33)
#   (R7, 10 Dec 2026: Sit_Still, Meshy's own text-to-motion laid on Desmond's and Lily's rigs, was measured and NOT kept:
#   it reclines about 35 degrees and holds the hands 4 to 11 cm inside the thighs; masters/v31.0/people/MOTIONS.txt)
# NEARONLY=1: the near body alone (only its takes changed; the full body has no takes of its own)
cd "$(dirname "$0")/../../.."
SRC=masters/v31.0/src/people
prep() { # prep <in> <out> <sheet px> <log>
  env NOTHIN=1 TEX=$3 NOMAP=1 CHARTFIX=1 FINS=1 WSMOOTH=0 XSCALE=1000 REPAINT=1 MENDOUT=${MENDOUT:-12} BPY=${BPY:?BPY is Blender\'s Python with xatlas} \
      FACE=${PFACE:-3} HEADK=${PHEADK:-2} HANDK=1.5 PAD=3 node tools/prepmonk.mjs $1 $2 1 >> $4 2>&1
}
# (R20, 11 Dec 2026: "the guy with glasses need to run faster not walk, he seems too chill": Meshy's two library runs on
#  Desmond's own rig, Run_02 and Run_03 (its ids 14 and 15: takes.sh desmond lib run 14,15), both kept, the one he runs in
#  chosen by measure in c_play.js RUN53)
more() { case $1 in desmond) echo "$SRC/takes-desmond-run.glb:Run_02,Run_03";; esac; }   # (R7: Sit_Still, ssit, laid and measured, NOT kept: MOTIONS.txt)
takes() { case $1 in
  desmond) echo "Idle_3,Listening_Gesture,Stand_and_Chat,Talk_with_Hands_Open,Chair_Sit_Idle_M";;
  pim) echo "Idle_3,Stand_and_Chat,Talk_with_Right_Hand_Open";;
  lily) echo "Idle_3,Stand_and_Chat,Talk_with_Right_Hand_Open,Sitting_Answering_Questions,Chair_Sit_Idle_M";; esac; }
for n in ${@:-desmond pim lily}; do
  log=$SRC/$n-people.log; : > $log
  node tools/mergetakes.mjs merge $SRC/body-$n-40000.glb $SRC/merged-$n.glb \
    "$SRC/takes-$n-walking.glb:Walking" "$SRC/takes-$n-lib.glb:$(takes $n)" $(more $n) >> $log 2>&1 || { echo "$n: merge failed (see $log)"; continue; }
  if prep $SRC/merged-$n.glb $SRC/out-p53$n.glb 2048 $log; then rm $SRC/merged-$n.glb; else echo "$n: prep failed (see $log)"; continue; fi
  if [ -z "$NEARONLY" ]; then PHEADK=${HHEADK:-1} prep $SRC/rigged-$n.glb $SRC/out-p53${n}h.glb 2048 $log || { echo "$n: full prep failed (see $log)"; continue; }; fi
  mv $SRC/out-p53$n.glb assets/p53$n.glb && { [ -n "$NEARONLY" ] || mv $SRC/out-p53${n}h.glb assets/p53${n}h.glb; }
  echo "$n -> assets/p53$n.glb ($(node tools/tricount.mjs --n assets/p53$n.glb)), assets/p53${n}h.glb ($(node tools/tricount.mjs --n assets/p53${n}h.glb))"
done
echo PEOPLE DONE
