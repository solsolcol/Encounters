#!/bin/bash
# one.sh <who> <stand> <Name=way>... : these ways on one body, whole (for looking), drawn
S=/tmp/claude-0/s/917798009212/scratchpad/ag/move; n=$1; b=$2; shift 2; cd $S/kit; node armset.mjs $S/t2/assets/p54$n.glb $S/wait/$n.glb whole=1 base=$b walk=Walk_Own "$@" 2>&1 | grep -v "^->" | sed "s/^/$n /" | cut -c1-300; $S/wait/draw.sh $n $(for q in "$@"; do echo ${q%%=*}; done) > /dev/null 2>&1
