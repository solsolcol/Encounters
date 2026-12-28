#!/bin/bash
# tracks.sh <film> <phone|desk> "<seconds>" [who,who] [T names]: where everybody stands at those seconds (no card, 20 s)
S=/tmp/claude-0/s/917798009212/scratchpad; cd $S/ag/dir/tree; W=null; [ -n "$4" ] && W="[\"$(echo $4 | sed 's/,/","/g')\"]"; TT=null; [ -n "$5" ] && TT="[\"$(echo $5 | sed 's/,/","/g')\"]"
TRY="{\"film\":\"$1\",\"at\":[$(echo $3 | tr ' ' ',')],\"who\":$W,\"T\":$TT}" CH=e5c4 CHFILE=src/chapters/e5/e5c4.js ENC_DIST=dist FRAME=$2 timeout 200 node tools/filmcheck/ask.mjs $S/ag/dir/w/tracks.js 2>&1
