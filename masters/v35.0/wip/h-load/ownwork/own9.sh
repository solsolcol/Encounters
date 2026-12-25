#!/bin/bash
# own9.sh <what> : MAIN's conditions (a) and (b): no finger held longer than today, no other road slower: the build as it is (old) and with the title's work (new), taking turns, on one quiet machine
export NODE_OPTIONS=; cp -r dist /tmp/new; git apply -R farm-with/work.diff || exit 3; ENC_DISTLINK=1 ENC_NOZIP=1 npm run build > /tmp/plain.txt 2>&1 || { tail -5 /tmp/plain.txt; exit 4; }; cp -r dist /tmp/old; git apply farm-with/work.diff
n=0; w() { local b=$1; shift; n=$((n + 1)); echo "== $b $*"; env "$@" ENC_DIST=/tmp/$b OUT=/tmp/o-$n BASE=/tmp/base.json LIMIT=900 node farm-with/startwait2.mjs 2>&1 | grep "after the press\|DONE ITS\|PAGEERR\|CONSOLE\|DID NOT\|rror" | cut -c1-520; }
p() { local b=$1; shift; echo "== $b $*"; env "$@" ENC_DIST=/tmp/$b BASE=/tmp/base.json node farm-with/pressanswer2.mjs 2>&1 | cut -c1-560; }
pair() { w old "$@"; w new "$@"; }
t() { local b=$1 o=/tmp/t-$1-$RANDOM; shift; echo "== $b $*"; env "$@" ENC_DIST=/tmp/$b OUT=$o BASE=/tmp/base.json timeout 700 node farm-with/titletrace.mjs 2>&1 | tail -n 2 | cut -c1-200; python3 -I farm-with/titleread.py $o 45 16 2>&1 | cut -c1-230 | head -40; rm -rf $o; }
case $1 in
 new4) w old CH=e5c5 SLOW=4 SAVE=room:n,b NEWGAME=1 WAIT=0 > /dev/null; for i in 1 2; do pair CH=e5c5 SLOW=4 SAVE=room:n,b NEWGAME=1 WAIT=0; pair CH=e5c5 SLOW=4 SAVE=room:n,b NEWGAME=1 WAIT=12000; done; pair CH=e5c5 SLOW=4 SAVE=room:n,b NEWGAME=1 WAIT=done;;
 new1) w old CH=e5c5 SLOW=1 SAVE=room:n,b NEWGAME=1 WAIT=0 > /dev/null; for i in 1 2; do pair CH=e5c5 SLOW=1 SAVE=room:n,b NEWGAME=1 WAIT=0; pair CH=e5c5 SLOW=1 SAVE=room:n,b NEWGAME=1 WAIT=6000; pair CH=e5c5 SLOW=1 SAVE=room:n,b NEWGAME=1 WAIT=done; done;;
 list) w old CH=e5c5 SLOW=4 SAVE=room:n,b LIST=ch2 WAIT=0 > /dev/null; for c in ch2 e2c1 e5c4; do pair CH=e5c5 SLOW=4 SAVE=room:n,b LIST=$c WAIT=0; pair CH=e5c5 SLOW=4 SAVE=room:n,b LIST=$c WAIT=done; done;;
 press) p old SLOW=4 SAVE=room:n,b WATCH=60000 AT=0,1000,4000,12000,30000; p new SLOW=4 SAVE=room:n,b WATCH=60000 AT=0,1000,4000,12000,30000; p old SLOW=4 WATCH=40000 AT=0,1000,4000,12000; p new SLOW=4 WATCH=40000 AT=0,1000,4000,12000;;
 trace) w old CH=e5c5 SLOW=1 SAVE=room:n,b WAIT=0 > /dev/null; t old SAVE=room:n,b SLOW=4 WAIT=30000 OPT=saveAhead:0; t new SAVE=room:n,b SLOW=4 WAIT=done; t old CH=ch1 SLOW=4 WAIT=20000; t new CH=ch1 SLOW=4 WAIT=done;;
 cont) w old CH=e5c5 SLOW=1 SAVE=room:n,b WAIT=0 > /dev/null; pair CH=e5c5 SLOW=1 SAVE=room:n,b WAIT=0; pair CH=e5c5 SLOW=1 SAVE=room:n,b WAIT=done; pair CH=e5c5 SLOW=4 SAVE=room:n,b WAIT=0; pair CH=e5c5 SLOW=4 SAVE=room:n,b WAIT=done;;
esac
