#!/bin/bash
# own6.sh : is a press in the first seconds really lost? the same presses by the browser's own tap maker and by a mouse, on the build as it is
export NODE_OPTIONS=; one() { echo "== $*"; env "$@" ENC_DIST=dist BASE=/tmp/base.json node farm-with/pressanswer2.mjs 2>&1 | cut -c1-620; }
case $1 in
 tap) one SLOW=4 AT=0,300,700,1200,2000,3000,5000; one SLOW=4 CH=e5c5 AT=300,2000,4000,6000,9000,14000;;
 mouse) one MOUSE=1 SLOW=4 AT=0,300,700,1200,2000,3000,5000; one MOUSE=1 SLOW=4 CH=e5c5 AT=300,2000,4000,6000,9000,14000;;
 save) one MOUSE=1 SLOW=4 SAVE=room:n,b AT=700,3000,8000,15000; one MOUSE=1 SLOW=4 SAVE=T:0 SCH=e4c3 AT=3000,9000;;
esac
