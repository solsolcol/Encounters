#!/bin/bash
# mkdiff.sh <n> : my tree against the tip, as a patch `git apply` takes in the repository
cd /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-b
git diff --no-index --no-color --src-prefix=a/ --dst-prefix=b/ base tree > out/$1.tmp; sed -E 's#(a|b)/(base|tree)/#\1/#g' out/$1.tmp | grep -v '^Binary files' > out/$1.diff; rm -f out/$1.tmp; grep "^diff --git" out/$1.diff | cut -c1-120; wc -c out/$1.diff
