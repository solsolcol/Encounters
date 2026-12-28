#!/bin/bash
# cut3.sh : the four diffs over the tip, out of t3 (rows, pages, known lists with them), and whether each lies on the project as it is
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move; cd $W/t3; git add -N tools/net/allow docs 2>/dev/null
c() { K=$1; shift; U=$(echo $K | tr a-z A-Z); git diff tip -- "$@" src/chapters/e4/$K.js tools/net/allow/$K-2.json tools/filmcheck/$K docs/V35.0-$U.md > $W/out/new/$K-whole.diff; (cd /home/user/Encounters; git apply --check $W/out/new/$K-whole.diff 2>/dev/null && echo "$K lies, $(wc -c < $W/out/new/$K-whole.diff) bytes, $(sha1sum $W/t3/src/chapters/e4/$K.js | cut -c1-12)" || echo "$K DOES NOT LIE"); }
c e4c5 masters/v28.0; c e4c3 masters/v26.0; c e4c2 masters/v25.0; c e4c1 masters/up/e4c1
