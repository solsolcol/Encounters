#!/bin/bash
# hold2.sh <chapter> <film> <asset> <second> ... : a body that lands in the middle of a film: what is made then, today and mended
O=${FARM_OUT:-/tmp}; while [ $# -ge 4 ]; do k=$1; e=src/chapters/${k:0:2}/$k.js; bash farm-with/laid.sh $k || exit 1; for w in today mended; do C=""; [ $w = mended ] && C=$e; CHFILE=$C HOLD=$3:$4 FRAME=phone PAGES=1 timeout 900 node farm-with/firsts.mjs $k $2 2>&1 | cut -c1-230 | sed "s/^/$k $2 $3 $w: /"; done; shift 4; done
