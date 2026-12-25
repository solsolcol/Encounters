#!/bin/bash
# full.sh <out dir> <phone|desk> ch:film:t ... : before and after, the same second, every pixel (phone side by side; desktop one over the other)
L=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam; o=$L/pic/$1; s=$2; shift 2; mkdir -p $o
for q in "$@"; do IFS=: read c f t <<< "$q"; F=hstack; P="iw+14:ih:0:0:white"; [ $s = desk ] && F=vstack && P="iw:ih+10:0:0:white"
 ffmpeg -loglevel error -y -ss $t -i $L/films/film-before/$c/$f-$s.mp4 -ss $t -i $L/films/film-after/$c/$f-$s.mp4 -filter_complex "[0:v]pad=$P[a];[a][1:v]$F=inputs=2" -frames:v 1 -q:v 3 $o/$c-$f-$s-$(printf %05.1f $t).jpg; done; ls $o | tr '\n' ' '
