#!/bin/bash
# fcall.sh <chapter file> <tag>: the motion check's own words on every film, both frames, a film a process
. /root/pla/env.sh; cd /root/pla/fc; mkdir -p ../out; for fr in desk phone; do for f in intro fence turn endA endB endC endD endAhold; do echo "$fr $f"; done; done | xargs -P 10 -L 1 bash -c 'x=; [ $1 = phone ] && export FRAME=phone && x=-phone; LIST=1 STAND=1 timeout 400 nice -n 5 node --max-old-space-size=3000 fc.mjs '$1' '$2'-$2 $2 > ../out/fc-'$2'-$2$x.log 2>&1' _
echo ALL > ../out/fc-$2.done
