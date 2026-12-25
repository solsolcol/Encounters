#!/bin/bash
# n.sh <file.js> <question.js> ... : both screens at once, no browser: run/n-ph.txt and run/n-dk.txt
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move; F=$1; shift; export ENC_DIST=$(ls -d /home/user/e55-s2*a | tail -1) CHFILE=$F
(FRAME=phone timeout 115 node $W/nask.mjs "$@" 2>&1 | grep -v "^HANDS" > $W/run/n-ph.txt) & (timeout 115 node $W/nask.mjs "$@" 2>&1 | grep -v "^HANDS" > $W/run/n-dk.txt) & wait
