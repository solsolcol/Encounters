#!/bin/sh
# make.sh (v33.0) · the hotel's light, from its exported places to the game's files: sh make.sh <work dir with *.bin> <paths a point> [places]
# (24 Dec 2026, build 176: the two corridors and the lobby too, each in its own white: b_world.js RLW; rooms 1203 and 1205 are traced by places.py as well and are better without)
# (23 Dec 2026: the two bedrooms of the ninth floor alone are lit by it: b_world.js RLP says why; the grain is taken out and the grid made 1.7 times coarser by smooth.mjs before it is packed)
set -e; H=$(cd "$(dirname "$0")" && pwd); W=$1; N=${2:-3000}; P=${3:-"r914 r916 c9 c12 lobby"}; g++ -O3 -march=native -fopenmp "$H/bake.cpp" -o "$W/bake"; python3 -I "$H/places.py" "$W"
for p in $P; do (cd "$W" && ./bake $p.bin $p.txt $p.out $N 4 2>&1 | tail -1); n=$(grep '^group' "$W/$p.txt" | cut -d' ' -f2 | paste -sd,); b=$(grep '^grid' "$W/$p.txt" | cut -d' ' -f2-7 | tr ' ' ','); node "$H/smooth.mjs" "$W/$p.out" "$W/$p.sm" 1.4 1.7; node "$H/pack.mjs" "$W/$p.sm" "$n" "$b" "$H/../../../assets/w55lt$p.glb"; done
