#!/bin/sh
# lay.sh : my working tree made again from the base: today's files, my patches over them
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; H=$S/ag/h-body; set -e
rm -rf $H/enc/src/faces $H/enc/masters/v33.0/parts; cp -r $H/base/faces $H/enc/src/faces; cp -r $H/base/parts $H/enc/masters/v33.0/parts; cp $H/base/masters/v33.0/assemble.py $H/enc/masters/v33.0/assemble.py; rm -rf $H/enc/masters/v33.0/script; cp -r $H/base/masters/v33.0/script $H/enc/masters/v33.0/script
grep -q 'W.step(t).w / 0.12' $H/enc/masters/v33.0/parts/c_yfilm.js || python3 -I $H/stand/parts.py $H/enc
for p in $H/run/patch*.py; do python3 $p; done; for f in $H/enc/src/faces/*.mjs; do node --check $f; done; node $H/run/strict.mjs $H/enc/src/faces; echo laid
