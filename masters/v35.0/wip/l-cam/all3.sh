#!/bin/bash
# all3.sh: chapter 3 whole as ONE difference on the tip as it is now, for the checks: the seam's mends, PLAN-B's whole chapter (the movement in it), the movement's own lists, my layer, my list: hand7/e5c3-all.diff
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; L=$S/ag/l-cam; R=/home/user/Encounters; T=origin/claude/vigilant-maxwell-frsy11; rm -rf $L/k7; mkdir -p $L/k7/a $L/k7/b
for d in a b; do git -C $R archive $T src/main.js src/films src/chapters/e5/e5c3.js masters/v31.0/parts masters/v31.0/assemble.py docs/SEAMS.md docs/inventory/e5c3.json fixturetest.mjs tools/lens tools/filmcheck/e5c3 tools/net/allow | tar x -C $L/k7/$d; done
cd $L/k7/b; git init -q .; for f in $L/hand7/seam.diff $L/hand7/e5c3-planb.diff $L/hand7/e5c3-life.diff; do git apply $f && echo "$(basename $f) applies" || exit 1; done
git apply --include='tools/*' $S/accepted/old/e5c3-move.diff && echo "the movement's lists apply" || echo "NOTE: the movement's lists do not apply"
python3 $S/ag/e5-move/out/e5c3-inventory.py $L/k7/b/docs/inventory 2>&1 | tail -1; cp $L/allow/e5c3-2.json tools/net/allow/; rm -rf .git; cd ..; git diff --no-index --no-prefix a b > $L/hand7/e5c3-all.diff; grep "^diff" $L/hand7/e5c3-all.diff | cut -c1-110; ls -la $L/hand7/e5c3-all.diff | awk '{print $5}'
