#!/bin/bash
# sparks.sh: the parcel against the sand beside an outline, cut on the branch as it stands NOW
L=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam; cd /home/user/Encounters; git fetch -q origin claude/vigilant-maxwell-frsy11; T=origin/claude/vigilant-maxwell-frsy11; git log $T --oneline -1 | cut -c1-100
rm -rf $L/sp; mkdir -p $L/sp/a/src $L/sp/b/src; git show $T:src/main.js > $L/sp/a/src/main.js; python3 $L/spark.py $L/sp/a/src/main.js $L/sp/b/src/main.js && (cd $L/sp && git diff --no-index --no-prefix a b > $L/hand7/sparks.diff); grep "^[-+]" $L/hand7/sparks.diff | cut -c1-200
