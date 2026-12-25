#!/bin/sh
# mk.sh <number> <file> [<file> ...] : a/ (as the tip has them) and b/ (to be changed) for one mend
M=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-net/h2/m/$1; shift; cd /home/user/Encounters; for f in "$@"; do mkdir -p $M/a/$(dirname $f) $M/b/$(dirname $f); git show HEAD:$f > $M/a/$f 2>/dev/null; cp $M/a/$f $M/b/$f; done
