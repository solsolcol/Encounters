#!/bin/bash
# own7.sh <what> : the wait and the press, on the build as it is (old) and with the title's work (new), taking turns, on one quiet machine
export NODE_OPTIONS=; cp -r dist /tmp/new; git apply -R farm-with/work.diff || exit 3; ENC_DISTLINK=1 ENC_NOZIP=1 npm run build > /tmp/plain.txt 2>&1 || { tail -5 /tmp/plain.txt; exit 4; }; cp -r dist /tmp/old; git apply farm-with/work.diff
n=0; w() { local b=$1; shift; n=$((n + 1)); echo "== $b $*"; env "$@" ENC_DIST=/tmp/$b OUT=/tmp/o-$n BASE=/tmp/base.json LIMIT=900 node farm-with/startwait2.mjs 2>&1 | grep "after the press\|DONE ITS\|PAGEERR\|CONSOLE\|DID NOT\|rror" | cut -c1-560; }
p() { local b=$1; shift; echo "== $b $*"; env "$@" ENC_DIST=/tmp/$b BASE=/tmp/base.json node farm-with/pressanswer2.mjs 2>&1 | cut -c1-620; }
pair() { w old "$@"; w new "$@"; }
case $1 in
 save4) p old SLOW=4 SAVE=room:n,b WATCH=60000 AT=0,300,1000,2000,4000,8000,15000,30000; p new SLOW=4 SAVE=room:n,b WATCH=60000 AT=0,300,1000,2000,4000,8000,15000,30000;;
 save1) p old SLOW=1 SAVE=room:n,b WATCH=60000 AT=0,300,1000,2000,4000,8000,15000; p new SLOW=1 SAVE=room:n,b WATCH=60000 AT=0,300,1000,2000,4000,8000,15000;;
 open4) p old SLOW=4 WATCH=40000 AT=0,300,1000,2000,4000,8000,15000; p new SLOW=4 WATCH=40000 AT=0,300,1000,2000,4000,8000,15000;;
 wait1) for s in 1 1; do pair CH=e5c5 SLOW=$s WAIT=0; pair CH=e5c5 SLOW=$s WAIT=done; pair CH=e5c5 SLOW=$s SAVE=room:n,b WAIT=0; pair CH=e5c5 SLOW=$s SAVE=room:n,b WAIT=done; done;;
 wait4) pair CH=e5c5 SLOW=4 WAIT=0; pair CH=e5c5 SLOW=4 WAIT=done; pair CH=e5c5 SLOW=4 SAVE=room:n,b WAIT=0; pair CH=e5c5 SLOW=4 SAVE=room:n,b WAIT=done;;
 wait6) pair CH=e5c5 SLOW=6 WAIT=0; pair CH=e5c5 SLOW=6 WAIT=done; pair CH=e5c5 SLOW=6 SAVE=room:n,b WAIT=done;;
 on) pair CH=e5c5 SLOW=1 FROM=e5c4; pair CH=e5c5 SLOW=4 FROM=e5c4;;
 new) pair CH=e5c5 SLOW=1 SAVE=room:n,b NEWGAME=1 WAIT=0; pair CH=e5c5 SLOW=1 SAVE=room:n,b NEWGAME=1 WAIT=done; pair CH=e5c5 SLOW=4 SAVE=room:n,b NEWGAME=1 WAIT=0;;
 rooms) for s in room:n,b,c,l hers:P,1 ask:H,P,X,1,2,3; do pair CH=e5c5 SLOW=1 SAVE=$s WAIT=done; done; pair CH=e5c5 SLOW=1 SAVE=room:n,b NEWGAME=1 WAIT=0; pair CH=e5c5 SLOW=1 SAVE=room:n,b NEWGAME=1 WAIT=done;;
esac
