#!/bin/bash
# mk.sh <name>: the chapter made from t2's parts, kept as ch/<name>.js; says what is refused
S=/tmp/claude-0/s/917798009212/scratchpad/ag/move; cd $S/t2 && O=$(python3 -I tools/assemble.py --chapter e5c4 2>&1); echo "$O" | grep -q "^wrote" || { echo "$O" | grep -v "^    at" | head -8 | cut -c1-500; exit 1; }
node --check src/chapters/e5/e5c4.js && cp src/chapters/e5/e5c4.js $S/ch/$1.js && echo "$1 ok $(sha1sum < src/chapters/e5/e5c4.js | cut -c1-12)"
