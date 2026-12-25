#!/bin/bash
# card.sh <chapter> <name> <piece> ... : the whole desk on the second machine while lift.py is not in the tree yet (it goes as the ask's patch)
D=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools; K=$1; N=$2; shift 2; W=(); C=""
for p in "$@"; do case "$p" in run:*) C="$C '$p'";; *) W+=("$p"); [ -f "${p%.diff}.said" ] && W+=("${p%.diff}.said"); C="$C farm-with/$(basename $p)";; esac; done
cd /home/user/Encounters; python3 -I tools/farm/farm.py ask "$N" "LIFTDIR=\$FARM_OUT/lift PAGES=4 sh tools/lift.sh $K$C --here $OPTS" --patch $D/out/9-lift/patch.diff --with $(IFS=,; echo "${W[*]}") --on card2 --want "assets browser" --by L-TOOLS --rank 0.5 --twice 2>&1 | grep -v "^$" | cut -c1-260
