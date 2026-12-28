#!/bin/sh
# v32.0 · THE GAME'S GHOSTS, from their bodies and takes to the game's files (Chad, 14 Dec 2026, R24 of
# docs/V32.0-E5C4-PLAN.md: "The entities should be different types, like pocong, chinese red lady ghost, headless
# soldier, pontianak, etc ... They all need to be fully animated and moving"):
#   BPY=<Blender's Python with xatlas> sh masters/v32.0/people/ghosts.sh [pontianak redlady soldier pocong]
# Made as every person here is (PROMPTS-GHOSTS.txt, RECORD.md "THE GHOSTS"): a checked reference picture, Meshy's
# image-to-3D, Meshy's rig with NO finger bones (24 joints), MESHY'S OWN ANIMATIONS on each one's own rig, played as
# they come (R35 to R37 of e5c1's plan). Each rigged ghost's body is Meshy's own remesh at 30,000 triangles laid on its
# rig (bodies.sh); nothing is thinned here. No code bends a hand or an arm of any of them.
#   assets/p54gpontianak.glb   30,000: Walking, Running (the rig's own two), Zombie_Scream, Charged_Spell_Cast,
#                             Left_Slash, Hit_Reaction, BeHit_FlyUp (library 386, 125, 97, 178, 7), Float, Claw
#                             (written takes gfloat, gclaw)
#   assets/p54gredlady.glb     30,000: Walking (the rig's own: her still stands are its frames), Zombie_Scream,
#                             Hit_Reaction, BeHit_FlyUp (library 386, 178, 7; its Idle, a wide fighting stance, left out)
#   assets/p54gsoldier.glb     the 30,000 body with ITS HEAD TAKEN OFF (tools/behead.mjs --f=0.35: R31, "I thought i
#                             said headless soldier"): Walking, Running, Shot_and_Fall_Backward, Hit_Reaction (library
#                             183, 178; its Attack, Thrust_Slash and Combat_Stance are sword moves, left out), March,
#                             Grab (written takes gmarch, ggrab)
#   assets/p54gsoldierfar.glb  the same from the 12,000 body, for a file of them at a distance
#   assets/w54pocong.glb      Meshy's remesh at 24,000, NOT rigged: a pocong is one bound column, moved whole by the game
# (The rigged ghosts' keys begin p54, as a person's: the people's machinery draws a p54 body's sheet as it draws Ryan's.
#  The pocong is a thing, w54.)
# Each through tools/prepmonk.mjs as people.sh has it (NOTHIN=1, REPAINT: the face three times its share, the head two,
# the hands one and a half; a 2048 sheet), written beside and moved over assets/, so no hard link in dist/ or a
# snapshot changes.
cd "$(dirname "$0")/../../.."
SRC=masters/v32.0/src/people
prep() { # prep <in> <out> <sheet px> <log>
  env NOTHIN=1 TEX=$3 NOMAP=1 CHARTFIX=1 FINS=1 WSMOOTH=0 XSCALE=1000 REPAINT=1 MENDOUT=${MENDOUT:-12} BPY=${BPY:?BPY is Blender\'s Python with xatlas} \
      FACE=${PFACE:-3} HEADK=${PHEADK:-2} HANDK=1.5 PAD=3 node tools/prepmonk.mjs $1 $2 1 >> $4 2>&1
}
one() { # one <name> <body> <out key> <take specs...>
  n=$1; body=$2; key=$3; shift 3; log=$SRC/$n-ghost.log
  node tools/mergetakes.mjs merge $body $SRC/merged-$key.glb "$@" >> $log 2>&1 || { echo "$key: merge failed (see $log)"; return 1; }
  if prep $SRC/merged-$key.glb $SRC/out-$key.glb 2048 $log; then rm $SRC/merged-$key.glb; else echo "$key: prep failed (see $log)"; return 1; fi
  mv $SRC/out-$key.glb assets/$key.glb && echo "$key -> assets/$key.glb ($(node tools/tricount.mjs --n assets/$key.glb), $(stat -c %s assets/$key.glb) bytes)"
}
for n in ${@:-pontianak redlady soldier pocong}; do
  : > $SRC/$n-ghost.log
  case $n in
  pontianak)
    one pontianak $SRC/body-pontianak-30000.glb p54gpontianak "$SRC/takes-pontianak-walking.glb:Walking" "$SRC/takes-pontianak-running.glb:Running" \
      "$SRC/takes-pontianak-lib.glb:Zombie_Scream,Charged_Spell_Cast,Left_Slash,Hit_Reaction,BeHit_FlyUp" "$SRC/takes-pontianak-gfloat.glb:Float" "$SRC/takes-pontianak-gclaw.glb:Claw";;
  redlady)
    one redlady $SRC/body-redlady-30000.glb p54gredlady "$SRC/takes-redlady-walking.glb:Walking" "$SRC/takes-redlady-lib.glb:-,Zombie_Scream,Hit_Reaction,BeHit_FlyUp";;
  soldier)
    for lv in 30000:p54gsoldier 12000:p54gsoldierfar; do c=${lv%%:*}; key=${lv##*:}
      [ -f $SRC/body-soldier-$c.glb ] || { echo "$key: no body at $c yet (bodies.sh soldier $c)"; continue; }
      node tools/behead.mjs $SRC/body-soldier-$c.glb $SRC/nohead-soldier-$c.glb --f=0.35 >> $SRC/soldier-ghost.log 2>&1 || { echo "$key: behead failed"; continue; }
      PFACE=1 PHEADK=1 one soldier $SRC/nohead-soldier-$c.glb $key "$SRC/takes-soldier-walking.glb:Walking" "$SRC/takes-soldier-running.glb:Running" \
        "$SRC/takes-soldier-lib.glb:-,-,Shot_and_Fall_Backward,Hit_Reaction,-" "$SRC/takes-soldier-gmarch.glb:March" "$SRC/takes-soldier-ggrab.glb:Grab" && rm $SRC/nohead-soldier-$c.glb
    done;;
  pocong)
    [ -f $SRC/remeshed-pocong-24000.glb ] || { echo "pocong: no remesh yet (meshy.py remesh pocong 24000)"; continue; }
    node tools/prepmeshy.mjs $SRC/remeshed-pocong-24000.glb assets/w54pocong.glb 1.86 h 1 0 2048 2>&1 | grep -E "CONTRACT|rror|prepmeshy";;
  esac
done
echo GHOSTS DONE
