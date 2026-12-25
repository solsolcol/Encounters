#!/bin/bash
# make.sh · e3c2's one change over the newest tip: a tree of its own from an archive (no remote), the parts' change laid, the chapter assembled, e3c2.diff cut and tried
E=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/e3c2; R=/home/user/Encounters; rm -rf $E/p; mkdir -p $E/p; cd $E/p || exit 1
git -C $R archive HEAD src masters/up tools/assemble.py tools/net/allow build.py package.json | tar x -C $E/p || exit 1
git -C $E/p init -q . && git -C $E/p add -A && git -C $E/p -c user.name=plan-c -c user.email=noreply@anthropic.com commit -q -m tip
git -C $E/p apply --exclude='tools/filmcheck/*' --exclude='src/chapters/*' ../../final/e3c2.diff && echo "the parts' change lies"
echo masters/up/e3c2/parts/world_films.js | python3 -I tools/assemble.py --touched 2>&1 | grep "wrote\|rror" | cut -c1-120
git -C $E/p add -A -N . ; git -C $E/p diff > $E/e3c2.diff; git -C $R apply --check $E/e3c2.diff && echo "lies on $(git -C $R log -1 --format=%h): $(grep -c '^+++ ' $E/e3c2.diff) files, the chapter $(sha1sum $E/p/src/chapters/e3/e3c2.js | cut -c1-12)"
