#!/bin/sh
# make.sh : the city lane's hooks laid on the tip's own parts, then mine; the chapter put together and read
set -e; R=/tmp/claude-0/s/917798009212/scratchpad/ag/road; cd $R/tree; git checkout -q -f HEAD -- masters/v32.0 src/chapters/e5/e5c4.js; git apply --exclude='src/*' $R/../city-e5c4/e5c4-road.diff 2>/dev/null || { rm -f masters/v32.0/parts/b_worldz_light.js; git apply --exclude='src/*' $R/../city-e5c4/e5c4-road.diff; }
python3 -I $R/lab/newpart.py; python3 -I $R/lab/hooks.py; git add -N masters/v32.0/parts/b_worldz_light.js; python3 -I tools/assemble.py --chapter e5c4 | tail -1; node --check src/chapters/e5/e5c4.js && echo SYNTAX_OK
