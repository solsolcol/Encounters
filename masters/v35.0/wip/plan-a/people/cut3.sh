#!/bin/bash
# cut3.sh <out.diff> [--fixture] [--worn]: my library against the repository's tip as it stands in the working copy: src/people whole (new files too); --fixture: the fixture's proof (fx/a.mjs); --worn: the encik's line laid with it
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-a/people; R=/home/user/Encounters; O=$(realpath -m $1); T=$P/c3; mkdir -p $T; find $T -mindepth 1 -delete; mkdir -p $T/a/src/people $T/b/src/people
for f in $P/tree/src/people/*.mjs; do n=$(basename $f); cmp -s $f $R/src/people/$n && continue; [ -f $R/src/people/$n ] && cp $R/src/people/$n $T/a/src/people/$n; cp $f $T/b/src/people/$n; done
case " $* " in *" --fixture "*) cp $R/fixturetest.mjs $T/a/; cp $P/fx/a.mjs $T/b/fixturetest.mjs;; esac
(cd $T && git diff --no-index --no-color a b | sed -e 's# a/a/# a/#g; s# b/b/# b/#g; s# a/b/# a/#g; s#^--- a/a/#--- a/#; s#^+++ b/b/#+++ b/#; s#^diff --git a/b/#diff --git a/#') > $O
case " $* " in *" --worn "*) cat $P/out/${WORN:-encik-worn2.diff} >> $O;; esac
cd $R && git apply --check $O && echo "applies: $(grep -c '^diff --git' $O) files, $(wc -c < $O) bytes"; grep "^diff --git" $O
