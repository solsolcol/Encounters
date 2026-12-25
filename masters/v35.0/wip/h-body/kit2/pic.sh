#!/bin/bash
source /root/env.sh; cd /root/h-body/new; M="open=72.5-72.54 open=70.9-70.94 endD=129.3-129.34 endB=52-52.04"
rm -rf ../s; mkdir -p ../s/old ../s/new; ENC_DIST=/root/dist node tools/gpu/rec.mjs /root/h-body/s/old $M > ../s/old.txt 2>&1; ENC_DIST=/root/h-body/new/dist CHFILE=/root/h-body/ch1.js node tools/gpu/rec.mjs /root/h-body/s/new $M > ../s/new.txt 2>&1
for d in old new; do for q in ../s/$d/*.mp4; do ffmpeg -loglevel error -y -i $q -frames:v 1 -q:v 2 ${q%.mp4}.jpg; done; done; ls ../s/*/*.jpg; echo PICS
