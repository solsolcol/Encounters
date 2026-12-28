#!/bin/bash
# lay.q.sh [new] · the camera of the ten laid new on the private copy cam/q (its own git, no remote; `new`: made again from an archive of the tip first); assembled; cam10.diff cut and tried on the tip
C=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/cam; R=/home/user/Encounters
if [ "$1" = new ]; then rm -rf $C/q; mkdir -p $C/q; git -C $R archive HEAD src masters/up tools docs/inventory build.py package.json shell.html chaptertest.mjs testlib.mjs | tar x -C $C/q || exit 1; git -C $C/q init -q . && git -C $C/q add -A && git -C $C/q -c user.name=plan-c -c user.email=noreply@anthropic.com commit -q -m "tip $(git -C $R log -1 --format=%h)"; fi
cd $C/q || exit 1; [ -d .git ] || exit 1
git -C $C/q checkout -q . && git -C $C/q clean -fdq tools/net/allow && python3 -I ../life.q.py 3.5 && python3 -I ../life2.q.py && git -C $C/q status --porcelain | grep -v "^??" | cut -c4- | python3 -I tools/assemble.py --touched 2>&1 | grep "wrote\|rror\|efuse" | cut -c1-110
git -C $C/q add -A -N . && git -C $C/q diff > $C/cam10.diff; for f in src/chapters/ch[1-5].js src/chapters/e2/e2c?.js; do node --check $f 2>&1 | head -2; done
git -C $R apply --check $C/cam10.diff 2>&1 | head -3 && echo "tried on $(git -C $R log -1 --format=%h): $(grep -c '^+++ ' $C/cam10.diff) files, $(sha1sum $C/cam10.diff | cut -c1-12)"
