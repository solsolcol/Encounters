#!/bin/sh
# places.sh (v34.0, 24 Dec 2026): THE TWO SMALL FILES OF THE PLACES, made again: assets/w55ltp.glb (the light that falls on people in the lift, room 1203 and under the porch, whose walls keep their own look) and assets/w55env.glb (what each of eight places gives back to whatever shines in it).
#   sh masters/v34.0/light/places.sh <a folder with the places' .bin and .names> <python with bpy>        from the repo root; two minutes on four cores
# The .bin and .names of a place come out of the running game (masters/v33.0/light/export.js, in the lab): r914 r916 c9 c12 lobby lift9 r1203 front, their boxes in this folder's README. Run it again when a room, the lobby or the lift is built differently or a lamp of theirs moves.
W=${1:?the places}; PY=${2:-python3}; L=masters/v34.0/light; O=masters/v33.0/light; set -e
g++ -O3 -march=native -fopenmp "$O/bake.cpp" -o "$W/bake"; python3 -I "$O/places.py" "$W"; python3 -I "$L/people.py" "$W"
A=""; for q in lift9:0.6:1 r1203:1.0:1.6 front:0.7:1; do n=${q%%:*}; r=${q#*:}; (cd "$W" && ./bake $n.bin $n.txt $n.out 2500 4 2>&1 | tail -1); node "$O/smooth.mjs" "$W/$n.out" "$W/$n.sm" ${r%%:*} ${r##*:}; A="$A $n=$W/$n.sm=$(grep '^grid' "$W/$n.txt" | cut -d' ' -f2-7 | tr ' ' ',')=$(grep '^group' "$W/$n.txt" | cut -d' ' -f2 | paste -sd,)"; done
node "$L/packppl.mjs" assets/w55ltp.glb $A
at() { case $1 in r914) echo 3.6,1.35,-25.4;; r916) echo 3.6,1.35,-30.0;; c9) echo 0,1.42,-25.4;; c12) echo 0,1.42,-84.0;; lift9) echo 0,1.45,4.1;; r1203) echo -3.9,1.35,-84.5;; *) echo 0.5,1.5,76.5;; esac; }
F=""; T=""; for n in r914 r916 c9 c12 lobby lobbyd lift9 r1203; do nice -n 10 "$PY" "$L/env.py" "$W" $n $(at $n) "$W/env-$n" 2>&1 | grep '^ENV'; F="$F $n=$W/env-$n.npy"; T="$T $n=$(at $n)"; done
"$PY" "$L/filter.py" "$W/envs" $F; node "$L/packenv.mjs" "$W/envs" assets/w55env.glb $T
