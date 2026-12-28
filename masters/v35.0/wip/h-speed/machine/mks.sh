#!/bin/bash
# mks.sh <name> <full 40-letter commit id, pushed> <patch> : a tree of that commit on the rented machine, the patch on it, the finale put together from its parts, built with its names kept (needs /root/enc from tools/gpu/up.sh)
source /root/enc/tools/gpu/env.sh; N=$1; C=$2; P=$3; D=/root/h-speed/$N; rm -rf $D; mkdir -p $D; cp -al /root/enc $D/enc; cd $D/enc || exit 3; rm -rf dist .git/index.lock bundle.js hellnote.html wrapped.html
git fetch -q --depth 1 origin $C && git checkout -q -f $C; echo "$N: $(git log -1 --format='%h %s' | cut -c1-80), build $(grep -m1 '^BUILD' build.py)"; rm -rf node_modules/three node_modules/.cache; cp -r /root/enc/node_modules/three node_modules/three
for f in $(grep "^diff" $P | cut -d' ' -f4 | sed 's#^b/##'); do [ -f $f ] && cp $f $f.own && mv -f $f.own $f; done; git apply --whitespace=nowarn $P || { echo "the patch does not lie"; exit 4; }
python3 -I masters/v33.0/assemble.py | tail -n 1 | cut -c1-200; sed -i "s/'--minify', //" tools/build.mjs
ENC_FRESH=1 ENC_DISTLINK=1 node tools/build.mjs > $D/build.txt 2>&1; echo "BUILD_EXIT $?"; grep -i "refused\|failed\|error\|patchthree" $D/build.txt | head -6 | cut -c1-260
