#!/bin/bash
# own4.sh : NEW GAME pressed and confirmed over a save in another chapter: before (title.diff alone) and after (with the title's work), taking turns, on one quiet machine
export NODE_OPTIONS=; cp -r dist /tmp/new; git apply -R farm-with/work.diff || exit 3; ENC_DISTLINK=1 ENC_NOZIP=1 npm run build > /tmp/plain.txt 2>&1 || { tail -5 /tmp/plain.txt; exit 4; }; cp -r dist /tmp/old; git apply farm-with/work.diff
n=0; one() { local b=$1; shift; n=$((n + 1)); env "$@" NEWGAME=1 ENC_DIST=/tmp/$b OUT=/tmp/o-$n BASE=/tmp/base.json LIMIT=900 AFTER=100 node farm-with/startwait2.mjs 2>&1 | grep "after the press\|DONE ITS\|PAGEERR\|CONSOLE\|DID NOT\|rror" | sed "s/^/$b /" | cut -c1-560; }
one old CH=e5c5 SAVE=room:n,b > /dev/null; for w in 0 3000 done; do one old CH=e5c5 SAVE=room:n,b WAIT=$w; one new CH=e5c5 SAVE=room:n,b WAIT=$w; one new CH=e5c5 SAVE=room:n,b WAIT=$w; one old CH=e5c5 SAVE=room:n,b WAIT=$w; done
for w in 0 3000; do one old CH=e3c5 SAVE= WAIT=$w; one new CH=e3c5 SAVE= WAIT=$w; done
