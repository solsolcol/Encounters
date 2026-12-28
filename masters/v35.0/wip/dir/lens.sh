#!/bin/bash
# lens.sh <chapter file> <film> <phone|desk> <out.json>: every picture's lens of one film (t, x y z, the way it looks, its field), from the built page at home, with <chapter file> in the chapter's place
S=/tmp/claude-0/s/917798009212/scratchpad/ag; cd $S/dir/land || exit 1; cp tools/filmcheck/page.js $S/dir/w/page.js.keep.$$; sed -i 's/\[R\[k\]\.t, q\[0\], q\[1\], q\[2\]\]/[R[k].t, ...q]/' tools/filmcheck/page.js
CHFILE=$1 LENS=$4 PLAIN=1 CH=e5c4 FRAME=$3 ENC_DIST=../homedist timeout 110 node tools/filmcheck/filmcheck.mjs $2 > $4.log 2>&1; echo "EXIT $?" >> $4.log; mv $S/dir/w/page.js.keep.$$ tools/filmcheck/page.js; grep "NEW\|PASS\|EXIT" $4.log | tail -3 | cut -c1-200
