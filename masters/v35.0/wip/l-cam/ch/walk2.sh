#!/bin/bash
# walk2.sh <chapter> <base|mine> <phone|desk> [films]: one side, one page
L=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam; cd $L/run; [ $3 = desk ] && export VW=1280 VH=720; [ -n "$4" ] && export ONLY=$4
ENC_ROOT=/home/user/Encounters ENC_DIST=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam/ch/dA GAME=$L/ch/game.js CHFILE=$L/ch/$1/$2.js BONES=${BONES:-1} timeout 900 node --max-old-space-size=3000 walk.mjs $1 $L/ch/$1/w/$2-$3.json > $L/ch/$1/w/$2-$3.log 2>&1; tail -1 $L/ch/$1/w/$2-$3.log | cut -c1-260
