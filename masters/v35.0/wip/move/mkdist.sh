#!/bin/bash
# mkdist.sh <snapshot of a build> <folder>: that build's dist by hard links, with my nine bodies and my assembled chapter in their places (new files, never written through a link)
S=/tmp/claude-0/s/917798009212/scratchpad/ag/move; A=$1; B=$2; [ -d "$B" ] || cp -al "$A" "$B"
for n in benny desmond jason lily mala meiling ravi rose ryan; do f=$(ls $B/assets/p54$n.*.glb | head -1); cp $S/t2/assets/p54$n.glb $f.new && mv -f $f.new $f; done
f=$(ls $B/assets/e5c4.*.js | head -1); cp $S/t2/src/chapters/e5/e5c4.js $f.new && mv -f $f.new $f; echo "$B: $(ls $B/assets | wc -l) files, chapter $(sha1sum < $f | cut -c1-12)"
