#!/bin/bash
# still.sh <file.js> <out folder> <phone|desk> <seconds between stills> <film>=<from>-<to> ... : stills of a cut of mine, as a player sees them, drawn here in software through the two slots; out/e5c1/page/<film>-<screen>-<seconds>.jpg
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move; F=$1 O=$2 S=$3 E=$4; shift 4; mkdir -p $O; cd $W/tree; I=(); for x in "$@"; do r=${x#*=}; I+=("e5c1:$x#$(echo "${r%%-*} * 10" | bc | cut -d. -f1)"); done
export ENC_DIST=$(ls -d /home/user/e55-s2*a | tail -1) CHFILE=$F STILL=$E OUTW=0 BLIND=1 SHOT=3 CHROMIUM_PATH=/opt/pw-browsers/chromium; if [ $S = desk ]; then export DESK=1 DPR=1; else export DPR=2; fi
sh tools/bslot.sh timeout 900 node farm-with/filmpart.mjs $O "${I[@]}" 2>&1 | grep -v "STANDS READY" | cut -c1-300
