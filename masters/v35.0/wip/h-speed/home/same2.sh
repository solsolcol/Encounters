#!/bin/bash
# same2.sh <base> <new> [moments...] : the new build beside the base, and the base beside itself. CH=<chapter> for another chapter
source /root/enc/tools/gpu/env.sh; B=$1; M=$2; shift 2; C=${CH:-e5c5}; export CH=$C; O=/root/h-speed/same/$C; mkdir -p $O
Q="${*:-open=2,9,14,21.5,26,33,39,45,52,62,67,72,77,84,91,98,105 knock=2,10,18,26 mirror=3,12,21,30 mirrorB=6,18 endA=5,14,60,100 endB=6,30 endC=6,30 endD=6,30 play=0,1.5,3}"; K=$(echo "$Q" | md5sum | cut -c1-6)
one() { cd /root/h-speed/$1/enc; cp /root/h-speed/g/hsame.mjs tools/gpu/hsame.$2.mjs; rm -rf $O/$2-$K; ENC_DIST=/root/h-speed/$1/enc/dist OUT=$O/$2-$K timeout 1200 node tools/gpu/hsame.$2.mjs $Q > $O/$2-$K.txt 2>&1; rm -f tools/gpu/hsame.$2.mjs; }
A=""; [ -f $O/$B-$K.ok ] || { one $B $B.a & one $B $B.b & A=1; }; one $M $M & wait; [ -n "$A" ] && touch $O/$B-$K.ok
for f in $B.a $B.b $M; do echo "$f: $(tail -n 1 $O/$f-$K.txt | cut -c1-120) $(grep -c "FAILED\|PAGEERROR\|GRAIN" $O/$f-$K.txt) troubles"; done
cd /root/h-speed/g; echo "== $C: $B beside itself"; /root/mp/bin/python hsame.py $O/$B.a-$K $O/$B.b-$K; echo "== $C: $B beside $M"; /root/mp/bin/python hsame.py $O/$B.a-$K $O/$M-$K
