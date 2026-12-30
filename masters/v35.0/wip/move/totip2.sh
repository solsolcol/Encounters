#!/bin/bash
# totip2.sh: my work (wt/w4, uncommitted over 3b9a06cf) laid on the light copy at the newest tip (wt/w5): text by a merge of three, bodies as new files, the generated ones made again
S=/tmp/claude-0/s/917798009212/scratchpad; A=$S/ag/move/wt/w4; B=$S/ag/move/wt/w5; O=3b9a06cf; cd $B
for f in $(git -C $A status --porcelain | sed 's/^...//' | grep -v node_modules); do case $f in src/chapters/*|*/a_twins.js|docs/animlib.json|docs/ANIMATION-LIBRARY.md) continue;; assets/*.glb) cp $A/$f $f.new && mv -f $f.new $f; continue;; esac
  mkdir -p $(dirname $f); if git cat-file -e $O:$f 2>/dev/null; then git show $O:$f > /tmp/base.$$; git show HEAD:$f > /tmp/theirs.$$ 2>/dev/null || { echo "GONE IN THE TIP: $f"; continue; }; cp $A/$f /tmp/mine.$$; git merge-file -q -L mine -L base -L tip /tmp/mine.$$ /tmp/base.$$ /tmp/theirs.$$; C=$(grep -c '^<<<<<<<' /tmp/mine.$$); [ "$C" = 0 ] || echo "CONFLICT $f $C"; cp /tmp/mine.$$ $f.new; else cp $A/$f $f.new; fi; [ -x $A/$f ] && chmod +x $f.new; mv -f $f.new $f; done; rm -f /tmp/base.$$ /tmp/theirs.$$ /tmp/mine.$$
git status --short | grep -v node_modules
