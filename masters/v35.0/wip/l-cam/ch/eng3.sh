#!/bin/bash
# eng.sh: the engine with my working copy of src/films, as build 210 would serve it
L=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam; cd $L/t3 && node_modules/.bin/esbuild src/main.js --bundle --minify --format=iife --target=es2020 --outfile=bundle.js 2>&1 | grep -i "error" ; python3 $L/mkgame.py bundle.js /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam/ch/base $L/ch/game.n.js | tail -1; mv $L/ch/game.n.js $L/ch/game.spark.js
