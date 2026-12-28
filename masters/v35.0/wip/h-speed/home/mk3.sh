#!/bin/bash
# mk3.sh <name> <full sha> [folder of changed files] : a fresh tree of that commit, my files laid over it, built as the project itself builds
source /root/enc/tools/gpu/env.sh; N=$1; C=$2; X=$3; D=/root/h-speed/$N; rm -rf $D; mkdir -p $D; cp -al /root/enc $D/enc; cd $D/enc || exit 3; rm -rf dist .git/index.lock bundle.js hellnote.html wrapped.html
git fetch -q --depth 1 origin $C && git checkout -q -f $C; echo "$N tree: $(git log -1 --format='%h %s' | cut -c1-90)"; rm -rf node_modules/three node_modules/.cache; cp -r /root/enc/node_modules/three node_modules/three; T=node_modules/three/build/three.module.js; [ -f /root/h-speed/three.clean.js ] || cp $T /root/h-speed/three.clean.js
[ -n "$X" ] && (cd $X && find . -type f) | while read f; do mkdir -p $(dirname $f); rm -f "$f"; cp "$X/$f" "$f"; done
ENC_FRESH=1 ENC_DISTLINK=1 node tools/build.mjs > $D/build.txt 2>&1; echo "$N BUILD_EXIT $?"; grep -i "refused\|failed\|patchthree" $D/build.txt | head -5 | cut -c1-200; tail -n 1 $D/build.txt | cut -c1-160; ls -la dist/assets/game.*.js dist/assets/e5c5.*.js | awk '{print $5,$9}'; sha1sum src/chapters/e5/e5c5.js | cut -c1-12
