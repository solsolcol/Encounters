#!/bin/bash
# l.sh <scene> ... : a scratch copy of t270 (l270) into which the named scenes' new recordings are laid (tools/talkland.py) and given their faces (newlines.py): what DIR3 needs before those lines are in the tree
set -e; S=/tmp/claude-0/s/917798009212/scratchpad; M=$S/ag/heads2; cd $M; [ -d l270 ] && rm -rf "$M/l270"; mkdir l270; cd t270; for f in $(ls -A | grep -v '^dist\|^\.git$\|^hellnote\|^wrapped\|^node_modules'); do cp -al $f ../l270/; done; ln -sfn $(readlink -f node_modules) ../l270/node_modules; cd ../l270
find masters/v31.0 src build.py masters/v34.0/faces/data masters/v34.0/faces/notes masters/v34.0/faces/chapters assets/faces-e5c3.json -type f -not -path '*/raw/*' -size -6M -print0 | while IFS= read -r -d '' f; do cp "$f" "$f.h2t" && mv -f "$f.h2t" "$f"; done
python3 -I tools/talkland.py v31.0 $S/ag/voice/OUT "$@" 2>&1 | tail -5 | cut -c1-400
