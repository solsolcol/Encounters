#!/bin/bash
# whole.sh <folder>: everything together, as the director has it now (his tree over build 266: light, heads, movement, village, shots), with my newest over it: for pictures, proofs and costs only; nothing is handed over from here
S=/tmp/claude-0/s/917798009212/scratchpad; H=$S/ag/him; D=$1; cd /home/user/Encounters; [ -d $D/tools ] || python3 -I tools/lighttree.py $D 6810bff9 2>&1 | tail -n 1 | cut -c1-120
cd $S/ag/dir/tree; git diff --binary HEAD -- . ':!*.glb' ':!tools/net/*.json.gz' ':!src/chapters' ':!*.npy' > $H/w/dir-now.diff; git ls-files --others --exclude-standard -- src masters tools assets | grep -v "glb$" > $H/w/dir-others.txt
cd $D && git reset -q; git checkout -q -f HEAD -- . 2>/dev/null; git clean -fdq -e node_modules 2>/dev/null; git apply --whitespace=nowarn $H/w/dir-now.diff && echo "the director's laid"; while read f; do mkdir -p $(dirname $f); cp $S/ag/dir/tree/$f $f; done < $H/w/dir-others.txt
for f in $(cd $H/t4 && git diff --name-only -- . ':!src/chapters' ':!tools/net' ':!*.npy' ':!docs'); do case $f in masters/v32.0/parts/c_yfilm.js|masters/v32.0/parts/a_twins.js|masters/v32.0/parts/d_play.js|masters/v32.0/parts/a_head.js|build.py|src/main.js|masters/v32.0/parts/c_cast.js|chaptertest.mjs) ;; *) mkdir -p $(dirname $f); rm -f $f; cp $H/t4/$f $f ;; esac; done
for f in src/faces/ahead.mjs src/faces/head.mjs src/faces/index.mjs src/faces/lids.mjs src/faces/skin.mjs src/faces/surface.mjs; do rm -f $f; cp $H/t4/$f $f; done
grep -c "p54hairs" masters/v32.0/parts/a_head.js build.py
