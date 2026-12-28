#!/bin/bash
# check.sh <assembled chapter> <tag> [film ...] : the motion check of e5c4 over the live snapshot, both frames, one after the other; what it found: out/m-<tag>.json and out/m-<tag>-phone.json
cd /home/user/Encounters; D=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move; c=$1; t=$2; shift 2
export CH=e5c4 QUICK=1 PAGES=${PAGES:-2} CHFILE=$c ENC_DIST=/home/user/e55-s208a CHROMIUM_PATH=/opt/pw-browsers/chromium STANCE=1
for f in ${FRAMES:-desk phone}; do [ $f = phone ] && { export FRAME=phone; x=-phone; } || { unset FRAME; x=; }
  OUT=$D/out/m-$t$x.json timeout 1500 sh tools/bslot.sh node tools/filmcheck/filmcheck.mjs "$@" > $D/out/m-$t$x.log 2>&1; echo "EXIT $? $f $(date -u +%H:%M:%S)" >> $D/out/m-$t$x.log; done
