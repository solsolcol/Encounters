#!/bin/bash
# filmc.sh <chapter> <name> <chapter file> <films...> : the films as a player gets them, phone and desktop, a page each (recany.mjs)
. /root/env.sh; cd /root/e5n/tree; C=$1; N=$2; F=$3; shift 3; O=/root/e5n/films/$N; mkdir -p $O
for f in "$@"; do for d in "" 1; do (DESK=$d SHOT=60 ENC_DIST=/root/farm/base/dist CHFILE=$F timeout 1200 node tools/gpu/recany.mjs $O $C:$f > $O/log-$f-${d:-0}.txt 2>&1) & done; done; wait; ls $O/$C/*.mp4 | wc -l; echo FILM_DONE
