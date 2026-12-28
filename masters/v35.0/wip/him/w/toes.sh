#!/bin/bash
# toes.sh: the shade under a shoe whose toe is held up (e60.py) laid on src/light/index.mjs as it stands in the caller's own index (GIT_DIR, GIT_INDEX_FILE), after ROAD's light: before it, ROAD's diff no longer lays
set -e; W=/tmp/claude-0/s/917798009212/scratchpad/ag/him/w; T=$W/toes.tree; mkdir -p "$T/src/light"; git cat-file blob :src/light/index.mjs > "$T/src/light/index.mjs"
if grep -q "function toes(X)" "$T/src/light/index.mjs"; then echo "toes: there already"; exit 0; fi
python3 -I $W/e60.py "$T"; git update-index --add --cacheinfo "100644,$(git hash-object -w "$T/src/light/index.mjs"),src/light/index.mjs"; echo "toes: laid"
