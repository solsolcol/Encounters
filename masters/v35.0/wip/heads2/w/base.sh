#!/bin/bash
# base.sh [<commit>] : my copy laid anew: that commit (or where it stands), HEADS' piece as it is this minute, HIM's for e5c3 and the engine; all of it goes into the INDEX, so `git diff` is my own change alone; then my own change over it (w/own.diff, kept first)
set -e; S=/tmp/claude-0/s/917798009212/scratchpad; M=$S/ag/heads2; cd $M/tree; export GIT_OPTIONAL_LOCKS=0
if [ -z "$NOKEEP" ]; then git add -N . ':!node_modules' 2>/dev/null || true; git diff --binary -- . ':!node_modules' ':!src/chapters' ':!assets/*.glb' > $M/w/own.diff; cp $M/w/own.diff $M/w/own-$(date +%H%M).diff; wc -c < $M/w/own.diff; fi
(cd $S/ag/heads/tree; git diff --binary HEAD -- . ':!node_modules' ':!assets/*.glb') > $M/w/heads-piece.diff
(cd $S/ag/him/t3; git diff --binary -- . ':!node_modules' ':!src/chapters' ':!masters/v32.0' ':!masters/v34.0/faces/*/e5c4*' ':!assets/faces-e5c4.json' ':!tools/filmcheck/films/e5c4.js' ':!assets/*.glb') > $M/w/him.diff
git diff --name-only --diff-filter=A HEAD | grep -v node_modules > $M/w/new.txt || true; git ls-files --others --exclude-standard | grep -v '^node_modules' >> $M/w/new.txt || true
git checkout -q -f ${1:-HEAD} -- . 2>/dev/null || true; git reset -q; [ -z "$1" ] || git checkout -q --detach -f $1; git checkout -q -- . ; sort -u $M/w/new.txt | while read -r f; do [ -z "$f" ] || git ls-files --error-unmatch "$f" > /dev/null 2>&1 || rm -f "$f"; done
git log -1 --format='on %h %s' | cut -c1-100
git apply --3way --whitespace=nowarn $M/w/heads-piece.diff 2>&1 | grep -i "conflict\|error" || true
git apply --3way --whitespace=nowarn $M/w/him.diff 2>&1 | grep -i "conflict\|error" || true
git diff --name-only --diff-filter=U | sed 's/^/CONFLICT /'
python3 -I $M/w/meet.py || true
# (a_twins.js of e5c3 is written by assembling: the commit's own; everything of theirs is in the index now, mine goes over it in the working copy alone)
git checkout -q HEAD -- masters/v31.0/parts/a_twins.js; git add -A -- . ':!node_modules' ':!src/chapters' 2>/dev/null || true
[ -z "$(git diff --name-only --diff-filter=U)" ] || { echo "STILL IN CONFLICT"; exit 1; }
if [ -z "$NOKEEP" ] && [ -s $M/w/own.diff ]; then git apply --whitespace=nowarn --exclude=masters/v31.0/parts/a_twins.js $M/w/own.diff && echo "MINE LAID" || { echo "MINE: BY HAND (git apply --reject)"; git apply --reject --whitespace=nowarn --exclude=masters/v31.0/parts/a_twins.js $M/w/own.diff 2>&1 | grep -i 'reject\|error' | head; }; fi
git status --short | grep -v node_modules | awk '{print $1}' | sort | uniq -c
