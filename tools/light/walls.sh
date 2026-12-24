#!/bin/sh
# walls.sh <key> <work dir with *.bin> [paths a point: 3000] [places] · A CHAPTER'S PLACES LIT FOR REAL, from what export.js took out of the running game to the game's files (for the finale's hotel alone, as masters/v33.0/light/make.sh, until v35.0). From anywhere; minutes a place on four cores.
# Which places, their lamps and their files: <the chapter's masters folder>/light/light.json. Its lamps are a script of its own (`walls.lamps`) that writes <work>/<place>.txt, as masters/v33.0/light/places.py does.
# THE .bin AND .names OF A PLACE: masters/v33.0/light/export.js run in the lab with that place's box (python3 -I tools/light/table.py <key> boxes) and the groups it stands in
# (24 Dec 2026, build 176: the two corridors and the lobby too, each in its own white: b_world.js RLW; rooms 1203 and 1205 are traced by places.py as well and are better without)
# (23 Dec 2026: the two bedrooms of the ninth floor alone are lit by it: b_world.js RLP says why; the grain is taken out and the grid made 1.7 times coarser by smooth.mjs before it is packed)
set -e; R=$(cd "$(dirname "$0")/../.." && pwd); H=$R/masters/v33.0/light; K=${1:?whose light: a chapter}; W=${2:?the places, exported}; N=${3:-3000}; T="python3 -I $R/tools/light/table.py $K"; set -- "${4:-$($T places)}" $($T walls); P=$1; L=$2; F=$3; GR=$4; CO=$5
g++ -O3 -march=native -fopenmp "$H/bake.cpp" -o "$W/bake"; python3 -I "$R/$L" "$W"
for p in $P; do (cd "$W" && ./bake $p.bin $p.txt $p.out $N 4 2>&1 | tail -1); n=$(grep '^group' "$W/$p.txt" | cut -d' ' -f2 | paste -sd,); b=$(grep '^grid' "$W/$p.txt" | cut -d' ' -f2-7 | tr ' ' ','); node "$H/smooth.mjs" "$W/$p.out" "$W/$p.sm" $GR $CO; node "$H/pack.mjs" "$W/$p.sm" "$n" "$b" "$R/assets/$F$p.glb"; done
