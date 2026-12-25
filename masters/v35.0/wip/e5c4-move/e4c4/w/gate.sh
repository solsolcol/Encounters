#!/bin/bash
# gate.sh <name>: the merge gate over a shadow of the tree with my chapter in it (nothing written in the project)
W=$(cd "$(dirname "$0")" && pwd); R=/home/user/Encounters; X=$W/shadow; rm -rf "$W/shadow"; mkdir -p $X/src/chapters/e4 $X/masters
for f in $R/* $R/.git $R/.claude; do b=$(basename $f); [ $b = src ] || [ $b = masters ] || ln -s $f $X/$b; done
for f in $R/src/*; do b=$(basename $f); [ $b = chapters ] || ln -s $f $X/src/$b; done; for f in $R/src/chapters/*; do b=$(basename $f); [ $b = e4 ] || ln -s $f $X/src/chapters/$b; done; for f in $R/src/chapters/e4/*; do b=$(basename $f); [ $b = e4c4.js ] || ln -s $f $X/src/chapters/e4/$b; done
cp $W/out/e4c4.$1.js $X/src/chapters/e4/e4c4.js; for f in $R/masters/*; do b=$(basename $f); [ $b = v27.0 ] || ln -s $f $X/masters/$b; done; cp -r $W/tree/masters/v27.0 $X/masters/
cd $X && python3 -I tools/mergegate.py HEAD --chapters e4c4 2>&1 | grep -v "^ok " | cut -c1-900; python3 -I tools/mergegate.py HEAD --chapters e4c4 2>&1 | grep "e4c4" | cut -c1-600 | head -12; rm -rf "$W/shadow"
