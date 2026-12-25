#!/bin/bash
# walks.sh <chapter> [today|mine|both] : every film of it stepped, a phone's page and a desktop's, two at a time: w5/<today|mine>-<p|d>.json
N=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam; c=$1; w=${2:-both}; O=$N/ch/$c/w5; mkdir -p $O; cd /home/user/Encounters; T=$N/tip4/$c.js; D=$(ls -d /home/user/e55-s2* /home/user/Encounters/dist 2>/dev/null | head -1)
[ -f $T ] || cp $(ls $D/assets/$c.*.js) $T
one() { local n=$1 f=$2 v=$3 h=$4 q=$5 life=$6; ENC_ROOT=/home/user/Encounters ENC_DIST=$D GAME=$N/ch/game.js CHFILE=$f BONES=0 VW=$v VH=$h ${life:+env LIFE=$life} timeout 900 node $N/run/walk5.mjs $c $O/$n-$q.json > $O/$n-$q.log 2>&1; }
export -f one; export O D N c
for q in "p 390 844" "d 1280 720"; do set -- $q; { [ $w != mine ] && { one today $T $2 $3 $1 '{"*":{"place":0.0001}}' & }; [ $w != today ] && { one mine $N/ch/$c/mine.js $2 $3 $1 & }; wait; }; done; echo WALKED > $O/done
