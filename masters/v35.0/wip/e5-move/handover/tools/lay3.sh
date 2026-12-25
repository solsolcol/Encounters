#!/bin/bash
# lay3.sh <chapter> <recipe.py> ... : the chapter from its base in t3 with the recipes of r/ laid in order, put together; its sum
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move; T=$W/t3; C=$1; shift; case $C in e4c5) V=masters/v28.0;; e4c3) V=masters/v26.0;; e4c2) V=masters/v25.0;; e4c1) V=masters/up/e4c1;; esac
cd $T; git checkout -q base -- $V src/chapters/e4/$C.js; for r in "$@"; do sed "s#/root/e5[mn]/tree#$T#g" $W/r/$r > $W/r/.now.py; cp $W/r/people1.py $W/r/people1.py 2>/dev/null; (cd $W/r && python3 .now.py) || exit 1; done; python3 -I tools/assemble.py --chapter $C 2>&1 | tail -1 | cut -c1-160; node --check src/chapters/e4/$C.js && echo "$C $(sha1sum src/chapters/e4/$C.js | cut -c1-12)"
