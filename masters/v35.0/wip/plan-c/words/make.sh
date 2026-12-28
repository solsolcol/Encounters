#!/bin/bash
# make.sh [new] · the whole piece laid new in words/q (`new`: from the tip), every chapter assembled, words.diff cut and tried on the tip
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/words; R=/home/user/Encounters
[ "$1" = new ] && { bash $W/new.sh || exit 1; }
cd $W/q || exit 1; [ -d .git ] || exit 1; git -C $W/q checkout -q . && git -C $W/q clean -fdq tools src docs masters
python3 -I ../lay.py || exit 1
[ -f ../lay2.py ] && { python3 -I ../lay2.py || exit 1; }
git -C $W/q status --porcelain | cut -c4- | grep "^masters/up" | python3 -I tools/assemble.py --touched 2>&1 | grep -c "wrote"; for k in e4c2 e4c3 e4c4 e4c5 e5c1 e5c3 e5c4 e5c5; do python3 -I tools/assemble.py --chapter $k 2>&1 | grep "wrote" | cut -c1-60 || echo "NOT $k"; done; python3 -I tools/assemble.py --hold e5c2 2>&1 | tail -n 1 | cut -c1-160
for f in src/main.js src/chapters/*.js src/chapters/*/*.js; do node --check $f 2>&1 | head -2; done; python3 -I tools/assemble.py --same --brief 2>&1 | tail -n 1 | cut -c1-200
git -C $W/q add -A -N . && git -C $W/q diff > $W/words.diff; git -C $R apply --check $W/words.diff 2>&1 | head -3 && echo "tried on $(git -C $R log -1 --format=%h): $(grep -c '^+++ ' $W/words.diff) files, $(sha1sum $W/words.diff | cut -c1-12)"
