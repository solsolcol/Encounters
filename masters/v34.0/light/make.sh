#!/bin/sh
# make.sh (v34.0, 24 Dec 2026): THE BODIES' OWN SOFT SHADE, assets/p55sky.glb, made again from the shipped bodies (read, never written). Run from the repo root, about six minutes on two cores: sh masters/v34.0/light/make.sh <a scratch folder>
# Run it again when a body's file is made again (its points counted or ordered anew): a body whose count of points no longer matches is drawn as wholly open, never wrong.
# EACH BODY IS TRACED IN THE TAKE IT STANDS IN, THEN AGAIN KNOWING OF LAYERS (`under`), THEN IN FIVE MORE POSES IT MOVES THROUGH; skymend.mjs, the last step, lays them together (HUNT-WORLD, 24 Dec 2026: build 179 went live with the first trace alone, and whatever an arm, a hand or a leg touched in that one pose
# was black for good, and whatever dipped a hair under another layer: wounds on the night clerk's neck, a hole in his shirt, the insides of Zavier's sleeves). A new body here gets poses of its own, its arms and its legs away from it in some of them.
#   OUT=<file> writes another file than the game's; MEND=0 leaves the last step out (to see what it does)
W=${1:?a scratch folder}; mkdir -p "$W"; L=masters/v34.0/light; set -e
g++ -O3 -march=native -ffast-math -fopenmp -o "$W/sky" $L/sky.cpp
Z="Walk_Even:1.0 Walk_Even:1.52 Listening_Gesture:4.0 Catching_Breath:3.0 Step_Back:0.4"; C="Casual_Walk:1.0 Casual_Walk:1.52 Talk_with_Hands_Open:2.0 Catching_Breath:3.0 Step_Back:0.4"
K="offer:3.5 offer:1.5 sway:3.0 sway:6.5 seiza:3.0"; D="Sitting_Answering_Questions:3.0 Sitting_Answering_Questions:6.0 Chair_Sit_Idle_M:6.0"; P=
pose() { node $L/dump.mjs assets/$1.glb assets/$2.glb ${3%:*} ${3#*:} "$4"; }
for j in "p55cheryl p55cheryl Idle_3:1.0 $C" "p55cherylh p55cheryl Idle_3:1.0 $C" "p55zav p55zav Idle_3:1.0 $Z" "p55zavh p55zav Idle_3:1.0 $Z" "p55clerk p55clerk Idle_3:1.0 $K" "p55drv p55drv Chair_Sit_Idle_M:1.0 $D"; do set -- $j
  b=$1; f=$2; t=$3; shift 3; o="$W/$b"; P="$P $b=$o"; pose $b $f $t "$o"; nice -n 10 "$W/sky" "$o.bin" "$o.sky" 256; [ "${MEND:-1}" = 0 ] && continue
  nice -n 10 "$W/sky" "$o.bin" "$o.u.sky" 256 under; i=0; M=; for t in "$@"; do i=$((i + 1)); pose $b $f $t "$o.$i"; nice -n 10 "$W/sky" "$o.$i.bin" "$o.$i.sky" 128 under; rm -f "$o.$i.bin"; M="$M $o.$i"; done
  node $L/skymend.mjs assets/$b.glb "$o" "$o.u" $M; done
node $L/packsky.mjs "${OUT:-assets/p55sky.glb}" $P
