#!/bin/bash
# make.sh [who...] : the nine bodies with their ways of waiting (ways.txt), from t2's bodies, into wait/out; two at a time
S=/tmp/claude-0/s/917798009212/scratchpad/ag/move; W=$S/wait; cd $S/kit; i=0
while read -r n b w; do [ -z "$n" ] && continue; if [ $# -gt 0 ] && ! echo " $* " | grep -q " $n "; then continue; fi; ( node armset.mjs $S/t2/assets/p54$n.glb $W/out/p54$n.glb base=$b walk=Walk_Own $w < /dev/null 2>&1 | grep -v "^->" | tail -4 | sed "s/^/$n /" | cut -c1-240 ) & i=$((i+1)); [ $((i%3)) = 0 ] && wait; done < $W/ways.txt; wait
