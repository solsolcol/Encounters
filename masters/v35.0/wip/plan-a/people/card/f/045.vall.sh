#!/bin/bash
# vall.sh <tag> <chapter file> [CH=e5c4]: the check's own words on every film, both frames, eight at a time, in the background -> out/fc-<tag>-<film>[-phone].log, out/fc-<tag>.done
T=$1; F=$2; . /root/pla/env.sh; export CH=${CH:-e5c4}; rm -f /root/pla/out/fc-$T-*.log /root/pla/out/fc-$T.done; FI=${FILMS:-"fence turn endA endB endC endD endAhold"}
(setsid nohup bash -c 'cd /root/pla/fc; for x in desk phone; do for f in '"$FI"'; do echo $x $f; done; done | xargs -P 8 -L 1 bash -c '"'"'e=; [ $1 = phone ] && export FRAME=phone && e=-phone; LIST=1 STAND=1 timeout 300 node --max-old-space-size=3000 fc.mjs '$F' '$T'-$2 $2 > ../out/fc-'$T'-$2$e.log 2>&1'"'"' _; echo > /root/pla/out/fc-'$T'.done' > /dev/null 2>&1 &)
