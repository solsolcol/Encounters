#!/bin/bash
# lv.sh <name> <dist> ['chapters']: every film and walk of the chapters drawn small, ten a second, with the light each picture stood in (his own first where they are missing)
. /root/env.sh; cd /root/enc; T0=$(date +%s); export N=$1 D=$2 AS=1; mkdir -p /root/st-$N
dr() { O=$1/$3; [ -f $O/done ] && return; for k in 1 2; do rm -rf $O; mkdir -p $O; ENC_DIST=$2 OUT=$O SMALL=10 WALK=1 timeout 1700 node tools/gpu/hsame.mjs $3 > $O/log.txt 2>&1 && { touch $O/done; break; }; done; echo "$(( $(date +%s) - T0 ))s $1 $3 $(tail -n 1 $O/log.txt | cut -c1-120)"; }; export -f dr; export T0
{ for c in ch3 e4c3 e5c1 e5c2; do echo "/root/st-hisc /root/dist.257 $c"; done; for c in ${3:-e3c5 e4c5 e3c4 e4c1 e5c4 e4c3 e3c3 e3c1 e5c3 e4c4 e5c2 e5c1 e4c2 e3c2 ch4 e2c4 ch1 e2c3 ch3 e2c1 e2c2 e2c5 ch5 ch2}; do echo "/root/st-$N $D $c"; done; } | xargs -P ${LANES:-10} -L 1 bash -c 'dr $0 $1 $2'; echo "$(( $(date +%s) - T0 ))s LV_DONE"
