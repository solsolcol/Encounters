#!/bin/bash
# getcmu.sh [<id> ...] : the recordings the recipes read (CMU, free, credited), fetched again into cmu/bvh; without ids, every one named in takes.txt, in the pull, the wai, the throws and the door
S=/tmp/claude-0/s/917798009212/scratchpad/ag/move; mkdir -p $S/cmu/bvh; [ $# -gt 0 ] || set -- $(grep -ohE "\b[0-9]{1,3}_[0-9]{2}\b" $S/takes/takes.txt $S/takes/pull.sh $S/takes/wai.sh $S/thr/*.mjs $S/OUT/door/*.mjs 2>/dev/null | sort -u)
for i in "$@"; do [ -s $S/cmu/bvh/$i.bvh ] && continue; p=$(printf "%03d" $((10#${i%%_*}))); curl -sf -m 90 -o $S/cmu/bvh/$i.bvh "https://raw.githubusercontent.com/una-dinosauria/cmu-mocap/master/data/$p/$i.bvh" && echo "$i there" || { rm -f $S/cmu/bvh/$i.bvh; echo "$i NOT THERE"; }; done
