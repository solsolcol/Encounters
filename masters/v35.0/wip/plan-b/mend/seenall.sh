#!/bin/bash
# seenall.sh : the count of every mended chapter, one after another, gently
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend; cd /home/user/Encounters; for x in "$@"; do set -- $x; nice -n 8 timeout 900 node tools/net/seen.mjs $1 --new $2 --build $(ls -d /home/user/e55-s2* | tail -1) --jobs 1 > $P/cnt-$1.txt 2>&1; echo "EXIT $?" >> $P/cnt-$1.txt; done
