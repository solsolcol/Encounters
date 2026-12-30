#!/bin/sh
# copydir.sh <new tree> : DIR's whole as it stands this minute, mine laid over it, assembled
S=/tmp/claude-0/s/917798009212/scratchpad; D=$S/ag/dir/tree; T=$1; H=$(git -C $D rev-parse HEAD)
cd $D && git diff --binary HEAD > $S/ag/sound/w/dirnow.diff; git status --short | grep "^??" | awk '{print $2}' | grep -v node_modules > $S/ag/sound/w/dirnew.txt
cd /home/user/Encounters && python3 -I tools/lighttree.py $T $H 2>&1 | tail -1 | cut -c1-120
cd $T && git apply --index --whitespace=nowarn $S/ag/sound/w/dirnow.diff
while read f; do mkdir -p $(dirname $f); cp -r $D/$f $(dirname $f)/; done < $S/ag/sound/w/dirnew.txt; rm -f $S/ag/sound/w/dirnow.diff
python3 -I $S/ag/sound/OUT/lay.py $T 2>&1 | tail -14 | cut -c1-120; python3 -I tools/assemble.py --chapter e5c4 --over 2>&1 | tail -1 | cut -c1-90
