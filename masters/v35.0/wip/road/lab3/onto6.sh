#!/bin/sh
# onto6.sh : THE HOTEL'S LIGHT ON THE OPENING'S PEOPLE over (the tip + my last cut of e5c4 + DIR3's opening alone): OUT/e5c3-light.diff (mine alone, over those two), OUT/e5c3-all.diff (all three over the tip, for the machines)
set -e; R=/tmp/claude-0/s/917798009212/scratchpad/ag/road; O=${1:-/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/OUT/opening.diff}; cd $R/tree
git checkout -q -f HEAD -- . ; for f in $(git status --porcelain -uall -- masters/v31.0 src docs tools/net tools/light assets masters/v34.0 masters/v32.0/parts | grep '^??' | cut -c4-); do rm -f "$f"; done
git apply --whitespace=nowarn $R/OUT/light.diff && echo "e5c4's light laid"; git apply --whitespace=nowarn $O && echo "DIR3's opening laid"; python3 -I tools/assemble.py --chapter e5c3 | tail -1 | cut -c1-150; node --check src/chapters/e5/e5c3.js
git add -A -- masters/v31.0 masters/v32.0/parts masters/v34.0 src docs tools/net tools/light assets/faces-e5c3.json build.py chaptertest.mjs; sha1sum src/chapters/e5/e5c3.js src/chapters/e5/e5c4.js | cut -c1-12
python3 -I $R/lab3/cube.py; cp $R/lab3/lib/index.mjs src/light/index.mjs; python3 -I $R/lab3/lay3.py .; python3 -I $R/lab3/docs3.py .; python3 -I tools/assemble.py --chapter e5c3 | tail -1 | cut -c1-200; node --check src/chapters/e5/e5c3.js; node --check src/light/index.mjs
git add -N masters/v31.0/parts/c_castlight.js tools/net/allow/e5c3-light.json; git diff --binary -- masters/v31.0 src docs tools/net tools/light > $R/OUT/e5c3-light.diff; git diff --stat -- masters/v31.0 src docs tools/net | tail -8; git add masters/v31.0/parts/c_castlight.js tools/net/allow/e5c3-light.json
git diff --binary HEAD -- masters/v31.0 masters/v32.0/parts masters/v34.0 src docs tools/net tools/light assets/faces-e5c3.json build.py chaptertest.mjs > $R/OUT/e5c3-all.diff
sha1sum src/chapters/e5/e5c3.js src/chapters/e5/e5c4.js | cut -c1-12; node chaptertest.mjs 2>&1 | tail -1; wc -c $R/OUT/e5c3-light.diff $R/OUT/e5c3-all.diff | head -2; echo READ6
