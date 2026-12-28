#!/bin/bash
# shot.sh <old|new|a folder of a build> <out folder name> <phone|desk> <what=seconds> ... : a few moments of e5c4 at full size, drawn as a real card draws them, one browser at a time
H=/tmp/claude-0/s/917798009212/scratchpad/ag/heads; B=$1; O=$2; F=$3; shift 3; case $B in old) D=/home/user/live257/dist;; new) D=$H/tree/dist;; *) D=$B;; esac
[ -d "$D" ] || D=/home/user/live257; cd $H/tree; . "$(sh tools/lab/fine.sh)"; mkdir -p $H/pic/$O; DK=; [ $F = desk ] && DK=1
flock /tmp/fine.lock sh tools/bslot.sh env ENC_DIST=$D DESK=$DK OUT=$H/pic/$O timeout ${LIMIT:-1500} node tools/gpu/hsame.mjs e5c4 "$@" 2>&1 | tail -n ${TAIL:-14} | cut -c1-600
