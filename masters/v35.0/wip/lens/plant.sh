#!/bin/bash
# plant.sh: each fault laid in a copy of the build's engine; the fixture's own proof must go red for every one
cd /tmp/claude-0/s/917798009212/scratchpad/ag/lens/tree; B=$1; P=/tmp/claude-0/s/917798009212/scratchpad/ag/lens/plants; mkdir -p $P; : > $P/out.txt
while IFS='~' read -r name from to; do [ -z "$name" ] && continue; D=$P/d; [ -d $D ] && rm -rf /tmp/claude-0/s/917798009212/scratchpad/ag/lens/plants/d; cp -al dist $D
python3 - "$D/$(echo $B | cut -d/ -f2-)" "$from" "$to" <<'PY'
import sys,os
p,a,b=sys.argv[1:4]; s=open(p,encoding='utf-8').read(); n=s.count(a); print('   found',n); assert n>=1,('not in the bundle',a); os.remove(p); open(p,'w',encoding='utf-8').write(s.replace(a,b))
PY
[ $? -ne 0 ] && { echo "$name: NOT LAID" >> $P/out.txt; continue; }
ENC_DIST=$D CHROMIUM_PATH=/opt/pw-browsers/chromium timeout 200 sh tools/bslot.sh node tools/probes/fixtureblock.mjs SHOTS-PROOF > $P/$name.txt 2>&1; echo "$name: exit $? $(grep -o '{"shotsAbsent.*' $P/$name.txt | head -1)" >> $P/out.txt; done < $2
echo PLANTS_DONE >> $P/out.txt
