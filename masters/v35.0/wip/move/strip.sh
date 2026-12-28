#!/bin/bash
# strip.sh <film.mp4> <out.jpg> <t0> <step> [n] [cols]: moving strip, the picture without its bars, numbered by nothing: a phone's 8 pictures 4 across, a desktop's 6 two across
f=$1; o=$2; t=$3; d=$4; w=$(ffprobe -v error -show_entries stream=width -of csv=p=0 "$f"); if [ "$w" = 780 ]; then n=${5:-8}; c=${6:-4}; F="crop=780:1316:0:186,scale=${W:-470}:-2"; else n=${5:-6}; c=${6:-2}; F="crop=1280:562:0:79,scale=${W:-960}:-2"; fi
T=$(mktemp -d); for i in $(seq 0 $((n-1))); do x=$(python3 -c "print(round(($t+$i*$d)*30)/30)"); ffmpeg -v error -y -ss $x -i "$f" -frames:v 1 -vf "$F" $T/$i.png < /dev/null; done
r=$(( (n + c - 1) / c )); ffmpeg -v error -y -framerate 1 -i $T/%d.png -vf "tile=${c}x${r}:padding=6:color=white" -frames:v 1 -q:v 2 "$o" < /dev/null; rm -rf $T
