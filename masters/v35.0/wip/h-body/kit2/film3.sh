#!/bin/bash
# film3.sh <name> <SWAP or -> : the moments the feet, the stand, the walks and his shoulders are judged by, on build 209, phone then desktop
source /root/env.sh; cd /root/enc; n=$1; [ "$2" != "-" ] && export SWAP="$2"; O=/root/h-body/v/$n; mkdir -p $O/phone $O/desk
ENC_DIST=/root/h-body/d209 node tools/gpu/rec.mjs $O/phone open=12-20 open=55-84 open=84-112 knock=3.5-6.4 knock=13-19 endA=154-164 endA=181-184.6 endB=13-16.6 endB=40-43 endB=94-97.2 endC=19.4-23 endD=111-115 endD=129-133.8 endD=152-155 endD=166.4-175 mirror=0.4-4 2>&1 | tail -n 2
DESK=1 ENC_DIST=/root/h-body/d209 node tools/gpu/rec.mjs $O/desk endD=166.4-175 endA=181-184.6 knock=3.5-6.4 endD=111-115 endD=152-155 open=60-80 2>&1 | tail -n 2
