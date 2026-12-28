#!/bin/bash
# w20.sh <what> : waits for the two builds of two20.sh, then one measure
for i in $(seq 1 180); do [ -f /root/road/ok20 ] && break; sleep 5; done; [ -f /root/road/ok20 ] || { echo "no builds"; exit 1; }; T=/root/road/t20; N=/root/road/n20; O=/root/road/m20; mkdir -p $O
case $1 in
 same) BASE=$T ENC_DIST=$N OUT=$O/same5 node tools/gpu/hsame.mjs e5c5 2>&1 | tail -40;;
 cost4) COST=1 SLOW=4 BASE=$T ENC_DIST=$N OUT=$O/cost4 node tools/gpu/hsame.mjs e5c4 2>&1 | tail -60;;
 cost5) COST=1 SLOW=4 BASE=$T ENC_DIST=$N OUT=$O/cost5 node tools/gpu/hsame.mjs e5c5 2>&1 | tail -40;;
 waits) for i in 1 2 3; do for d in "" 1; do for c in e5c4:e5c3; do for w in t20 n20; do a=${c%%:*}; f=${c##*:}; echo "== $a $w desk=${d:-0} run $i"; CH=$a FROM=$f SLOW=4 DESK=$d LIMIT=600 ENC_DIST=/root/road/$w OUT=$O/w_${a}_${w}_${d:-0}_$i node tools/probes/startwait.mjs 2>&1 | tail -2; done; done; done; done;;
 ways) for w in n20 t20; do echo "== $w"; ENC_DIST=/root/road/$w OUT=$O/ew_$w $([ $w = t20 ] && echo env WAYS=list) node $PWD/tools/gpu/enterways.mjs e5c4 e5c3 43 60 in:4:3.0 back:5:3.0 2>&1 | tail -30; done; cp -r $O/ew_n20 $O/ew_t20 $FARM_OUT/ 2>/dev/null;;
esac
exit 0
