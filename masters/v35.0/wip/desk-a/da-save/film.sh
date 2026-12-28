#!/bin/bash
# film.sh <dist> <out folder> film=from-to ... : those seconds of that build filmed (DESK=1 a desktop's)
source /root/env.sh; cd /root/enc; export OUTW=${OUTW:-$([ -n "$DESK" ] && echo 1000 || echo 468)}; ENC_DIST=$1 POOL=0 node tools/gpu/rec.mjs $2 ${@:3} > $2.$(echo "$3" | tr -d '=-' | cut -c1-12).txt 2>&1
