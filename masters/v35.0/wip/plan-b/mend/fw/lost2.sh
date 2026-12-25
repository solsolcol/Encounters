#!/bin/bash
# lost2.sh <chapter> <film=second> ... : the lost context in the middle of a film: today's chapter, then the mended one, a phone's page; and the mended one a desktop's
k=$1; shift; O=${FARM_OUT:-/tmp}; e=src/chapters/${k:0:2}/$k.js; bash farm-with/laid.sh $k || exit 1
FRAME=phone OUT=$O/today timeout 1500 node farm-with/lost.mjs $k "$@" 2>&1 | grep -v reached | sed 's/^/today  /' | cut -c1-230
CHFILE=$e FRAME=phone OUT=$O/mended timeout 1500 node farm-with/lost.mjs $k "$@" 2>&1 | grep -v reached | sed 's/^/mended /' | cut -c1-230
CHFILE=$e OUT=$O/mended-desk timeout 1500 node farm-with/lost.mjs $k "$@" 2>&1 | grep -v reached | sed 's/^/mended /' | cut -c1-230
