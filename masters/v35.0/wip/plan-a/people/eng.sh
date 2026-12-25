#!/bin/bash
# eng.sh <src folder> <dist folder>: the engine with that src's people, put into that dist (its file's name kept; the link to any other copy broken)
set -e; P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-a/people; cd $P/loc; T=$(mktemp -d $P/q/eng.XXXX); node_modules/.bin/esbuild $1/main.js --bundle --format=iife --log-level=error --outfile=$T/raw.js; python3 -I $P/../../l-cam/mkgame.py $T/raw.js $2 $T/new.js > $T/say.txt; g=$(ls $2/assets/game.*.js | head -1); cp $T/new.js $g.n; mv $g.n $g; rm -rf "$T"; echo "engine $(sha1sum $g | cut -c1-10) in $2"
