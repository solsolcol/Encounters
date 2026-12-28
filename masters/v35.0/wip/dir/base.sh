#!/bin/bash
# base.sh <diff> ...: the newest pieces of the others laid under mine in my copy (LENS: his engine and tools; HIM when it is there), kept in the index so that `git diff` is mine alone. My own files (docs, z_shots.js, z_tail.js, the chapter) are never theirs here
S=/tmp/claude-0/s/917798009212/scratchpad; cd $S/ag/dir/tree || exit 1
for f in $(git diff --cached --name-only); do git reset -q HEAD -- "$f"; if git cat-file -e HEAD:"$f" 2>/dev/null; then git checkout -q HEAD -- "$f"; else rm -f "$f"; fi; done
for d in "$@"; do git apply --index --exclude='masters/v32.0/parts/z_tail.js' --exclude='src/chapters/*' "$d" && echo "laid $(basename $d)" || { echo "DOES NOT LAY: $d"; exit 1; }; done
