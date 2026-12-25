#!/bin/bash
# own5.sh <what> : START pressed in the first seconds, on the build as it is (old) and with the title's work (new), on one quiet machine
export NODE_OPTIONS=; cp -r dist /tmp/new; git apply -R farm-with/work.diff || exit 3; ENC_DISTLINK=1 ENC_NOZIP=1 npm run build > /tmp/plain.txt 2>&1 || { tail -5 /tmp/plain.txt; exit 4; }; cp -r dist /tmp/old; git apply farm-with/work.diff
one() { local b=$1; shift; echo "== $b $*"; env "$@" ENC_DIST=/tmp/$b BASE=/tmp/base.json node farm-with/pressanswer2.mjs 2>&1 | cut -c1-520; }
case $1 in
 open4) one old SLOW=4; one new SLOW=4;;
 open6) one old SLOW=6; one new SLOW=6;;
 save) one old SLOW=4 SAVE=room:n,b; one new SLOW=4 SAVE=room:n,b;;
 finale) one old SLOW=4 CH=e5c5; one new SLOW=4 CH=e5c5;;
esac
