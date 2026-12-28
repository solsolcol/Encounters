#!/bin/bash
# cutdiff.sh: my work over the newest tip (tree2/): OUT/dir3.diff (the chapter's parts and its page) and OUT/dir3-engine.diff (three small mends outside it)
set -e; D=/tmp/claude-0/s/917798009212/scratchpad/ag/dir3; cd $D/tree2 || exit 1; git checkout -q -f HEAD -- masters/v31.0 src/films tools/filmcheck docs/V35.0-E5C3.md
for f in masters/v31.0/parts/z_shots.js masters/v31.0/parts/z_tail.js masters/v31.0/parts/c_yfilm.js masters/v31.0/parts/y_endings.js masters/v31.0/parts/d_play.js docs/V35.0-E5C3.md; do rm -f $f; cp $D/tree/$f $f; done; git add -N masters/v31.0/parts/z_shots.js
git -C $D/tree diff HEAD -- src/films tools/filmcheck/page.js > $D/w/mends.diff; git apply --whitespace=nowarn -C1 $D/w/mends.diff && echo "mends laid"
git diff --binary HEAD -- masters/v31.0 docs/V35.0-E5C3.md > $D/OUT/dir3.diff; git diff HEAD -- src/films tools/filmcheck/page.js > $D/OUT/dir3-engine.diff; git diff --stat HEAD -- masters docs src/films tools/filmcheck | cat; ls -la $D/OUT/*.diff | awk '{print $5,$9}'
rm -f src/chapters/e5/e5c3.js; python3 -I tools/assemble.py --chapter e5c3 2>&1 | tail -1 | cut -c1-160; node --check src/chapters/e5/e5c3.js && node chaptertest.mjs e5c3 2>&1 | tail -4 | cut -c1-260
