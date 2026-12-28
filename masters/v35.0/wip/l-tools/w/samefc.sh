#!/bin/bash
# samefc.sh <chapter> <desk|phone>: the motion check as the tree has it and as the patch makes it, on one build, answer for answer
set -u; C=$1; F=$2; [ "$F" = phone ] && export FRAME=phone; O=$HOME/old-tools; rm -rf $O; mkdir -p $O; cp -a tools $O/tools; ln -s $PWD/node_modules $O/node_modules; ln -s $PWD/testlib.mjs $O/testlib.mjs; ln -s $PWD/masters $O/masters; ln -s $PWD/src $O/src
for f in $(git diff --name-only HEAD -- tools; git ls-files -o --exclude-standard tools); do rm -f $O/$f; git show HEAD:$f > $O/$f 2> /dev/null || rm -f $O/$f; done
export QUICK=1 PAGES=${PAGES:-3} CH=$C; OUT=$PWD/new.json node tools/filmcheck/filmcheck.mjs > new.txt 2>&1; echo "new: exit $?: $(tail -n 1 new.txt | cut -c1-200)"
(cd $O && OUT=$OLDPWD/old.json ENC_DIST=${ENC_DIST} node tools/filmcheck/filmcheck.mjs > $OLDPWD/old.txt 2>&1); echo "old: exit $?: $(tail -n 1 old.txt | cut -c1-200)"
python3 -I farm-with/same.py old.json new.json
