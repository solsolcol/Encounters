#!/bin/bash
# mk.sh: the engine with my people -> out/game.js
. /root/pla/env.sh; cd /root/pla/tree && ln -sfn /root/enc/node_modules node_modules && node_modules/.bin/esbuild src/main.js --bundle --format=iife --outfile=/root/pla/out/game.raw.js --log-level=warning 2>&1 | head -5; cd .. && python3 -I mkgame.py out/game.raw.js distt out/game.new.js && mv out/game.new.js out/game.js
