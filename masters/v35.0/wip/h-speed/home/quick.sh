#!/bin/bash
# quick.sh <name> <build> <moments...> : one run of hsame as the environment has it, beside t197's first run of the same moments (CH, OPTQ, CHFILE, GAMEFILE, SWAP)
source /root/enc/tools/gpu/env.sh; N=$1; M=$2; shift 2; C=${CH:-e5c5}; export CH=$C; O=/root/h-speed/same/$C; Q="$*"; K=$(echo "$Q" | md5sum | cut -c1-6)
cd /root/h-speed/$M/enc; cp /root/h-speed/g/hsame.mjs tools/gpu/hsame.$N.mjs; rm -rf $O/$N-$K; ENC_DIST=/root/h-speed/$M/enc/dist OUT=$O/$N-$K timeout 1200 node tools/gpu/hsame.$N.mjs $Q > $O/$N-$K.txt 2>&1; rm -f tools/gpu/hsame.$N.mjs
echo "== $C: t197 beside $N ($(tail -n 1 $O/$N-$K.txt | cut -c1-60))"; /root/mp/bin/python /root/h-speed/g/hsame.py $O/t197.a-$K $O/$N-$K
