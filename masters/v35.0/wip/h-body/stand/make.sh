#!/bin/bash
# make.sh : the two people's files made from the NEWEST assets by the recipe as it will stand, in a small tree of my own (nothing of the project's is written); twice, to prove the second run changes nothing
set -e; H=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-body; R=/home/user/Encounters; T=$H/stand/tree
rm -rf $T; mkdir -p $T/assets $T/tools $T/masters/v33.0/people; cp $R/tools/*.mjs $T/tools/; cp $H/tools/carriage.mjs $T/tools/; ln -s $R/node_modules $T/node_modules; cp $R/package.json $T/; cp $R/assets/p55zav.glb $R/assets/p55cheryl.glb $T/assets/
python3 -I $H/stand/calm.py $R/masters/v33.0/people/calm.sh $T/masters/v33.0/people/calm.sh; cd $T; sh masters/v33.0/people/calm.sh > $H/stand/run1.txt 2>&1 || { tail -n 5 $H/stand/run1.txt; exit 1; }
cp assets/p55zav.glb $H/stand/p55zav.glb; cp assets/p55cheryl.glb $H/stand/p55cheryl.glb; [ "$1" = once ] || { sh masters/v33.0/people/calm.sh > $H/stand/run2.txt 2>&1; }; ls -la $H/stand/*.glb | awk '{print $5,$9}'; sha1sum $H/stand/*.glb | cut -c1-12
