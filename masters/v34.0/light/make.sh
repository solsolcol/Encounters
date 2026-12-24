#!/bin/sh
# make.sh (v34.0, 24 Dec 2026): THE BODIES' OWN SOFT SHADE, assets/p55sky.glb, made again from the shipped bodies (read, never written). Run from the repo root, about three minutes on two cores: sh masters/v34.0/light/make.sh <a scratch folder>
# Run it again when a body's file is made again (its points counted or ordered anew): a body whose count of points no longer matches is drawn as wholly open, never wrong.
W=${1:?a scratch folder}; mkdir -p "$W"; L=masters/v34.0/light; set -e
g++ -O3 -march=native -ffast-math -fopenmp -o "$W/sky" $L/sky.cpp
for j in "p55cheryl p55cheryl Idle_3 1.0" "p55cherylh p55cheryl Idle_3 1.0" "p55zav p55zav Idle_3 1.0" "p55zavh p55zav Idle_3 1.0" "p55clerk p55clerk Idle_3 1.0" "p55drv p55drv Chair_Sit_Idle_M 1.0"; do set -- $j
  node $L/dump.mjs assets/$1.glb assets/$2.glb $3 $4 "$W/$1"; nice -n 10 "$W/sky" "$W/$1.bin" "$W/$1.sky" 256; done
node $L/packsky.mjs assets/p55sky.glb p55cheryl="$W/p55cheryl" p55cherylh="$W/p55cherylh" p55zav="$W/p55zav" p55zavh="$W/p55zavh" p55clerk="$W/p55clerk" p55drv="$W/p55drv"
