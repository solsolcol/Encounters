#!/bin/sh
# ask.sh <folder> <name> <file.js> [seconds]: put a question to the open page and print its answer
D=$1; N=$2; rm -f "$D/out/$N.txt"; cp "$3" "$D/in/.$N"; mv "$D/in/.$N" "$D/in/$N.js"; i=0; while [ ! -f "$D/out/$N.txt" ] && [ $i -lt $((${4:-100} * 10)) ]; do sleep 0.1; i=$((i+1)); done; [ -f "$D/out/$N.txt" ] && cat "$D/out/$N.txt" || { echo "no answer yet"; tail -3 "$D/log.txt"; }
