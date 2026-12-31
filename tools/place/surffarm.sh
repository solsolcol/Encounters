#!/bin/bash
# surffarm.sh <chapter> <film=s,s> ... · WHAT ONE CHAPTER'S PICTURES ARE MADE OF, COUNTED ON A FREE MACHINE (surfaces.js at every shot): $FARM_OUT/surf.txt, read by surfaces.py. The list of moments a chapter: tools/place/moments.txt
c=$1; shift; npm run build > /tmp/b.txt 2>&1; tail -n 1 /tmp/b.txt; mkdir -p "$FARM_OUT"; JSALL=1 JS="$(cat tools/place/surfaces.js)" FAST=1 AS=1 ENC_DIST=$PWD/dist timeout 2400 node tools/place/see.mjs "$c" /tmp/pics "$@" > "$FARM_OUT/surf.txt" 2>&1; grep -c 'JS {' "$FARM_OUT/surf.txt"; tail -n 1 "$FARM_OUT/surf.txt" | cut -c1-200
