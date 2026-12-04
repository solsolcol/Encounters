#!/bin/sh
# v30.0 (E5C2 THINGS): each made thing photographed alone at 1100 px (front, side, back, three-quarter), one browser slot
# per thing:   sh masters/v30.0/props/code/shoot.sh <dir> <key> [<key> ...]   (reads <dir>/<key>.glb, writes <dir>/shot-<key>-*.png)
cd "$(dirname "$0")/../../../.."
D=$1; shift
for n in "$@"; do
  CHROMIUM_PATH=/opt/pw-browsers/chromium sh tools/bslot.sh timeout 300 node tools/shootmodel.mjs $D/$n.glb $D/shot-$n --size=1100 > $D/shot-$n.log 2>&1
  echo "$n $?"
done
