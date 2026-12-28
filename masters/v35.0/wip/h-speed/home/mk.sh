#!/bin/bash
# mk.sh <name> <full sha> : that commit built with every name kept (no minify), in /root/h-speed/<name>/enc/dist
source /root/enc/tools/gpu/env.sh; N=$1; C=$2; D=/root/h-speed/$N; rm -rf $D; mkdir -p $D; cp -al /root/enc $D/enc; cd $D/enc || exit 3; rm -rf dist .git/index.lock
git fetch -q --depth 1 origin $C && git checkout -q -f $C; echo "$N tree: $(git log -1 --format='%h %s' | cut -c1-100)"
rm -rf node_modules/three; cp -r /root/enc/node_modules/three node_modules/three
node tools/patchthree.mjs | tail -n 2; node_modules/.bin/esbuild src/main.js --bundle --format=iife --target=es2020 --outfile=bundle.js 2>&1 | tail -n 2
ENC_DISTLINK=1 python3 build.py > $D/build.txt 2>&1; echo "$N BUILD_EXIT $?"; tail -n 1 $D/build.txt | cut -c1-160; ls -la dist/assets/game.*.js dist/assets/e5c5.*.js | awk '{print $5,$9}'
