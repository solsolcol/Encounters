#!/bin/bash
# own.sh <chapter> <rounds> <speed> : the page's own work between START and the first picture, before and after the patch, on one quiet machine, taking turns. (The build with the patch is in dist/ already; the one without it is made here from the same commit)
CH=$1; N=${2:-3}; V=${3:-1}; export NODE_OPTIONS=
cp -r dist /tmp/new; git stash -q || exit 3; ENC_DISTLINK=1 ENC_NOZIP=1 npm run build > /tmp/plain.txt 2>&1 || { tail -5 /tmp/plain.txt; exit 4; }; cp -r dist /tmp/old; git stash pop -q; ls /tmp/new/assets/game.*.js /tmp/old/assets/game.*.js
one() { env CH=$CH SLOW=$V ENC_DIST=/tmp/$1 OUT=/tmp/o-$1-$2 LIMIT=900 AFTER=100 node farm-with/startwait2.mjs 2>&1 | grep "after the press\|PAGEERR\|CONSOLE\|DID NOT\|rror" | sed "s/^/$1 /" | cut -c1-600; }
for r in $(seq 1 $N); do if [ $((r % 2)) = 1 ]; then one old $r; one new $r; else one new $r; one old $r; fi; done
