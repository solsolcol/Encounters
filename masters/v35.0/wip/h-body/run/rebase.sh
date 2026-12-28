#!/bin/sh
# rebase.sh : my base becomes the project's newest commit, my patches laid over it again
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; H=$S/ag/h-body; cd /home/user/Encounters; C=$(git rev-parse HEAD); echo $C > $H/BASE
rm -rf $H/base/faces $H/base/parts $H/base/masters $H/base/src; git archive $C src/faces masters/v33.0/parts masters/v33.0/script masters/v33.0/assemble.py src/chapters/e5/e5c5.js | tar xf - -C $H/base; mv $H/base/src/faces $H/base/faces; mv $H/base/masters/v33.0/parts $H/base/parts; cp $H/base/src/chapters/e5/e5c5.js $H/out/ch-base.js; git show $C:assets/faces-e5c5.json > $H/base/faces-e5c5.json; [ -L $H/enc/build.py ] || git show $C:build.py > $H/enc/build.py; $H/run/lay.sh; git log --oneline -1 $C | cut -c1-120
