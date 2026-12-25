#!/bin/bash
# rebase.sh <new commit> : tree and sum brought to a newer tip (files the tip changed since base.txt; a file the makers' pieces touch is made again by sum.sh)
cd "$(dirname "$0")"; R=/home/user/Encounters; H=$(cat base.txt); N=$1; n=0
for f in $(git -C $R diff --name-only --diff-filter=ACM $H $N); do for t in tree sum; do case "$f" in docs/*|.github/*) continue;; esac; [ -d $t/$(dirname $f) ] || continue; [ -L $t/$f ] && continue
  if [ $t = sum ] && ! git -C $R show $H:$f 2>/dev/null | cmp -s - sum/$f; then [ -f sum/$f ] && { echo "OURS TOO: $f"; continue; }; fi
  git -C $R show $N:$f > .rb && cp .rb $t/$f.rb && mv $t/$f.rb $t/$f; n=$((n+1)); done; done; rm -f .rb; echo $N > base.txt; echo "$n files brought to $(git -C $R log -1 --format='%h %s' $N | cut -c1-80)"
