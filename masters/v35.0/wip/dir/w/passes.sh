#!/bin/bash
# passes.sh: the face check on each of the ten heads as they stand in my copy, one after another, quietly; a pass goes into tools/face/pass.json of my copy
cd /tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree || exit 1; O=../w/passes.log; : > $O
for f in p54ryanhf p55zavn p54jasonhf p54bennyhf p54rosehf p54meilinghf p53lilyhf p53desmondhf p4malahf p4ravihf; do nice -n 12 sh tools/face/facecheck assets/$f.glb > ../w/pass-$f.txt 2>&1; echo "$f exit $? $(tail -n 1 ../w/pass-$f.txt | cut -c1-120)" >> $O; done; echo DONE >> $O
