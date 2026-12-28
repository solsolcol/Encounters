#!/bin/bash
# try.sh <chapter> <films> [decl]: build, play, tell
P=$(cd "$(dirname "$0")" && pwd); for f in $P/tree/src/people/*.mjs; do node --check $f || exit 1; done; bash $P/mk.sh 2>&1 | grep -v "WARNING\|^$\|src/main.js\|│\|╵\|original key" ; cd $P/run; export ENC_ROOT=/home/user/Encounters ENC_DIST=$P/dist GAME=$P/out/game.js; ONLY=$2 DECL=$P/run/${3:-$1}.json timeout 115 node lab.mjs $1 $P/out/$1.json --dist $P/dist 2>&1 | grep -v "s $1 end\|s $1 intro" | cut -c1-600; python3 -I $P/run/tell.py $P/out/$1.json
