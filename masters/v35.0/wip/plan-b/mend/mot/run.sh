#!/bin/bash
# run.sh "<chapter> <phone|desk> <tag> [file]" ... : one after another, each to its own json and log
cd "$(dirname "$0")"; for x in "$@"; do set -- $x; F=""; [ -n "$4" ] && F="--file $4"; ENC_DIST=/home/user/e55-s226a timeout 400 node motnode.mjs $1 $2 --table $([ -f films/$1.js ] && echo films/$1.js || echo /home/user/Encounters/tools/filmcheck/films/$1.js) $F --out $1-$2-$3.json > $1-$2-$3.log 2>&1; echo "$1 $2 $3 $?" >> done.txt; done
