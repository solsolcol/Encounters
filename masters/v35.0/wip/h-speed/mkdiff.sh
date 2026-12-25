#!/bin/bash
# mkdiff.sh <tree folder> <ref> <out> : what that tree changes of the commit's code and chapter (no masters, no docs), as one patch
cd /home/user/Encounters; S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed; T=$1; R=$2; W=$S/.md; rm -rf $W; mkdir -p $W/a $W/b
for f in src/main.js build.py tools/patchthree.mjs tools/cutlists.mjs src/chapters/e5/e5c5.js $(cd $T && find src/faces -type f); do mkdir -p $W/a/$(dirname $f) $W/b/$(dirname $f); git show $R:$f > $W/a/$f 2>/dev/null || rm -f $W/a/$f; [ -f $T/$f ] && cp $T/$f $W/b/$f; done
(cd $W && diff -ruN a b > $3; true); rm -rf $W; wc -c $3; gzip -9 -c $3 | base64 -w0 | wc -c
