#!/bin/sh
# v30.0 (from v29.0's) · one Meshy-made thing from its model to the game's file:  sh masters/v30.0/props/prop.sh <name> ...
#   1. Meshy's own remesh to TABLE.txt's triangle count (5 credits, ONCE: nothing thinned here, v25.5), skipped if done;
#   2. a SET (espresso, plants) cut apart into its things by its connected parts (mend/labels.mjs, mend/piece.mjs);
#   3. tools/prepmeshy.mjs: sized in metres on the row's measure, its base centre on the origin, every triangle kept;
#   4. photographed alone at 1100 px (tools/shootmodel.mjs), to be opened full size.
# The remesh file stays in masters/v30.0/src/props (ignored by git) until the thing is judged.
cd "$(dirname "$0")/../../.."
SRC=masters/v30.0/src/props; OUT=${OUT:-/tmp/claude-0/things/meshy}; mkdir -p $OUT
prep() {  # in key size axis px
  node tools/prepmeshy.mjs $1 assets/$2.glb $3 $4 1 0 $5 2>&1 | grep -E "CONTRACT|rror|prepmeshy"
  CHROMIUM_PATH=/opt/pw-browsers/chromium sh tools/bslot.sh timeout 300 node tools/shootmodel.mjs assets/$2.glb $OUT/$2 --size=1100 > $OUT/$2.log 2>&1; echo "shot $2 $?"
}
for n in "$@"; do
  row=$(grep -E "^$n +" masters/v30.0/props/TABLE.txt) || { echo "$n: no row in TABLE.txt"; continue; }
  set -- $row; key=$2; size=$3; ax=$4; polys=$5; px=$6
  [ -f $SRC/original-$n.glb ] || { echo "$n: no model yet"; continue; }
  [ -f $SRC/remeshed-$n-$polys.glb ] || python3 -I masters/v30.0/props/meshy.py remesh $n $polys >> $SRC/props.log 2>&1
  [ -f $SRC/remeshed-$n-$polys.glb ] || { echo "$n: remesh failed"; continue; }
  R=$SRC/remeshed-$n-$polys.glb
  case $n in
    espresso) node masters/v30.0/props/mend/labels.mjs $R $SRC/$n.labels 2
              node masters/v30.0/props/mend/piece.mjs $R $SRC/piece-espresso.glb $SRC/$n.labels 0; prep $SRC/piece-espresso.glb w52espresso 0.50 h $px
              node masters/v30.0/props/mend/piece.mjs $R $SRC/piece-grinder.glb $SRC/$n.labels 1; prep $SRC/piece-grinder.glb w52grinder 0.60 h $px;;
    plants)   node masters/v30.0/props/mend/labels.mjs $R $SRC/$n.labels 3
              node masters/v30.0/props/mend/piece.mjs $R $SRC/piece-monstera.glb $SRC/$n.labels 0; prep $SRC/piece-monstera.glb w52monstera 0.90 h $px
              node masters/v30.0/props/mend/piece.mjs $R $SRC/piece-pothos.glb $SRC/$n.labels 1; prep $SRC/piece-pothos.glb w52pothos 0.35 h $px
              node masters/v30.0/props/mend/piece.mjs $R $SRC/piece-rubber.glb $SRC/$n.labels 2; prep $SRC/piece-rubber.glb w52rubber 0.70 h $px;;
    *)        prep $R $key $size $ax $px;;
  esac
done
echo PROPS DONE
