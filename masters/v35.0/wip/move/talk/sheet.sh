#!/bin/bash
# sheet.sh <body key> <recording:from-to> <step> <n> <out> [view] : a recording laid on a body, looked at
S=/tmp/claude-0/s/917798009212/scratchpad/ag/move; cd $S/kit; id=${2%%:*}; TRY=$2 node actlay.mjs ../talk/try.mjs /home/user/Encounters/assets/$1.glb /tmp/fz/sh_$5.glb bvh=$S/cmu/bvh > /tmp/fz/sh_$5.log 2>&1 || { tail -3 /tmp/fz/sh_$5.log | cut -c1-300; exit 1; }; node look.mjs /tmp/fz/sh_$5.glb T$id 0.1 $3 $4 12 /tmp/fz/sh_$5.ppm w=200 h=330 views=${6:-front} wall=0 zoom=1.95 > /dev/null 2>&1
