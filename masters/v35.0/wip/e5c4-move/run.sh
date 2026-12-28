#!/bin/bash
# run.sh <chapter file> <tag> [film ...]: the motion check's own page function in plain Node over the newest snapshot of a build (they are cleared as new ones come); FRAME=phone; words in out/n-<tag>.log
D=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move; export ENC_DIST=${ENC_DIST:-$(ls -d /home/user/e55-s*/index.html /home/user/Encounters/dist/index.html 2>/dev/null | grep s[0-9] | sort -V | tail -1 | xargs dirname)}
c=$1; t=$2; shift 2; [ "$FRAME" = phone ] && x=-phone; cd $D/node; LIST=1 STAND=1 timeout ${SECS:-110} node --max-old-space-size=3000 fc.mjs $c $t "$@" > $D/out/n-$t$x.log 2>&1; grep -v "stoops\|head 0" $D/out/n-$t$x.log | cut -c1-${W:-165}
