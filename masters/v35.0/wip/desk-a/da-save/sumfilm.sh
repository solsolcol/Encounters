#!/bin/bash
# sumfilm.sh <dist> <out> <phone|desk> [film ...] : every film of a build, six pictures a second, for the eye and for pairs
source /root/env.sh; cd /root/enc; export POOL=0 FPS=6 PIECE=120; if [ "$3" = desk ]; then export DESK=1 OUTW=1000; else export OUTW=468; fi; L="${@:4}"; [ -n "$L" ] || L="open knock knockB mirror mirrorB glimpse1 glimpse2 glimpse3 endA endAp endB endC endD close"
ENC_DIST=$1 node tools/gpu/rec.mjs $2 $L > $2.txt 2>&1; echo FILMED >> $2.txt
