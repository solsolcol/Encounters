#!/bin/bash
# strip2.sh <film.mp4> <out.jpg> <t0> <step> [n] [cols]: a moving strip without the bars, whatever size the film was brought home in
f=$1; o=$2; t=$3; d=$4; w=$(ffprobe -v error -show_entries stream=width -of csv=p=0 "$f"); case $w in 540) n=${5:-10}; c=${6:-5}; F="crop=540:911:0:128,scale=${W:-440}:-2";; 780) n=${5:-10}; c=${6:-5}; F="crop=780:1316:0:186,scale=${W:-440}:-2";; 960) n=${5:-12}; c=${6:-3}; F="crop=960:420:0:60,scale=${W:-760}:-2";; *) n=${5:-12}; c=${6:-3}; F="crop=1280:562:0:79,scale=${W:-760}:-2";; esac
T=$(mktemp -d); for i in $(seq 0 $((n-1))); do x=$(python3 -c "print(round(($t+$i*$d)*30)/30)"); ffmpeg -v error -y -ss $x -i "$f" -frames:v 1 -vf "$F" $T/$i.png < /dev/null; done
r=$(( (n + c - 1) / c )); ffmpeg -v error -y -framerate 1 -i $T/%d.png -vf "tile=${c}x${r}:padding=6:color=white" -frames:v 1 -q:v 2 "$o" < /dev/null; rm -rf "${T:?}"
