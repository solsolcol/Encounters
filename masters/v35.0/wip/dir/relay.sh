#!/bin/bash
# relay.sh: my whole recipe from the top: the staging and pictures into tree/ (fence.sh), then the landing of the fence and the turn over the live chapter into land/ (mkfence.py on a clean land/)
S=/tmp/claude-0/s/917798009212/scratchpad/ag/dir; cp $S/w/turn1.py $S/w/fence9.py; bash $S/w/fence.sh 2>&1 | tail -1 | cut -c1-260 || exit 1
cd $S/land || exit 1; [ "$(git rev-parse --show-toplevel)" = "$S/land" ] || exit 1
git checkout -q HEAD -- masters src assets build.py docs tools; rm -f masters/v32.0/parts/c_yopenf.js; for f in $(git status --porcelain | grep "^??" | cut -c4- | grep "^assets/audio"); do rm -f "$f"; done
FILMS=${FILMS:-fence,turn} python3 -I $S/w/land/mkfence.py
