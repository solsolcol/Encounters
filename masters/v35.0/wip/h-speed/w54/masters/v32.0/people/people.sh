#!/bin/sh
# v32.0 (from masters/v31.0/people/people.sh) · Ryan and Jason, from their bodies and takes to the game's files:
#   BPY=<Blender's Python with xatlas> sh masters/v32.0/people/people.sh [name ...]
# Each: ONE skeleton (Meshy's rig, NO finger bones: FINGERS=0, 24 joints) and two skins (a story person, the full model
# within 2.2 m, v26.5):
#   assets/p54<name>.glb    the NEAR body (Meshy's own remesh at 40,000 laid on the rig by tools/riglod.mjs: bodies.sh)
#                           with every take, Meshy's own on the person's own rig, played as they come (R35 to R37);
#   assets/p54<name>h.glb   the generator's own model on the rig, EVERY triangle, drawn within 2.2 m and in close shots;
#                           no takes of its own: bound at run time to the near body's bones by name.
# UNTIL A MAN'S REMESH IS BOUGHT (14 Dec 2026: Meshy's credits ran out at the takes; 5 credits a man), his NEAR body is
# his full one: assets/p54<name>.glb is the full model WITH its takes and there is no p54<name>h.glb. That is for
# building and measuring only: too heavy for a phone, and the tracker's CP3.4 stays open until the remesh is laid.
# Nothing is thinned. Each level through tools/prepmonk.mjs: NOTHIN=1, REPAINT (the face three times its share, the head
# two on the near level and one on the full, the hands one and a half: v26.1), FINS, WSMOOTH=0, XSCALE=1000.
# No code pass bends their hands or fingers (R45 to R55): the chapter sets `P.ht = null` for each.
# Each file is written BESIDE (src/people/out-*) and moved over assets/, so no hard link in dist/ or a snapshot changes.
# The takes (Meshy's library on each one's own rig: masters/v32.0/src/jobs.json; the walk the rig's own):
#   ryan   Walking; Idle_4, Stand_and_Chat, Listening_Gesture, Chair_Sit_Idle_M (244, 56, 47, 33)
#   jason  Walking; Long_Breathe_and_Look_Around, Talk_with_Hands_Open, Listening_Gesture (336, 313, 47)
cd "$(dirname "$0")/../../.."
SRC=masters/v32.0/src/people
prep() { # prep <in> <out> <sheet px> <log>
  env NOTHIN=1 TEX=$3 NOMAP=1 CHARTFIX=1 FINS=1 WSMOOTH=0 XSCALE=1000 REPAINT=1 MENDOUT=${MENDOUT:-12} BPY=${BPY:?BPY is Blender\'s Python with xatlas} \
      FACE=${PFACE:-3} HEADK=${PHEADK:-2} HANDK=1.5 PAD=3 node tools/prepmonk.mjs $1 $2 1 >> $4 2>&1
}
takes() { case $1 in
  ryan) echo "Idle_4,Stand_and_Chat,Listening_Gesture,Chair_Sit_Idle_M";;
  jason) echo "Long_Breathe_and_Look_Around,Talk_with_Hands_Open,Listening_Gesture";;
  p54benny2) echo "Idle,Idle_3,Idle_02,Idle_03,Talk_with_Hands_Open";;
  p54rose2|p54meiling2) echo "Idle,Idle_3,Idle_02,Idle_03,Talk_with_Right_Hand_Open";; esac; }
# (15 Dec 2026, CP3.5, his R56: Uncle Benny, Auntie Rose and Mei Ling made new, each generated ONCE as p54<name>2 (their
#  stand-in rigs of other chapters' bodies had been p54<name>): each one's file is the role's own key, p54<name>, so the
#  chapter casts them in place of their stand-ins with nothing else changed. Four stands each, to be picked by how far the
#  arms hang from the body (people/RECORD.md §6: within 10 degrees of straight down, nothing through the body))
# (15 Dec 2026: Ryan's Sit_and_Doze_Off, Meshy's own on his rig (3 credits), for the morning's stool: his Chair_Sit_Idle_M held
#  a hand up at his belly, build 73's picture; a feverish man on a stool dozes)
extra() { case $1 in ryan) [ -f $SRC/takes-ryan-doze.glb ] && echo "$SRC/takes-ryan-doze.glb:Sit_and_Doze_Off";; esac; }
outname() { case $1 in p54benny2) echo benny;; p54rose2) echo rose;; p54meiling2) echo meiling;; *) echo $1;; esac; }
for n in ${@:-ryan jason}; do
  log=$SRC/$n-people.log; : > $log; o=$(outname $n)
  if [ -f $SRC/body-$n-40000.glb ]; then near=$SRC/body-$n-40000.glb; full=1; else near=$SRC/rigged-$n.glb; full=; echo "$n: no remesh yet: the near body is the full one (building only)"; fi
  node tools/mergetakes.mjs merge $near $SRC/merged-$n.glb \
    "$SRC/takes-$n-walking.glb:Walking" "$SRC/takes-$n-lib.glb:$(takes $n)" $(extra $n) >> $log 2>&1 || { echo "$n: merge failed (see $log)"; continue; }
  if PHEADK=${full:+2} prep $SRC/merged-$n.glb $SRC/out-p54$o.glb 2048 $log; then rm $SRC/merged-$n.glb; else echo "$n: prep failed (see $log)"; continue; fi
  if [ -n "$full" ] && [ -z "$NEARONLY" ]; then PHEADK=${HHEADK:-1} prep $SRC/rigged-$n.glb $SRC/out-p54${o}h.glb 2048 $log || { echo "$n: full prep failed (see $log)"; continue; }; fi
  mv $SRC/out-p54$o.glb assets/p54$o.glb && { [ -z "$full" ] || [ -n "$NEARONLY" ] || mv $SRC/out-p54${o}h.glb assets/p54${o}h.glb; }
  echo "$n -> assets/p54$o.glb ($(node tools/tricount.mjs --n assets/p54$o.glb))$( [ -n "$full" ] && [ -z "$NEARONLY" ] && echo ", assets/p54${o}h.glb ($(node tools/tricount.mjs --n assets/p54${o}h.glb))")"
done
echo PEOPLE DONE
