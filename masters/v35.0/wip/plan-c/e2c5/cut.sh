#!/bin/bash
# cut.sh · e2c5's whole parcel over the live chapter: the mends that were judged, the walkers, the lists, the rows
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/e2c5; cd $W/p; git add -A -N .; git diff 82754aa -- src/chapters/e2/e2c5.js masters/up/e2c5 tools/net/allow/e2c5-mend.json tools/filmcheck/e2c5 > $W/e2c5.diff; cd /home/user/Encounters && git apply --check $W/e2c5.diff && echo "lies on $(git log -1 --format=%h): $(wc -c < $W/e2c5.diff) bytes, $(grep -c '^+++ ' $W/e2c5.diff) files, the chapter $(sha1sum $W/p/src/chapters/e2/e2c5.js | cut -c1-12)"
