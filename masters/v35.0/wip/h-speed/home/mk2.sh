#!/bin/bash
# mk2.sh <name> <from> <folder of changed files> : a build of mine laid over another of mine, names kept
source /root/enc/tools/gpu/env.sh; N=$1; F=/root/h-speed/$2/enc; X=$3; D=/root/h-speed/$N; rm -rf $D; mkdir -p $D; cp -al $F $D/enc; cd $D/enc || exit 3; rm -rf dist node_modules/three; cp -r /root/enc/node_modules/three node_modules/three
(cd $X && find . -type f) | while read f; do mkdir -p $(dirname $f); rm -f "$f"; cp "$X/$f" "$f"; done
node tools/patchthree.mjs | cut -c1-120; rm -f bundle.js; node_modules/.bin/esbuild src/main.js --bundle --format=iife --target=es2020 --outfile=bundle.js 2>&1 | tail -n 2
ENC_DISTLINK=1 python3 build.py > $D/build.txt 2>&1; echo "$N BUILD_EXIT $?"; tail -n 1 $D/build.txt | cut -c1-160; ls -la dist/assets/game.*.js dist/assets/e5c5.*.js | awk '{print $5,$9}'
