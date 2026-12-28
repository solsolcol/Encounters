#!/bin/sh
# onto3.sh : piece three (trees2.py) laid on MAIN's newest commit, once the light is in it -> OUT/trees.diff
set -e; R=/tmp/claude-0/s/917798009212/scratchpad/ag/road; cd $R/tree; T=$(git -C /home/user/Encounters rev-parse HEAD); git reset -q; git checkout -q -f HEAD -- .; git clean -fdq masters src docs tools; git checkout -q -f --detach "$T"; [ -f src/light/index.mjs ] || { echo "THE LIGHT IS NOT IN IT YET"; exit 1; }
python3 -I $R/lab/trees2.py masters/v32.0/parts; python3 -I tools/assemble.py --chapter e5c4 | tail -1 | cut -c1-200; node --check src/chapters/e5/e5c4.js; git diff --binary HEAD -- masters src docs tools fixturetest.mjs > $R/OUT/trees.diff; git log --oneline -1 | cut -c1-90; git diff --stat HEAD | tail -4; echo READ
