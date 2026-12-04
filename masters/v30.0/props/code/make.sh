#!/bin/sh
# v30.0 (E5C2 THINGS): every café thing made in code, from its script to its game file (the e5c1 recipe, masters/v29.0/
# props/code/make.sh):   sh masters/v30.0/props/code/make.sh <out-dir> <name> [<name> ...]
# each: Blender 5.2.3 as a Python module (BPY, default /home/user/bpyenv/bin/python) builds it and bakes its sheets to
# <out>/<name>-raw.glb; tools/prepmeshy.mjs packs it at ratio 1 (nothing thinned; sized on the row's measure, its base
# centre on the origin, meshopt) to <out>/<key>.glb; mats.mjs gives the named see-through materials (glass, water, the
# case's acrylic) their look; coplanar.mjs measures it (shared planes, its ground). The table: name, key, size, axis,
# sheet px, env, script.
cd "$(dirname "$0")/../../../.."
BPY=${BPY:-/home/user/bpyenv/bin/python}
D=$1; shift
for n in "$@"; do
  row=$(grep -E "^$n " <<'T'
saucer   w52saucer  0.135 l 1024 AXIS=0.0675 saucer
cup      w52cup     0.068 h 1024 AXIS=0.0418 cup
kopi     w52kopi    0.068 h 1024 FILL=1,AXIS=0.0418 cup
glass    w52glass   0.105 h 1024 -      glass
napkin   w52napkin  0.165 l 1024 -      napkin
till     w52till    0.42  w 1024 -      till
counter  w52counter 1.05  h 2048 -      counter
table    w52table   0.70  w 1024 -      table
bench    w52bench   1.80  w 2048 -      bench
shelf    w52shelf   0.90  w 2048 -      shelf
menu     w52menu    0.62  w 2048 -      menu
clock    w52clock   0.30  w 1024 -      clock
sign     w52sign    0.26  w 1024 -      sign
hook     w52hook    0.16  w 1024 -      hook
bin      w52bin     1.07  h 1024 -      bin
busstop  w52busstop 2.80  h 2048 -      busstop
T
) || { echo "$n: no row"; continue; }
  set -- $row; nm=$1; key=$2; size=$3; ax=$4; px=$5; ev=$6; scr=$7
  [ "$ev" = "-" ] && ev=""; ev=$(echo "$ev" | tr , " ")
  env $ev $BPY masters/v30.0/props/code/$scr.py $D/$nm-raw.glb $px > $D/$nm.log 2>&1 && grep -E "STATS" $D/$nm.log
  node tools/prepmeshy.mjs $D/$nm-raw.glb $D/$key.glb $size $ax 1 0 $px 2>&1 | grep -E "CONTRACT|rror|prepmeshy"
  env $ev node masters/v30.0/props/code/mats.mjs $D/$key.glb
  node masters/v30.0/props/code/coplanar.mjs $D/$key.glb | head -4
done
