#!/bin/bash
# base.sh <diff> ...: the newest pieces of the others laid under mine in my copy, kept in the index so that `git diff` is mine alone (docs and the generated chapter left out: mine are mine, the chapter is assembled). z_tail.js of LENS' is his own pilot of the opening: mine is used
S=/tmp/claude-0/s/917798009212/scratchpad; cd $S/ag/dir/tree || exit 1
for f in $(git diff --cached --name-only); do git reset -q HEAD -- "$f"; if git cat-file -e HEAD:"$f" 2>/dev/null; then git checkout -q HEAD -- "$f"; else rm -f "$f"; fi; done
for d in "$@"; do if git apply --index --exclude='masters/v32.0/parts/z_tail.js' --exclude='src/chapters/*' --exclude='docs/*' "$d" 2>/tmp/ba$$; then echo "laid $(basename $d)"; else
  if git apply --3way --index --exclude='masters/v32.0/parts/z_tail.js' --exclude='src/chapters/*' --exclude='docs/*' "$d" 2>/tmp/ba$$; then echo "laid with a merge $(basename $d)"; else python3 $S/ag/dir/meet.py; if grep -rln "^<<<<<<<" masters/v32.0/parts src/main.js chaptertest.mjs fixturetest.mjs build.py > /tmp/bb$$; then echo "DOES NOT LAY: $d"; cat /tmp/bb$$; exit 1; fi; git add -u . ; echo "laid with a meeting $(basename $d)"; fi; fi; done; rm -f /tmp/ba$$
