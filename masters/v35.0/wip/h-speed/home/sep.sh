#!/bin/bash
# sep.sh "<moments>" : which of my changes moves a point
source /root/enc/tools/gpu/env.sh; Q="$1"; O=/root/h-speed/same/sep; rm -rf $O; mkdir -p $O
one() { cd /root/h-speed/$1/enc; cp /root/h-speed/g/hsame.mjs tools/gpu/hsame.s$2.mjs; env $3 ENC_DIST=/root/h-speed/$1/enc/dist OUT=$O/$2 timeout 1200 node tools/gpu/hsame.s$2.mjs $Q > $O/$2.txt 2>&1; rm -f tools/gpu/hsame.s$2.mjs; }
OLD=$(ls /root/h-speed/t202/enc/dist/assets/w55cuts.*.glb); one t202 base & one e202 mine & one e202 off FIRST=/root/h-speed/g/off.js & one e202 oldlists SWAP=w55cuts=$OLD & wait
cd /root/h-speed/g; for x in mine off oldlists; do echo "== base beside $x"; /root/mp/bin/python hsame.py $O/base $O/$x | grep -v "differ       0 of" | cut -c1-190; done; echo "== mine beside off"; /root/mp/bin/python hsame.py $O/mine $O/off | grep -v "differ       0 of" | cut -c1-190
