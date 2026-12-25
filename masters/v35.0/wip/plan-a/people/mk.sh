#!/bin/bash
# mk.sh: the engine of the project as it stands (the seam is in it since 25 Dec), with my own src/people -> out/game.js
P=$(cd "$(dirname "$0")" && pwd); cd $P/tree && cp --remove-destination /home/user/Encounters/src/main.js src/main.js && node_modules/.bin/esbuild src/main.js --bundle --format=iife --outfile=$P/out/game.raw.js --log-level=warning && python3 -I /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam/mkgame.py $P/out/game.raw.js $P/dist $P/out/game.js
