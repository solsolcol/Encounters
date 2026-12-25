#!/bin/sh
# cut.sh <number> : the mend as one diff, tried on the tip
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; cd $S/ag/l-net/h2/m/$1; diff -ruN a b > $S/hunt2/mends/$1.diff; sed -i -E 's/^(---|\+\+\+) ([ab]\/[^\t]*)\t.*$/\1 \2/; s/^diff -ruN /diff --git /' $S/hunt2/mends/$1.diff; cd /home/user/Encounters && git apply --check $S/hunt2/mends/$1.diff && echo "$1.diff lies on the tip: $(grep -c '^[-+][^-+]' $S/hunt2/mends/$1.diff) lines"
