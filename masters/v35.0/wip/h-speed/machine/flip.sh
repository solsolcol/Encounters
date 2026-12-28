#!/bin/bash
# flip.sh <tree> : the milliseconds with the rule and without it, by turns in one run, at a mid phone's speed
source /root/enc/tools/gpu/env.sh; cd /root/h-speed/$1/enc; export ENC_DIST=$PWD/dist ENC_RANK=0.9
FLIP=onlySeen SLOW=4 OUT=/root/h-speed/$1/f.json timeout 2400 node tools/gpu/hsprof.mjs open=5-108 play=0-40 knock=0-55 mirror=0-34 endA=0-60 endB=0-34 endC=0-33 endD=0-33 > /root/h-speed/$1/flip.txt 2>&1; grep "FLIP\|PAGEERROR" /root/h-speed/$1/flip.txt | cut -c1-260
