#!/bin/bash
# make3.sh : the two people's files from those that stood before the stand's piece (205ef523~1), by the recipe as it will stand; twice, to prove the second run changes nothing
set -e; H=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-body; R=/home/user/Encounters; T=$H/stand/tree3
rm -rf $T; mkdir -p $T/assets $T/tools $T/masters/v33.0/people; cp $R/tools/*.mjs $T/tools/; cp $H/tools/carriage.mjs $H/tools/takeread.mjs $T/tools/; ln -s $R/node_modules $T/node_modules; cp $R/package.json $T/; cp $H/old/p55zav.glb $H/old/p55cheryl.glb $T/assets/; cp $H/stand/calm3.sh $T/masters/v33.0/people/calm.sh
cd $T; sh masters/v33.0/people/calm.sh > $H/stand/run31.txt 2>&1 || { tail -n 5 $H/stand/run31.txt; exit 1; }; sha1sum assets/*.glb | cut -c1-12; mkdir -p $H/stand/w3; cp assets/p55zav.glb assets/p55cheryl.glb $H/stand/w3/; sh masters/v33.0/people/calm.sh > $H/stand/run32.txt 2>&1; sha1sum assets/*.glb | cut -c1-12
