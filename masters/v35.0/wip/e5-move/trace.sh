#!/bin/bash
# trace.sh <key> <assembled.js> <out.json> [snapshot]: the lens of every film ten times a second, by the inventory's own way (plain Node, no browser); the build is symlinks, nothing kept alive
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move; B=${4:-$(ls -d /home/user/e55-s2*a | tail -1)}; D=$W/ds-$$; cp -rs $B $D; f=$(ls $D/assets | grep "^$1\.[0-9a-f]*\.js$"); unlink $D/assets/$f; cp $2 $D/assets/$f
ENC_ROOT=/home/user/Encounters ENC_DIST=$D TRACE=$3 INV_PAGE=$HOME/.cache/enc-net/page.mjs timeout 900 node --max-old-space-size=4000 $W/invtrace.mjs $1 2>&1 | cut -c1-200; case "$D" in $W/ds-[0-9]*) find "$D" -depth -delete;; esac
