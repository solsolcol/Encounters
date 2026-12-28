#!/bin/bash
# sheet.sh <film.mp4> <out.jpg> <t0> <step> <n> <cols> [width]: pictures of a film at even seconds, side by side
f=$1; o=$2; T=$(mktemp -d); for i in $(seq 0 $(($5-1))); do x=$(python3 -c "print(round(($3+$i*$4)*30)/30)"); ffmpeg -v error -y -ss $x -i "$f" -frames:v 1 -vf "scale=${7:-640}:-2" $T/$i.png < /dev/null; done; r=$(( ($5 + $6 - 1) / $6 )); ffmpeg -v error -y -framerate 1 -i $T/%d.png -vf "tile=${6}x${r}:padding=6:color=white" -frames:v 1 -q:v 3 "$o" < /dev/null; rm -rf "${T:?}"
