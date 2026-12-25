#!/bin/bash
# strips.sh <name> <new|old> [NN ...]: a moving strip a pair (pairs.txt: number, film, screen, first second, step): eight pictures of a phone (4 x 2), six of a desktop (2 x 3)
cd /root/e44; mkdir -p pairs; c=$1; as=$2; shift 2
while read n f s t d; do [ -n "$*" ] && ! echo " $* " | grep -q " $n " && continue; v=films/$c/e4c4/$f-$s.mp4; [ -s $v ] || { echo "no $v"; continue; }; rm -rf /tmp/st.$n.$as; mkdir -p /tmp/st.$n.$as; k=8; F="crop=780:1316:0:186,scale=390:658"; T="4x2"; [ $s = desk ] && { k=6; F="crop=1280:562:0:79,scale=960:422"; T="2x3"; }
for i in $(seq 0 $((k-1))); do x=$(python3 -c "print(round(($t+$i*$d)*30)/30)"); ffmpeg -v error -y -ss $x -i $v -frames:v 1 -vf "$F" /tmp/st.$n.$as/$i.png < /dev/null; done
ffmpeg -v error -y -framerate 1 -i /tmp/st.$n.$as/%d.png -vf "tile=$T:padding=6:color=white" -frames:v 1 -q:v 2 pairs/$n-$as.jpg < /dev/null; rm -rf /tmp/st.$n.$as; done < pairs.txt
