#!/bin/sh
# round.sh <tag> <views...>: my light lab reopened on my parts as they stand, then the named views (name eye look fov), one after another; every picture written as it comes
S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; cd $S; export LABHOME=$S; T=$1; shift; O=$S/ag/rows/$T; mkdir -p $O; rm -f $O/done
sh ag/rows/lite.sh $LARGS > $O/open.txt 2>&1; N=${LABN:-rows}; grep -q "^open" lab/$N/log.txt || { echo "no lab" > $O/done; exit 1; }
for v in "$@"; do set -- $v; timeout 240 python3 view.py $N 43.0 "$2" "$3" $4 $O/$1.jpg > /dev/null 2>&1; done
grep -h "PAGEERROR\|WebGLProgram\|ERROR:" lab/$N/log.txt | head -4 | cut -c1-600 > $O/errors.txt; echo done > $O/done
