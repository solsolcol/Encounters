#!/bin/bash
# totip.sh: my work (t2, over 6810bff9) laid on the light copy at the tip (wt/w4): text by three-way merge, bodies as new files, the generated ones made again
S=/tmp/claude-0/s/917798009212/scratchpad; A=$S/ag/move/t2; B=$S/ag/move/wt/w4; O=6810bff9; cd $B
for f in $(git -C $A diff --cached --name-only $O); do case $f in src/chapters/*|*/a_twins.js|docs/animlib.json|docs/ANIMATION-LIBRARY.md) continue;; assets/*.glb) mkdir -p $(dirname $f); cp $A/$f $f.new && mv -f $f.new $f; continue;; esac
  mkdir -p $(dirname $f); if git cat-file -e $O:$f 2>/dev/null; then git show $O:$f > /tmp/base.$$; git show HEAD:$f > /tmp/theirs.$$ 2>/dev/null || { echo "GONE IN THE TIP: $f"; continue; }; cp $A/$f /tmp/mine.$$; git merge-file -q -L mine -L base -L tip /tmp/mine.$$ /tmp/base.$$ /tmp/theirs.$$; C=$(grep -c '^<<<<<<<' /tmp/mine.$$); [ "$C" = 0 ] || echo "CONFLICT $f $C"; cp /tmp/mine.$$ $f.new; [ -x $A/$f ] && chmod +x $f.new; mv -f $f.new $f; else cp $A/$f $f.new && mv -f $f.new $f; fi; done; rm -f /tmp/*.$$
git status --short | grep -v node_modules
