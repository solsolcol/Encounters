#!/bin/bash
# shoot.sh <new|old> <chapter> <film=from-to> [every]: stills of a stretch of a film, phone, full size
P=$(cd "$(dirname "$0")/.." && pwd); cd $P/shoot; D=$P/dist; [ $1 = new ] && D=$P/distw; export ENC_DIST=$D STILL=${4:-0.5} BLIND=1 OUTW=0 SHOT=3 DPR=2 CHROMIUM_PATH=/opt/pw-browsers/chromium; [ -n "$DESKTOP" ] && export DESK=1 DPR=1
O=out/${OUTN:-$1}; mkdir -p $O; sh /home/user/Encounters/tools/bslot.sh node farm-with/filmpart.mjs $O "$2:$3#1" 2>&1 | cut -c1-300 > out/$1-$2-${3%%=*}.log; tail -n 3 out/$1-$2-${3%%=*}.log
