#!/bin/sh
# v30.0 (from masters/v29.0/people/people.sh, its BUILD 10 line) · Darren, from his bodies and takes to the game's files:
#   BPY=<Blender's Python with xatlas> sh masters/v30.0/people/people.sh
# ONE skeleton (Meshy's rig, NO finger bones: FINGERS=0, 24 joints) and two skins (plan §4: a story person, his full model
# within 2.2 m, v26.5):
#   assets/p52darren.glb    the NEAR body (Meshy's own remesh at 40,000 laid on his rig by tools/riglod.mjs: bodies.sh) with
#                           every take, Meshy's own on his own rig, played as they come (R35 to R37), named for the chapter;
#   assets/p52darrenh.glb   the generator's own model on his rig, EVERY triangle, drawn within 2.2 m and in close shots; no
#                           takes of its own: bound at run time to the near body's bones by name (as e5c1's).
# Nothing is thinned. Each level through tools/prepmonk.mjs: NOTHIN=1, REPAINT (the face three times its share, the head two
# on the near level and one on the full, the hands one and a half: v26.1), FINS, WSMOOTH=0, XSCALE=1000 (e5c1's switches).
# No code pass bends his hands or fingers (R45 to R55): the chapter sets `P.ht = null` for him as e5c1 does for its two.
# Each file is written BESIDE (src/people/out-*) and moved over assets/, so no hard link in dist/ or a snapshot changes.
# The takes (people/MOTIONS.txt; their ids in masters/v30.0/src/jobs.json):
#   Idle         dstand, Meshy text-to-motion laid by Meshy (v29.0's mstand prompt)
#   Walking      his rig's own walk
#   Sit_Rest     dsit, text-to-motion: upright on a bench, hands flat on the thighs
#   Taken        dtake, text-to-motion: the taking-over (stills, shakes, head back, slumped)
#   Lie_Side     dlie, text-to-motion: on his right side on a bench, shivering
#   Sit_Up       dsitup, text-to-motion: wakes and sits up from lying
#   Sitting_Answering_Questions, Sit_Lie_Bed, Phone_Conversation: Meshy's library 307, 371, 312 on his rig
cd "$(dirname "$0")/../../.."
SRC=masters/v30.0/src/people
prep() { # prep <in> <out> <sheet px> <log>
  env NOTHIN=1 TEX=$3 NOMAP=1 CHARTFIX=1 FINS=1 WSMOOTH=0 XSCALE=1000 REPAINT=1 MENDOUT=${MENDOUT:-12} BPY=${BPY:?BPY is Blender\'s Python with xatlas} \
      FACE=${PFACE:-3} HEADK=${PHEADK:-2} HANDK=1.5 PAD=3 node tools/prepmonk.mjs $1 $2 1 >> $4 2>&1
}
n=darren; log=$SRC/$n-people.log; : > $log
node tools/mergetakes.mjs merge $SRC/body-$n-40000.glb $SRC/merged-$n.glb \
  $SRC/takes-$n-dstand.glb:Idle $SRC/takes-$n-walking.glb:Walking $SRC/takes-$n-dsit.glb:Sit_Rest \
  $SRC/takes-$n-dtake.glb:Taken $SRC/takes-$n-dlie.glb:Lie_Side $SRC/takes-$n-dsitup.glb:Sit_Up \
  $SRC/takes-$n-lib.glb:Sitting_Answering_Questions,Sit_Lie_Bed,Phone_Conversation >> $log 2>&1 || { echo "merge failed (see $log)"; exit 1; }
if prep $SRC/merged-$n.glb $SRC/out-p52$n.glb 2048 $log; then rm $SRC/merged-$n.glb; else echo "prep failed (see $log)"; exit 1; fi
PHEADK=${HHEADK:-1} prep $SRC/rigged-$n.glb $SRC/out-p52${n}h.glb 2048 $log || { echo "full prep failed (see $log)"; exit 1; }
mv $SRC/out-p52$n.glb assets/p52$n.glb && mv $SRC/out-p52${n}h.glb assets/p52${n}h.glb
echo "$n -> assets/p52$n.glb ($(node tools/tricount.mjs --n assets/p52$n.glb)), assets/p52${n}h.glb ($(node tools/tricount.mjs --n assets/p52${n}h.glb))"
echo PEOPLE DONE
