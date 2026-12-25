#!/bin/bash
# own8.sh <what> : the wait before and after a small piece, taking turns, on one quiet machine (work.diff is the piece)
export NODE_OPTIONS=; cp -r dist /tmp/new; git apply -R farm-with/work.diff || exit 3; ENC_DISTLINK=1 ENC_NOZIP=1 npm run build > /tmp/plain.txt 2>&1 || { tail -5 /tmp/plain.txt; exit 4; }; cp -r dist /tmp/old; git apply farm-with/work.diff
n=0; w() { local b=$1; shift; n=$((n + 1)); echo "== $b $*"; env "$@" ENC_DIST=/tmp/$b OUT=/tmp/o-$n BASE=/tmp/base.json LIMIT=900 node farm-with/startwait2.mjs 2>&1 | grep "after the press\|PAGEERR\|CONSOLE\|DID NOT\|rror" | cut -c1-560; }
turns() { w old "$@"; w new "$@"; w new "$@"; w old "$@"; }
case $1 in
 one) turns CH=e5c5 SLOW=1; turns CH=e5c5 SLOW=1 SAVE=room:n,b;;
 four) turns CH=e5c5 SLOW=4; w old CH=e5c5 SLOW=4 SAVE=room:n,b; w new CH=e5c5 SLOW=4 SAVE=room:n,b;;
 six) turns CH=e5c5 SLOW=6;;
 on) turns CH=e5c5 SLOW=1 FROM=e5c4; w old CH=e5c5 SLOW=4 FROM=e5c4; w new CH=e5c5 SLOW=4 FROM=e5c4;;
esac
