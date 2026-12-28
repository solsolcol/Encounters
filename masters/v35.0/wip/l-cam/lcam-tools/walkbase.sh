#!/bin/bash
# walkbase.sh <key>: the chapter as it will stand under my camera, its lens and everybody's head stepped: ch/<key>/w5/base-<p|d>.json
L=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam; mkdir -p $L/ch/$1/w5; cd /home/user/Encounters; D=$(ls -d /home/user/e55-s2* | tail -1); export LIFE='{"*":{"place":0.0001}}'
for q in "p 390 844" "d 1280 720"; do set -- $1 $q; CHFILE=$L/ch/$1/base.js ENC_DIST=$D VW=$3 VH=$4 timeout 900 nice -n 5 node tools/lens/walk.mjs $1 $L/ch/$1/w5/base-$2.json > $L/ch/$1/w5/base-$2.log 2>&1; done; echo DONE >> $L/ch/$1/w5/base-d.log
