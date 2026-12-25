#!/bin/bash
# build2.sh : the tip with H-BODY's second parcel laid on it, built in a folder of its own (as tools/gpu/try.sh does)
source /root/enc/tools/gpu/env.sh; D=/root/h-body/t2; rm -rf $D; mkdir -p $D; cp -al /root/enc $D/enc; cd $D/enc || exit 3; rm -rf dist .git/index.lock; U=https://raw.githubusercontent.com/solsolcol/Encounters/claude/vigilant-maxwell-frsy11
git fetch -q --depth 1 origin claude/vigilant-maxwell-frsy11 && git checkout -q -f FETCH_HEAD; git log -1 --format='tree: %h %s' | cut -c1-90; grep "^BUILD" build.py
curl -sSf -o /root/h-body/p2.diff $U/tools/farm/ask/25004051-HBODY.patch && git apply --binary /root/h-body/p2.diff && echo laid || exit 4
M=masters/v34.0/faces; gzip -dc $M/data/e5c5-bodies.json.gz > /root/h-body/b4.json; cp assets/faces-e5c5.json /root/h-body/f3.json; node $M/act/pack4.mjs /root/h-body/b4.json $M/data/e5c5-answers.json /root/h-body/f3.json /root/h-body/f4.json; rm -f assets/faces-e5c5.json; cp /root/h-body/f4.json assets/faces-e5c5.json
ENC_DISTLINK=1 npm run build > /root/h-body/build2.txt 2>&1; echo "BUILD_EXIT $?"; ls dist/assets | grep "^e5c5\.\|^p55zav\.\|^p55faces\."; sha1sum src/chapters/e5/e5c5.js | cut -c1-12
