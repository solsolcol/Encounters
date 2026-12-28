#!/bin/sh
# two.sh [lab] : piece two over piece one in my tree: the parts by make.sh (one) and light_lay.py (two), the chapter assembled, read as code
set -e; R=/tmp/claude-0/s/917798009212/scratchpad/ag/road; sh $R/lab/make.sh | tail -1; cd $R/tree; python3 -I $R/lab/light_lay.py masters/v32.0/parts $1; python3 -I tools/assemble.py --chapter e5c4 | tail -1 | cut -c1-200; node --check src/chapters/e5/e5c4.js && node --check src/main.js && node --check src/light/index.mjs && echo READ
