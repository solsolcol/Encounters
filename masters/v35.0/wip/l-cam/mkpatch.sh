#!/bin/bash
# mkpatch.sh <out.diff> [ref]: my whole piece as one patch on a commit (the branch's tip unsaid), never on what lies unsaved in the tree
E=/home/user/Encounters; L=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam; O=$1; REF=${2:-origin/claude/vigilant-maxwell-frsy11}; B=$L/base; : > $O
for f in src/main.js src/chapters/chtest.js fixturetest.mjs docs/SEAMS.md tools/lens/README.md; do mkdir -p $B/$(dirname $f); git -C $E show $REF:$f > $B/$f || exit 1; done
python3 $L/glue.py $B/src/main.js $L/t/src/main.js > /dev/null || exit 1; BASE=$B/ python3 $L/fix.py > /dev/null || exit 1; python3 $L/readme.py $B/tools/lens/README.md $L/out/tools/lens/README.md || exit 1
mod() { diff -u --label a/$1 --label b/$1 $B/$1 $L/$2 > /tmp/claude-0/one.diff; [ -s /tmp/claude-0/one.diff ] && { echo "diff --git a/$1 b/$1"; cat /tmp/claude-0/one.diff; } >> $O; }
new() { { echo "diff --git a/$1 b/$1"; echo "new file mode 100644"; diff -u --label /dev/null --label b/$1 /dev/null $L/$2; } >> $O; }
mod src/main.js t/src/main.js; mod src/chapters/chtest.js t/src/chapters/chtest.js; mod fixturetest.mjs t/fixturetest.mjs; mod docs/SEAMS.md t/docs/SEAMS.md; mod tools/lens/README.md out/tools/lens/README.md
for f in hand looks heads over; do new src/films/$f.mjs t/src/films/$f.mjs; done; for f in walk.mjs handsame.mjs eyes.py jolts.py sway.py hides.py; do new tools/lens/$f out/tools/lens/$f; done
T=$(mktemp -d); git -C $E --work-tree=$T read-tree --index-output=$T/.idx $REF && GIT_INDEX_FILE=$T/.idx git -C $E apply --cached --check $O && echo "applies on $(git -C $E rev-parse --short=8 $REF): $(grep -c '^diff --git' $O) files, $(wc -c < $O) bytes"; rm -f $T/.idx; rmdir $T
