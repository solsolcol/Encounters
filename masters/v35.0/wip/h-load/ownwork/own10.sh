#!/bin/bash
# own10.sh <what> : THE SMALLER PIECE: the whole set with nothing done on the title (its two switches off) against the build as it is, taking turns, on one quiet machine: is the press answered sooner by what is left?
export NODE_OPTIONS=; cp -r dist /tmp/new; git apply -R farm-with/work.diff || exit 3; ENC_DISTLINK=1 ENC_NOZIP=1 npm run build > /tmp/plain.txt 2>&1 || { tail -5 /tmp/plain.txt; exit 4; }; cp -r dist /tmp/old; git apply farm-with/work.diff
n=0; OFF=titleWarm:0,saveAhead:0; w() { local b=$1; shift; n=$((n + 1)); echo "== $b $*"; env "$@" ENC_DIST=/tmp/$b OUT=/tmp/o-$n BASE=/tmp/base.json LIMIT=900 node farm-with/startwait2.mjs 2>&1 | grep "after the press\|PAGEERR\|CONSOLE\|DID NOT\|rror" | cut -c1-420; }
pair() { w old "$@"; w new "$@" OPT=$OFF; w new "$@" OPT=$OFF; w old "$@"; }
case $1 in
 off4) w old CH=e5c5 SLOW=4 WAIT=0 > /dev/null; pair CH=e5c5 SLOW=4 WAIT=0; w old CH=e5c5 SLOW=4 SAVE=room:n,b WAIT=0 > /dev/null; pair CH=e5c5 SLOW=4 SAVE=room:n,b WAIT=0;;
 off1) w old CH=e5c5 SLOW=1 WAIT=0 > /dev/null; pair CH=e5c5 SLOW=1 WAIT=0; w old CH=e5c5 SLOW=1 SAVE=room:n,b WAIT=0 > /dev/null; pair CH=e5c5 SLOW=1 SAVE=room:n,b WAIT=0;;
 offroads) w old CH=e5c5 SLOW=4 FROM=e5c4 > /dev/null; pair CH=e5c5 SLOW=4 FROM=e5c4; w old CH=e5c5 SLOW=4 SAVE=room:n,b NEWGAME=1 WAIT=0 > /dev/null; pair CH=e5c5 SLOW=4 SAVE=room:n,b NEWGAME=1 WAIT=0; pair CH=e5c5 SLOW=4 SAVE=room:n,b LIST=ch2 WAIT=0;;
esac
