#!/bin/bash
# tl.sh <body key> <out tag> "<Take>=<spec>" <step> <n> [views=front] [t0] : a recording laid by talklay and looked at (a sheet of n, 12 a row): /tmp/fz/tl_<tag>.ppm
S=/tmp/claude-0/s/917798009212/scratchpad/ag/move; cd $S/kit; T=${3%%=*}; node talklay.mjs /home/user/Encounters/assets/$1.glb /tmp/fz/tl_$2.glb bvh=$S/cmu/bvh "$3" > /tmp/fz/tl_$2.log 2>&1 || { tail -3 /tmp/fz/tl_$2.log | cut -c1-400; exit 1; }; head -1 /tmp/fz/tl_$2.log | cut -c1-420; node look.mjs /tmp/fz/tl_$2.glb $T ${7:-0.05} $4 $5 12 /tmp/fz/tl_$2.ppm w=200 h=330 views=${6:-front} wall=0 zoom=1.95 > /dev/null
