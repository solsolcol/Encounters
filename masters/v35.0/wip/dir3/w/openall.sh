#!/bin/bash
# openall.sh: tree2/ made again from tree/ and w/himeng: the opening alone
D=/tmp/claude-0/s/917798009212/scratchpad/ag/dir3; M=/home/user/Encounters; H=$(cat $D/w/open.base); cd $D/tree2 || exit 1
(cat $D/w/open.list; git -C $M ls-tree -r --name-only $H src/films src/people src/faces masters/v31.0/parts) | sort -u > $D/w/open.list.n && mv $D/w/open.list.n $D/w/open.list
while read f; do mkdir -p "$(dirname "$f")"; if git -C $M cat-file -e $H:"$f" 2>/dev/null; then git -C $M show $H:"$f" > .t_ && rm -f "$f" && mv .t_ "$f"; else rm -f "$f"; fi; done < $D/w/open.list
rm -f masters/v31.0/parts/z_shots.js masters/v31.0/parts/c_zzbhands.js masters/v31.0/parts/c_zzbthrow.js masters/v31.0/parts/c_zzahim.js
python3 -I $D/w/openonly.py && python3 -I $D/w/openonly2.py && python3 -I $D/w/openworld.py && bash $D/w/openfin.sh
