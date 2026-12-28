#!/bin/bash
# at.sh <film.mp4> <out.png> <second> [<second> ...]: pictures of a film at those seconds, full size, one under/beside another as they are (one file a second when only one is asked)
f=$1; o=$2; shift 2; n=0; T=$(mktemp -d); for t in "$@"; do ffmpeg -v error -y -ss $t -i "$f" -frames:v 1 $T/$n.png < /dev/null; n=$((n+1)); done; if [ $n = 1 ]; then mv $T/0.png "$o"; else ffmpeg -v error -y -framerate 1 -i $T/%d.png -vf "tile=${TILE:-${n}x1}:padding=6:color=white" -frames:v 1 "$o" < /dev/null; fi; rm -rf $T
