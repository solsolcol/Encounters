#!/bin/sh
# make.sh <a scratch folder> : assets/w55worn.glb made again from the shipped bag and his shipped bodies (all three read, never written); about three minutes. Run from the repo root. PY: a python with numpy and scipy.
# HIS COAT IS WHAT IT IS FITTED TO: whenever p55zavh.glb or p55zav.glb changes shape or weights, run this again (contact.py and edges.py after it say whether it lies right: nothing of him in it, both edges of both straps on his coat). README.md
set -e; W=$1; D=masters/v33.0/props/worn; PY=${PY:-python3}; mkdir -p "$W"
node $D/dump.mjs assets/p55zav.glb p55zav "$W" Idle_3; node $D/dump.mjs assets/p55zavh.glb p55zavh "$W"; node $D/dump.mjs assets/w55bag.glb w55bag "$W"
g++ -O3 -march=native -ffast-math -fopenmp -w -o "$W/open" $D/open.cpp; gcc -O3 -march=native -ffast-math -fopenmp -w -o "$W/contact" $D/contact.c -lm; gcc -O3 -march=native -ffast-math -fopenmp -w -o "$W/edges" $D/edges.c -lm
$PY -I $D/worn.py "$W" -v; node $D/glb.mjs "$W" "$W/w55worn.glb"; cp "$W/w55worn.glb" assets/.w55worn.glb && mv assets/.w55worn.glb assets/w55worn.glb
$PY -I $D/contact.py "$W" 1; $PY -I $D/edges.py "$W" 1
