#!/bin/sh
# v33.0 (from masters/v32.0/people/people.sh) · Cheryl, from her bodies and takes to the game's files:
#   BPY=<Blender's Python with xatlas> sh masters/v33.0/people/people.sh [lab|cast]
# ONE skeleton (Meshy's rig, NO finger bones: FINGERS=0) and two skins (a story person, the full model within 2.2 m, v26.5):
#   assets/p55cheryl.glb    the NEAR body (Meshy's own remesh at 40,000 laid on the rig by tools/riglod.mjs: bodies.sh)
#                           with her takes, Meshy's own on her own rig, played as they come (R35 to R37 of e5c1);
#   assets/p55cherylh.glb   the generator's own model on the rig, EVERY triangle, drawn within 2.2 m and in close shots;
#                           no takes of its own: bound at run time to the near body's bones by name.
# `lab` lays EVERY candidate take on the near body (masters/v33.0/people/takes.sh: 21), to be measured on her own skin
# before any is cast (the tracker's CP3.3: arms against her body, the stands' arm hang, the head's turn, the walk's pace,
# a seated hand flat by R20); `cast` lays only the picked ones (people/RECORD.md). Nothing is thinned. Each level through
# tools/prepmonk.mjs: NOTHIN=1, REPAINT (the face three times its share, the head two on the near level and one on the
# full, the hands one and a half: v26.1), FINS, WSMOOTH=0, XSCALE=1000. No code pass bends her hands or fingers (R45 to
# R55): the chapter sets `P.ht = null`. Each file is written BESIDE (src/people/out-*) and moved over assets/.
# WHAT THIS RECIPE DOES NOT KNOW, AND WIPES (24 Dec 2026): the files the game ships have been worked on since. So after it, in this order, or git's own copy goes back:
#   the near body's takes laid on it later (Sit_and_Doze_Off, Chair_Sit_Idle_M, Shot_and_Slow_Fall_Backward, Idle, the calm pair, Casual_Walk, the even Quick_Walk, Walk_Hurry):
#     git show HEAD:assets/p55cheryl.glb > <old.glb>; node tools/face/takesfrom.mjs <the new near body> <old.glb> <out.glb>, and <out.glb> goes into assets/; then calm.sh, then walks.sh
#   the full body's whole face (eyes, lids, lashes, mouth, 73 movements): faces.sh, then masters/v34.0/faces/rig/heads.sh. Without them p55cherylh.glb is a woman with a painted face
#   then, on both files, tailor.sh: her shirt's and her trousers' cloth held by the right bones. Without it the shirt has a bite out of its side wherever she sits
#   and last of all, on both and on Zavier's near one, borders.sh: the hem of her hair and the ears painted as what they are. Without it her collar's stripes run through her hair from behind
cd "$(dirname "$0")/../../.."
SRC=masters/v33.0/src/people
n=p55cheryl; log=$SRC/$n-people.log; : > $log
# HER PAINT MENDED (the face gate's mends, people/RECORD.md): both bodies' sheets through tools/paintmend.py by the boxes of
# people/mend-cheryl.json, found on each sheet by tools/probes/uvpass.mjs, put back by tools/sheetio.mjs (mended-*.glb);
# the bodies below are the mended ones where they are made, else the generator's own
NEAR=$SRC/body-$n-40000.glb; FULL=$SRC/rigged-$n.glb
[ -f $SRC/mended-body-$n-40000.glb ] && NEAR=$SRC/mended-body-$n-40000.glb
[ -f $SRC/mended-rigged-$n.glb ] && FULL=$SRC/mended-rigged-$n.glb
prep() { # prep <in> <out> <sheet px> <log>
  env NOTHIN=1 TEX=$3 NOMAP=1 CHARTFIX=1 FINS=1 WSMOOTH=0 XSCALE=1000 REPAINT=1 MENDOUT=${MENDOUT:-12} BPY=${BPY:?BPY is Blender\'s Python with xatlas} \
      FACE=${PFACE:-3} HEADK=${PHEADK:-2} HANDK=1.5 PAD=3 node tools/prepmonk.mjs $1 $2 1 >> $4 2>&1
}
case ${1:-lab} in
  lab) T="$SRC/take-$n-walking.glb:Walking $SRC/take-$n-walk.glb:Walking_Woman,Quick_Walk,Casual_Walk $SRC/take-$n-stand.glb:Idle,Idle_02,Idle_03,Idle_3,Idle_9
          $SRC/take-$n-talk.glb:Listening_Gesture,Talk_with_Hands_Open,Talk_with_Left_Hand_on_Hip
          $SRC/take-$n-react.glb:Step_Back,Stumble_Walk,sliding_stumble,SideLying_Reach_Help,Stand_Up1,Catching_Breath
          $SRC/take-$n-sit.glb:Chair_Sit_Idle_F,Sit_Cross_Legged_on_Floor $SRC/take-$n-phone.glb:Phone_Conversation
          $SRC/take-$n-asleep.glb:Asleep_Chair $SRC/take-$n-cry.glb:Cry_Seated $SRC/take-$n-tremble.glb:Tremble";;
  cast) T="${CAST:?CAST is the picked takes, as lab's list}";;
esac
node tools/mergetakes.mjs merge $NEAR $SRC/merged-$n.glb $T >> $log 2>&1 || { echo "$n: merge failed (see $log)"; exit 1; }
if prep $SRC/merged-$n.glb $SRC/out-$n.glb 2048 $log; then rm $SRC/merged-$n.glb; else echo "$n: prep failed (see $log)"; exit 1; fi
if [ -z "$NEARONLY" ]; then PHEADK=1 prep $FULL $SRC/out-${n}h.glb 2048 $log || { echo "$n: full prep failed (see $log)"; exit 1; }; fi
mv $SRC/out-$n.glb assets/$n.glb && { [ -n "$NEARONLY" ] || mv $SRC/out-${n}h.glb assets/${n}h.glb; }
echo "$n -> assets/$n.glb ($(node tools/tricount.mjs --n assets/$n.glb))$( [ -z "$NEARONLY" ] && echo ", assets/${n}h.glb ($(node tools/tricount.mjs --n assets/${n}h.glb))")"
echo PEOPLE DONE
