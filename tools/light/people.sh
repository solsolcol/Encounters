#!/bin/sh
# people.sh <key> <a folder with the places' .bin and .names> [python with bpy] · THE TWO SMALL FILES OF A CHAPTER'S PLACES (for the finale alone, as masters/v34.0/light/places.sh, until v35.0): the light that falls on PEOPLE where the walls keep their own look (`people`), and what each place gives back to whatever shines in it
# (`around`). From anywhere; two minutes on four cores. Which places, their lamps, their files and where each is looked round from: <the chapter's masters folder>/light/light.json. Run it again when a place is built differently or a lamp of it moves. What the files hold: masters/v34.0/light/README.md
set -e; R=$(cd "$(dirname "$0")/../.." && pwd); L=$R/masters/v34.0/light; O=$R/masters/v33.0/light; K=${1:?whose light: a chapter}; W=${2:?the places}; PY=${3:-python3}; T="python3 -I $R/tools/light/table.py $K"
set -- $($T people); g++ -O3 -march=native -fopenmp "$O/bake.cpp" -o "$W/bake"; case "$($T walls 2>/dev/null | cut -d' ' -f1)" in '') ;; *) python3 -I "$R/$($T walls | cut -d' ' -f1)" "$W";; esac; python3 -I "$R/$1" "$W"; OUT=$2
A=""; for q in $($T ppl | tr ' ' ':'); do n=${q%%:*}; r=${q#*:}; (cd "$W" && ./bake $n.bin $n.txt $n.out 2500 4 2>&1 | tail -1); node "$O/smooth.mjs" "$W/$n.out" "$W/$n.sm" ${r%%:*} ${r##*:}; A="$A $n=$W/$n.sm=$(grep '^grid' "$W/$n.txt" | cut -d' ' -f2-7 | tr ' ' ',')=$(grep '^group' "$W/$n.txt" | cut -d' ' -f2 | paste -sd,)"; done
node "$L/packppl.mjs" "$R/assets/$OUT.glb" $A
F=""; E=""; for q in $($T eyes | tr ' ' '='); do n=${q%%=*}; at=${q#*=}; nice -n 10 "$PY" "$L/env.py" "$W" $n $at "$W/env-$n" 2>&1 | grep '^ENV'; F="$F $n=$W/env-$n.npy"; E="$E $n=$at"; done
"$PY" "$L/filter.py" "$W/envs" $F; node "$L/packenv.mjs" "$W/envs" "$R/assets/$($T around).glb" $E
