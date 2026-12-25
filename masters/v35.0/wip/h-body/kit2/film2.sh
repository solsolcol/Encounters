#!/bin/bash
# film2.sh <name> <SWAP or -> : the moments of the four faults, phone and desktop, one recorder after the other: /root/h-body/v/<name>/phone and /desk
source /root/env.sh; cd /root/enc; n=$1; [ "$2" != "-" ] && export SWAP="$2"; O=/root/h-body/v/$n; mkdir -p $O/phone $O/desk
ENC_DIST=/root/dist node tools/gpu/rec.mjs $O/phone knock=3.5-6.4 endA=154-164 endA=181-184.6 endB=13-16.6 endB=40-43 endB=94-97.2 endC=19.4-23 endD=111-115 endD=129-133.8 endD=152-155 endD=166.4-175 mirror=0.4-4 2>&1 | tail -n 2
DESK=1 ENC_DIST=/root/dist node tools/gpu/rec.mjs $O/desk endD=166.4-175 endA=181-184.6 knock=3.5-6.4 endD=111-115 endD=152-155 2>&1 | tail -n 2
