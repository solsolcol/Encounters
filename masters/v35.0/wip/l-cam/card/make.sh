#!/bin/bash
# make.sh: my engine beside the machine's own build: /root/cam/B is dist199 with my engine (and chapters that declare), every other file the same by hard link
source /root/env.sh; set -e; cd /root/cam/t; mkdir -p src; for f in /root/enc/src/*; do n=$(basename $f); [ $n = films ] || [ $n = main.js ] || [ $n = chapters ] || ln -sfn $f src/$n; done; ln -sfn /root/enc/node_modules node_modules
python3 /root/cam/glue.py /root/enc/src/main.js src/main.js; node_modules/.bin/esbuild src/main.js --bundle --minify --format=iife --target=es2020 --outfile=bundle.js 2>&1 | tail -1; python3 /root/cam/mkgame.py bundle.js /root/dist199 /root/cam/game.new.js
rm -rf /root/cam/B.new; cp -al /root/dist199 /root/cam/B.new; G=$(ls /root/cam/B.new/assets/game.*.js); rm $G; cp /root/cam/game.new.js $G; python3 /root/cam/declare.py /root/cam/B.new /root/cam/life.json; rm -rf /root/cam/B; mv /root/cam/B.new /root/cam/B; echo made $(date -u +%H:%M:%S)
