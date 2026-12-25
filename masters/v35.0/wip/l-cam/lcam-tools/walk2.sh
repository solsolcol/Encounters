#!/bin/bash
# walk2.sh <key> <name> [ONLY]: my version of a chapter stepped with the newest engine and the seam's mends, both screens: ch/<key>/w5/<name>-<p|d>.json
L=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam; cd /home/user/Encounters; D=$(ls -d /home/user/e55-s2* | tail -1); [ -n "$3" ] && export ONLY=$3
for q in "p 390 844" "d 1280 720"; do set -- $1 $2 "$3" $q; GAME=/root/lcam/seam2/game.js CHFILE=$L/ch/$1/mine.js ENC_DIST=$D VW=$5 VH=$6 timeout 900 nice -n 5 env ENC_ROOT=/home/user/Encounters node /root/lcam/walkp.mjs $1 $L/ch/$1/w5/$2-$4.json > $L/ch/$1/w5/$2-$4.log 2>&1; done; echo DONE >> $L/ch/$1/w5/$2-d.log
