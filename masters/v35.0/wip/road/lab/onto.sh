#!/bin/sh
# onto.sh : piece one laid afresh on MAIN's newest commit: its parts by make.sh, its net list and its open items by their own diff; the build; the diff to hand over
set -e; R=/tmp/claude-0/s/917798009212/scratchpad/ag/road; cd $R/tree; git diff --binary HEAD -- docs/OPEN-ITEMS.md tools/net/allow/e5c4-3.json > $R/side.diff; T=$(git -C /home/user/Encounters rev-parse HEAD)
git checkout -q -f HEAD -- docs masters src tools; git reset -q; rm -f tools/net/allow/e5c4-3.json masters/v32.0/parts/b_worldz_light.js; git checkout -q -f --detach "$T"; git apply $R/side.diff; sh $R/lab/make.sh; git add -N tools/net/allow/e5c4-3.json masters/v32.0/parts/b_worldz_light.js
git diff --binary HEAD -- masters src/chapters docs tools/net > $R/OUT/road.diff; git log --oneline -1 | cut -c1-80; git diff --stat HEAD -- masters src/chapters docs tools/net | tail -9; wc -c $R/OUT/road.diff
