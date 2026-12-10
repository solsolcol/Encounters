#!/bin/sh
# v31.0 (from v29.0's) · one Meshy-made thing from its model to the game's file:  sh masters/v31.0/props/prop.sh <name> ...
#   1. Meshy's own remesh to TABLE.txt's triangle count (5 credits, ONCE: nothing thinned here, v25.5), skipped if done;
#   2. tools/prepmeshy.mjs: sized in metres on the row's measure, its base centre on the origin, every triangle kept;
#   3. photographed alone at 1100 px (tools/shootmodel.mjs), to be opened full size.
# The remesh file stays in masters/v31.0/src/props (ignored by git) until the thing is judged.
cd "$(dirname "$0")/../../.."
SRC=masters/v31.0/src/props; OUT=${OUT:-/tmp/claude-0/things/meshy}; mkdir -p $OUT
prep() {  # in key size axis px
  node tools/prepmeshy.mjs $1 assets/$2.glb $3 $4 1 0 $5 2>&1 | grep -E "CONTRACT|rror|prepmeshy"
  CHROMIUM_PATH=/opt/pw-browsers/chromium sh tools/bslot.sh timeout 300 node tools/shootmodel.mjs assets/$2.glb $OUT/$2 --size=1100 > $OUT/$2.log 2>&1; echo "shot $2 $?"
}
for n in "$@"; do
  row=$(grep -E "^$n +" masters/v31.0/props/TABLE.txt) || { echo "$n: no row in TABLE.txt"; continue; }
  set -- $row; key=$2; size=$3; ax=$4; polys=$5; px=$6
  [ -f $SRC/original-$n.glb ] || { echo "$n: no model yet"; continue; }
  [ -f $SRC/remeshed-$n-$polys.glb ] || python3 -I masters/v31.0/props/meshy.py remesh $n $polys >> $SRC/props.log 2>&1
  [ -f $SRC/remeshed-$n-$polys.glb ] || { echo "$n: remesh failed"; continue; }
  R=$SRC/remeshed-$n-$polys.glb
  prep $R $key $size $ax $px
  # (R6, Chad: "the statue should not look like the buddha, it should look more like a nang kwak or something similar":
  #  the seated figure Meshy made in the spirit house's niche laid flat onto its plinth's foot, found by a height map of
  #  the niche; the chapter seats his own Nang Kwak, e4nangkwak, on it)
  #  (its points over 1.70 m are the niche's ceiling's, at 1.76: kept there, or the ceiling is pulled down into a funnel)
  [ $n = spirit ] && node tools/squashbox.mjs assets/w53spirit.glb assets/w53spirit.glb -0.095 0.095 1.436 1.80 -0.092 0.092 1.436 1.70 1.76
done
echo PROPS DONE
