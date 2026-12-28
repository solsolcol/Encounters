#!/bin/bash
# tr.sh <chapter> <film> <phone|desk>: a trial film of an older chapter with its declaration, in Node
L=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam; cd $L/run; [ $3 = desk ] && export VW=1280 VH=720
ENC_ROOT=/home/user/Encounters ENC_DIST=/home/user/e55-s210a GAME=$L/ch/game.js LIFE=$L/ch/tr/$1.life.json ONLY=$2 BONES=0 timeout 900 node --max-old-space-size=2600 walk.mjs $1 $L/ch/tr/$1-$3.json > $L/ch/tr/$1-$3.log 2>&1
