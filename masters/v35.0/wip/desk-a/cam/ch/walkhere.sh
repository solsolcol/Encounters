#!/bin/bash
# walkhere.sh <chapter> <file> <name> : both screens of every film stepped on this machine, one after the other, no browser: ch/<chapter>/w5/<name>-<p|d>.json
L=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-a/cam; O=$L/ch/$1/w5; mkdir -p $O; cd /home/user/Encounters; D=$(ls -d /home/user/e55-s2* | tail -1)
for q in "p 390 844" "d 1280 720"; do set -- $1 $2 $3 $q; [ -n "$LIFE_" ] && export LIFE="$LIFE_"; CHFILE=$2 ENC_DIST=$D VW=$5 VH=$6 timeout 900 nice -n 5 node tools/lens/walk.mjs $1 $O/$3-$4.json > $O/$3-$4.log 2>&1; echo "EXIT $?" >> $O/$3-$4.log; done
