#!/bin/bash
# cut.sh <tree> : my piece alone, as it lies there (after lay.py and the assembly), to OUT/sound.diff
S=/tmp/claude-0/s/917798009212/scratchpad; cd $1 || exit 1; git add -N $(cat $S/ag/sound/w/new.txt)
git diff --binary -- $(cat $S/ag/sound/w/new.txt) src/main.js src/chapters/e5/e5c4.js docs/SEAMS.md chaptertest.mjs fixturetest.mjs tools/probes/mixrender.mjs masters/v32.0/sound/encode.py masters/v32.0/sound/picks.json masters/v32.0/parts/c_cast.js masters/v32.0/parts/c_zzahim.js masters/v32.0/parts/y_endings.js masters/v32.0/parts/z_tail.js > $S/ag/sound/OUT/sound.diff 2>/dev/null
echo "$(grep -c '^diff --git' $S/ag/sound/OUT/sound.diff) files, $(stat -c %s $S/ag/sound/OUT/sound.diff) bytes, over $(git log -1 --format='%h %s' | cut -c1-80)"; grep '^diff --git' $S/ag/sound/OUT/sound.diff | sed 's# b/.*##; s#diff --git a/##' | grep -v "^assets\|film/raw" | tr '\n' ' '
