#!/bin/bash
# mkpatch.sh <tree folder> <ref> <out> : everything that tree changes of the commit, as git writes it (the lists' file too)
cd /home/user/Encounters; S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed; T=$1; R=$2; W=$S/.mp; rm -rf $W; mkdir -p $W/a $W/b
for f in $(cd $T && find src tools build.py docs fixturetest.mjs masters assets -type f); do [ -f $T/$f ] || continue; mkdir -p $W/a/$(dirname $f) $W/b/$(dirname $f); git show $R:$f > $W/a/$f 2>/dev/null || rm -f $W/a/$f; cmp -s $T/$f $W/a/$f && { rm -f $W/a/$f; continue; }; cp $T/$f $W/b/$f; done
(cd $W && git diff --no-index --binary --no-prefix a b > $3; true); rm -rf $W; wc -c $3; grep "^diff" $3 | cut -d' ' -f4 | tr '\n' ' '
