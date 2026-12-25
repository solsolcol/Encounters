#!/bin/bash
# own2.sh <start|continue|from|other> : the title's work, before and after, on one quiet machine, taking turns. (The build with the patch is in dist/ already; the one without it is made here from the same commit)
export NODE_OPTIONS=; cp -r dist /tmp/new; git stash -q || exit 3; ENC_DISTLINK=1 ENC_NOZIP=1 npm run build > /tmp/plain.txt 2>&1 || { tail -5 /tmp/plain.txt; exit 4; }; cp -r dist /tmp/old; git stash pop -q; ls /tmp/new/assets/game.*.js /tmp/old/assets/game.*.js
n=0; one() { local b=$1; shift; n=$((n + 1)); env "$@" ENC_DIST=/tmp/$b OUT=/tmp/o-$n BASE=/tmp/base.json LIMIT=900 AFTER=100 node farm-with/startwait2.mjs 2>&1 | grep "after the press\|DONE ITS\|PAGEERR\|CONSOLE\|DID NOT\|rror" | sed "s/^/$b /" | cut -c1-600; }
case $1 in
 start) one old WAIT=0; one new WAIT=0; one new WAIT=1000; one old WAIT=1000; one new WAIT=done; one old WAIT=0; one new WAIT=0; one new WAIT=done;;
 continue) one old SAVE=room:n,b; for s in room:n,b,c,l ask:H,P,X,1,2,3; do one old SAVE=$s; one new SAVE=$s; one new SAVE=$s WAIT=done; done;;
 from) one old FROM=e5c4; one new FROM=e5c4; one new FROM=e5c4; one old FROM=e5c4;;
 other) for c in ch1 e4c3; do one old CH=$c WAIT=0; one new CH=$c WAIT=0; one new CH=$c WAIT=1000; one old CH=$c WAIT=1000; one new CH=$c WAIT=done; done;;
esac
