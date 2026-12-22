#!/bin/sh
# make.sh (v33.0) · the hotel's light, from its exported places to the game's files: sh make.sh <work dir with *.bin> <paths a point> [places]
set -e; H=$(cd "$(dirname "$0")" && pwd); W=$1; N=${2:-3000}; P=${3:-"r914 r916 r1203 r1205 c9 c12 lobby"}; g++ -O3 -march=native -fopenmp "$H/bake.cpp" -o "$W/bake"; python3 -I "$H/places.py" "$W"
for p in $P; do (cd "$W" && ./bake $p.bin $p.txt $p.out $N 4 2>&1 | tail -1); n=$(grep '^group' "$W/$p.txt" | cut -d' ' -f2 | paste -sd,); b=$(grep '^grid' "$W/$p.txt" | cut -d' ' -f2-7 | tr ' ' ','); node "$H/pack.mjs" "$W/$p.out" "$n" "$b" "$H/../../../assets/w55lt$p.glb"; done
