#!/bin/bash
# same.sh <new build> [moments...] : the new build beside build 190, and 190 beside itself (its own noise)
source /root/enc/tools/gpu/env.sh; M=$1; shift; Q="${*:-open=2,9,14,21.5,26,33,39,45,52,62,67,72,77,84,91,98,105 knock=2,10,18,26 mirror=3,12,21,30 mirrorB=6,18 endA=5,14,60,100 endB=6,30 endC=6,30 endD=6,30 play=0,1.5,3}"
for t in hsame.mjs hsame.py; do for b in n190 $M; do rm -f /root/h-speed/$b/enc/tools/gpu/$t; cp /root/h-speed/g/$t /root/h-speed/$b/enc/tools/gpu/$t; done; done
one() { cd /root/h-speed/$1/enc; rm -rf /root/h-speed/same/$2; ENC_DIST=/root/h-speed/$1/enc/dist OUT=/root/h-speed/same/$2 timeout 900 node tools/gpu/hsame.mjs $Q > /root/h-speed/same/$2.txt 2>&1; }
A=""; [ -f /root/h-speed/same/base.ok ] || { one n190 a & one n190 b & A=1; }; one $M $M & wait; [ -n "$A" ] && touch /root/h-speed/same/base.ok
for f in a b $M; do tail -n 1 /root/h-speed/same/$f.txt | cut -c1-120; done
cd /root/h-speed/g; echo "== 190 beside itself"; /root/mp/bin/python hsame.py /root/h-speed/same/a /root/h-speed/same/b; echo "== 190 beside $M"; /root/mp/bin/python hsame.py /root/h-speed/same/a /root/h-speed/same/$M
