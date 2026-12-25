#!/bin/bash
# mkeng.sh [parts folder of a chapter laid over masters/v32.0/parts] : the farm's newest base (hard links; a file is taken away before it is written) with the light laid in its engine, built
source /root/enc/tools/gpu/env.sh > /dev/null 2>&1; cd /root/h-light; B=$(readlink -f /root/farm/base); rm -rf enc; cp -al $B enc; cd enc; rm -rf dist dist.refused .git/index.lock; U=/root/h-light/up
rm -rf src/light; mkdir -p src/light; cp $U/src/light/*.mjs src/light/; rm -f tools/light/lift.mjs; mkdir -p tools/light; cp $U/tools/light/lift.mjs tools/light/; cp src/main.js main.was; rm -f src/main.js; cp main.was src/main.js; python3 $U/lay_engine.py /root/h-light/enc || exit 1
if [ -n "$1" ]; then for f in $1/*.js; do rm -f masters/v32.0/parts/$(basename $f); cp $f masters/v32.0/parts/; done; rm -f src/chapters/e5/e5c4.js; python3 -I tools/assemble.py --chapter e5c4 --over | tail -2; fi
(ENC_DISTLINK=1 ENC_NOZIP=1 timeout 400 npm run build > ../build.log 2>&1; echo "BUILD $?" >> ../build.log); grep "REFUSED\|rror" ../build.log | head -5 | cut -c1-300; tail -n 1 ../build.log; ls -d dist dist.refused 2>/dev/null; ls dist/assets 2>/dev/null | grep "^game\.\|^e5c4\."
