#!/bin/sh
# rebase.sh : my parts laid again over MAIN's newest commit (the parts' own diff only; the chapter is put together anew)
set -e; cd /tmp/claude-0/s/917798009212/scratchpad/ag/road/tree; T=$(git -C /home/user/Encounters rev-parse HEAD); git add -N masters/v32.0/parts/b_worldz_light.js 2>/dev/null || true; git diff --binary HEAD -- masters docs tools > ../parts.diff; wc -c ../parts.diff
git checkout -q -f --detach "$T"; git clean -fdq masters src; git apply --3way ../parts.diff; git reset -q; git add -N masters/v32.0/parts/b_worldz_light.js; python3 -I tools/assemble.py --chapter e5c4 | tail -1; node --check src/chapters/e5/e5c4.js; git log --oneline -1; git status --short | head
