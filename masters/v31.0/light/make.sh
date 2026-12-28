#!/bin/sh
# make.sh <work dir with room.bin room.names hall.bin ... (masters/v33.0/light/export.js in the lab, boxes: light.json)> [paths a point: 3000] · THE HOTEL'S LIGHT FOR EPISODE 5 CHAPTER 3: traced, its grain taken out, five places in ONE file, assets/w53lt.glb. The tracer is the finale's own (masters/v33.0/light), the packing several places to a file as its people's (masters/v34.0/light/packppl.mjs)
set -e; R=$(cd "$(dirname "$0")/../../.." && pwd); H=$R/masters/v33.0/light; W=${1:?the places, exported}; N=${2:-3000}
[ -x "$W/bake" ] || g++ -O3 ${ARCH:--march=native} -fopenmp "$H/bake.cpp" -o "$W/bake"; python3 -I "$R/masters/v31.0/light/places.py" "$W"; A=""
for p in room hall car carl lobby; do (cd "$W" && ./bake $p.bin $p.txt $p.out $N 4 2>&1 | tail -1); n=$(grep '^group' "$W/$p.txt" | cut -d' ' -f2 | paste -sd,); b=$(grep '^grid' "$W/$p.txt" | cut -d' ' -f2-7 | tr ' ' ',')
  case $p in car|carl) G=0.7; C=1;; hall|lobby) G=1.5; C=2;; *) G=1.4; C=1.7;; esac; node "$H/smooth.mjs" "$W/$p.out" "$W/$p.s0" $G $C; X=""; [ $p = hall ] && { X=1,2,4,5,6; n=t0,t3,t7,exit,lift,d2; }; node "$R/masters/v31.0/light/quiet.mjs" "$W/$p.s0" "$W/$p.sm" 0.0004 $X; A="$A $p=$W/$p.sm=$b=$n"; done
node "$R/masters/v34.0/light/packppl.mjs" "$W/w53lt.glb" $A && cp "$W/w53lt.glb" "$R/assets/w53lt.glb.new" && mv "$R/assets/w53lt.glb.new" "$R/assets/w53lt.glb"
