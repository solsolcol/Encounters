#!/bin/bash
# pack.sh · what lay.py lays, taken from my tree as it is now
S=/tmp/claude-0/s/917798009212/scratchpad; O=$S/ag/sound/OUT; cd $S/ag/sound/trial || exit 1
rm -rf $O/files $O/tests.diff $O/picks-film.json; mkdir -p $O/files
for f in $(git ls-files -o --exclude-standard | grep -v "^node_modules$"; git diff --name-only --diff-filter=A) ; do case $f in src/chapters/*|bundle.js|dist*) continue;; esac; echo $f; done | sort -u > $S/ag/sound/w/new.txt
while read f; do mkdir -p $O/files/$(dirname $f); cp $f $O/files/$f; done < $S/ag/sound/w/new.txt
cp $S/ag/sound/w/engine.py $S/ag/sound/w/seams.py $O/
git diff --binary -- fixturetest.mjs chaptertest.mjs tools/probes/mixrender.mjs > $O/tests.diff
python3 - <<'PY'
import json
K=json.load(open('masters/v32.0/sound/picks.json')); json.dump({k:v for k,v in K.items() if v.get('made')=='film'}, open('/tmp/claude-0/s/917798009212/scratchpad/ag/sound/OUT/picks-film.json','w'), indent=1, ensure_ascii=False)
PY
echo "$(wc -l < $S/ag/sound/w/new.txt) new files, $(du -sh $O/files | cut -f1)"; grep -v "^assets\|film/raw" $S/ag/sound/w/new.txt | tr '\n' ' '
