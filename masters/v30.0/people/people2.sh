#!/bin/sh
# v30.0 · DARREN'S SECOND BODY (R12, 4 Dec 2026: "Redo from clean picture"; made from refs/darren-a2h.png, its whole picture
# checked against the clean original before Meshy) to the game's files, under the same keys as the first (people.sh's
# first run, kept in src/people/first/), with his HAIR SMOOTHED first (people/hairsmooth.mjs MODE=shell KEEPTOP=0.05 PAINT=1 PAINTRING=0 RINGS=2, R18, on
# body-darren2-40000.glb and rigged-darren2.glb, into hair-darren2-40000.glb and hair-rigged-darren2.glb). Made from people.sh:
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
#   Taken2       dtake2, text-to-motion (5 Dec 2026, R30: Taken's hands went into his thighs as he sat taken): rigid, the arms
#                dropped limp beside the bench, the head a little back, trembling (13 Meshy: the clip 10, laid 3; prep repeats byte for
#                byte, so the near body's paint and the rolled-up eyes' sheet are unchanged: checked on a scratch run, 5 Dec)
#   Lie_Side     dlie, text-to-motion: on his right side on a bench, shivering
#   Sit_Up       dsitup, text-to-motion: wakes and sits up from lying
#   Sitting_Answering_Questions, Sit_and_Doze_Off, Chair_Sit_Idle_M: Meshy's library 307, 268, 33 on his rig
#   Wake_Up_and_Look_Up, Sleep_Normally: Meshy's library 271, 267 (4 Dec: Lie_Side lay him 15 degrees head-down, his head off
#   the bench's end; Wake_Up_and_Look_Up lies flat on his back, hands flat at his sides, then lifts his head: lying and coming round)
#   sleep (269, in the same file as 267 and 271), Cough_While_Sleeping, Groan_Holding_Stomach_in_Sleep: Meshy's library 264, 265
#   (4 Dec, R20: Sleep_Normally's hands held 10 to 15 cm over his chest on his body; the lying takes with the hands lower, measured
#   on the bench before one is cast; 269 was bought a second time in lie3 by mistake, 3 credits, and is taken from lie2)
cd "$(dirname "$0")/../../.."
SRC=masters/v30.0/src/people
prep() { # prep <in> <out> <sheet px> <log>
  env NOTHIN=1 TEX=$3 NOMAP=1 CHARTFIX=1 FINS=1 WSMOOTH=0 XSCALE=1000 REPAINT=1 MENDOUT=${MENDOUT:-12} BPY=${BPY:?BPY is Blender\'s Python with xatlas} \
      FACE=${PFACE:-3} HEADK=${PHEADK:-2} HANDK=1.5 PAD=3 node tools/prepmonk.mjs $1 $2 1 >> $4 2>&1
}
n=darren2; k=darren; log=$SRC/$n-people.log; : > $log
node tools/mergetakes.mjs merge $SRC/hair-$n-40000.glb $SRC/merged-$n.glb \
  $SRC/takes-$n-dstand.glb:Idle $SRC/takes-$n-walking.glb:Walking $SRC/takes-$n-dsit2.glb:Sit_Rest \
  $SRC/takes-$n-dtake.glb:Taken $SRC/takes-$n-dlie.glb:Lie_Side $SRC/takes-$n-dsitup2.glb:Sit_Up \
  $SRC/take-$n-lib.glb:Sitting_Answering_Questions,Sit_and_Doze_Off,Chair_Sit_Idle_M \
  $SRC/take-$n-lie2.glb:-,Sleep_Normally,Wake_Up_and_Look_Up,sleep \
  $SRC/take-$n-lie3.glb:Cough_While_Sleeping,Groan_Holding_Stomach_in_Sleep,- \
  $SRC/takes-$n-dtake2.glb:Taken2 >> $log 2>&1 || { echo "merge failed (see $log)"; exit 1; }
if prep $SRC/merged-$n.glb $SRC/out-p52$n.glb 2048 $log; then rm $SRC/merged-$n.glb; else echo "prep failed (see $log)"; exit 1; fi
# (NEARONLY=1: the near body alone, when only its takes changed; the full body has no takes of its own)
if [ -z "$NEARONLY" ]; then PHEADK=${HHEADK:-1} prep $SRC/hair-rigged-$n.glb $SRC/out-p52${n}h.glb 2048 $log || { echo "full prep failed (see $log)"; exit 1; }; fi
mv $SRC/out-p52$n.glb assets/p52$k.glb && { [ -n "$NEARONLY" ] || mv $SRC/out-p52${n}h.glb assets/p52${k}h.glb; }
echo "$n -> assets/p52$k.glb ($(node tools/tricount.mjs --n assets/p52$k.glb)), assets/p52${k}h.glb ($(node tools/tricount.mjs --n assets/p52${k}h.glb))"
echo PEOPLE DONE
