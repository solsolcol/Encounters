#!/bin/bash
# invrun.sh <key> <assembled.js> [folder of records]: the real guard (tools/inventory.mjs --run) on one of my chapters; the build is symlinks
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move; I=${3:-$W/inv}; B=$(ls -d /home/user/e55-s2*a | tail -1); D=$W/ds-$$; cp -rs $B $D; f=$(ls $D/assets | grep "^$1\.[0-9a-f]*\.js$"); unlink $D/assets/$f; cp $2 $D/assets/$f
cd /home/user/Encounters; TMPDIR=$W/run timeout 1200 node tools/inventory.mjs $1 --run --src $2 --dist $D --into $I 2>&1 | cut -c1-260; case "$D" in $W/ds-[0-9]*) find "$D" -depth -delete;; esac
