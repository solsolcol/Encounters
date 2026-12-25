#!/bin/bash
# strips.sh <new|old> <phone|desk> <chapter> "<film>=<a>-<b>" ...: six instants a third of a second apart of each stretch, full size -> out/s-<which>-<screen>
P=$(cd "$(dirname "$0")/.." && pwd); cd $P/shoot; W=$1; SC=$2; C=$3; shift 3; D=$P/distq; [ $W = new ] && D=$P/distw; export ENC_DIST=$D STILL=0.3333333 BLIND=1 OUTW=0 SHOT=3 DPR=2 CHROMIUM_PATH=/opt/pw-browsers/chromium; [ $SC = desk ] && export DESK=1 DPR=1
O=out/s-$W-$SC; mkdir -p $O; A=(); i=0; for r in "$@"; do i=$((i+1)); A+=("$C:$r#$i"); done; sh /home/user/Encounters/tools/bslot.sh node farm-with/filmpart.mjs $O "${A[@]}" > $O/$C.log 2>&1; grep -c "stills of" $O/$C.log; tail -n 1 $O/$C.log | cut -c1-120
