#!/bin/bash
# walkb.sh <chapter> <chapter file>: the movers' cut without my hand, both pages: w5/base-<p|d>.json
N=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam; c=$1; O=$N/ch/$c/w5; D=$(ls -d /home/user/e55-s2* | tail -1); cd /home/user/Encounters
for q in "p 390 844" "d 1280 720"; do set -- $q; LIFE='{"*":{"place":0.0001}}' ENC_ROOT=/home/user/Encounters ENC_DIST=$D GAME=$N/ch/game.js CHFILE=$F BONES=0 VW=$2 VH=$3 timeout 900 node $N/run/walk5.mjs $c $O/base-$1.json > $O/base-$1.log 2>&1; done; echo BASED >> $O/done
