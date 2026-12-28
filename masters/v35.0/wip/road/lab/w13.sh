#!/bin/bash
# w13.sh <what> : waits for the two builds of two13.sh, then one measure
for i in $(seq 1 180); do [ -f /root/road/ok13 ] && break; sleep 5; done; [ -f /root/road/ok13 ] || { echo "no builds"; exit 1; }; T=/root/road/t13; N=/root/road/n13; O=/root/road/m13; mkdir -p $O
case $1 in
 same) BASE=$T ENC_DIST=$N OUT=$O/same5 node tools/gpu/hsame.mjs e5c5 2>&1 | tail -40;;
 cost4) COST=1 SLOW=4 BASE=$T ENC_DIST=$N OUT=$O/cost4 node tools/gpu/hsame.mjs e5c4 2>&1 | tail -60;;
 cost5) COST=1 SLOW=4 BASE=$T ENC_DIST=$N OUT=$O/cost5 node tools/gpu/hsame.mjs e5c5 2>&1 | tail -40;;
 waits) for i in 1 2; do for d in "" 1; do for c in e5c4:e5c3 e5c5:e5c4; do for w in t13 n13; do a=${c%%:*}; f=${c##*:}; echo "== $a $w desk=${d:-0} run $i"; CH=$a FROM=$f SLOW=4 DESK=$d LIMIT=600 ENC_DIST=/root/road/$w OUT=$O/w_${a}_${w}_${d:-0}_$i node tools/probes/startwait.mjs 2>&1 | tail -2; done; done; done; done;;
 ways) for w in n13 t13; do echo "== $w"; ENC_DIST=/root/road/$w OUT=$O/ew_$w $([ $w = t13 ] && echo env WAYS=list) node $PWD/tools/gpu/enterways.mjs e5c4 e5c3 43 60 in:4:3.0 back:5:3.0 2>&1 | tail -30; done; cp -r $O/ew_n13 $O/ew_t13 $FARM_OUT/ 2>/dev/null;;
esac
exit 0
