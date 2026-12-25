#!/bin/bash
# lay3.sh: chapter 3 whole on the tip as it is NOW: PLAN-B's newest pieces and the movement (its own final.py, in my folder), then my layer over them, put together by the chapter's own assembler: e5c3/base.js, e5c3/mine.js and out/e5c3-over.diff (mine alone, over PLAN-B's)
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; L=$S/ag/l-cam; P=$L/pb
sed "s#'e5c3-move.diff'#'old/e5c3-move.diff'#" $S/ag/plan-b/mend/final.py > $P/final.py; cd $P && python3 -I final.py e5c3 | cut -c1-200 || exit 1
rm -rf $P/c $P/cb; cp -r fin/b c; cp -r fin/b cb; ln -s /home/user/Encounters/tools/probes c/tools/probes; ln -s /home/user/Encounters/node_modules c/node_modules
python3 $L/ch/e5c3/mine.py $P/c/masters/v31.0/parts || exit 1; (cd c && timeout 100 python3 -I tools/assemble.py --chapter e5c3 2>&1 | tail -1 | cut -c1-200); rm -f c/tools/probes c/node_modules; node --check c/src/chapters/e5/e5c3.js || exit 1
cp c/src/chapters/e5/e5c3.js $L/ch/e5c3/mine.js; cp cb/src/chapters/e5/e5c3.js $L/ch/e5c3/base.js; mkdir -p $L/hand7; mv cb a1; mv c b1; git diff --no-index --no-prefix a1 b1 | sed 's# a1/# a/#g; s# b1/# b/#g; s#^--- a1/#--- a/#; s#^+++ b1/#+++ b/#' > $L/hand7/e5c3-life.diff; rm -rf a1 b1; grep "^diff" $L/hand7/e5c3-life.diff | cut -c1-110; cp final/e5c3.diff $L/hand7/e5c3-planb.diff; sha1sum $L/ch/e5c3/mine.js $L/ch/e5c3/base.js | cut -c1-12
