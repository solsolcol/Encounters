#!/bin/bash
# lay3.sh · e5c3 WHOLE FOR A CHECK: the hotel director's farm.diff lies in t3b; my newest files over it (his near body told as p55zavh: the light one is not in the tip), his marks as they stand in t4, assembled; w/f3.diff is what GitHub's machines are given
set -e; S=/tmp/claude-0/s/917798009212/scratchpad; T=$S/ag/him/t3b; F=$S/ag/him/t4; test -d $T/src; cd $T
for f in src/people/him.mjs src/people/himself.mjs src/people/himsit.mjs src/faces/cast.mjs src/faces/lids.mjs src/faces/mix.mjs masters/v31.0/parts/c_zzahim.js masters/v31.0/assemble.py; do sed 's/p55zavn/p55zavh/g' $F/$f > $f.new; mv -f $f.new $f; done
sed "s/p55zavn/p55zavh/g" masters/v31.0/parts/a_head.js > a.new; mv -f a.new masters/v31.0/parts/a_head.js
rm -f src/chapters/e5/e5c3.js; python3 -I tools/assemble.py --chapter e5c3 2>&1 | tail -n 1 | cut -c1-120; node --check src/chapters/e5/e5c3.js; git add -N src masters assets tools 2>/dev/null || true
git diff --binary HEAD -- . ':!node_modules' ':!src/chapters' ':!tools/net' ':!assets/p55zavn.glb' > ../w/f3.diff; ls -la ../w/f3.diff | awk '{print "f3.diff", $5}'
