#!/bin/bash
# mkpatch.sh <out folder> <file> ... : the patch of my tree against the main tree's HEAD, for these files
D=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools; O=$1; shift; rm -rf $D/pa; mkdir -p $D/pa/a $D/pa/b $O; cd /home/user/Encounters
for f in "$@"; do mkdir -p $D/pa/a/$(dirname $f) $D/pa/b/$(dirname $f); git cat-file -e "HEAD:$f" 2>/dev/null && git show "HEAD:$f" > $D/pa/a/$f; [ -e "$D/tree/$f" ] && cat "$D/tree/$f" > $D/pa/b/$f; [ -x "$D/tree/$f" ] && chmod +x $D/pa/b/$f; done
cd $D/pa; git diff --no-index --no-prefix a b > $O/patch.diff; cd /home/user/Encounters; git apply --check $O/patch.diff && echo "applies on $(git rev-parse --short HEAD)"; grep -c "^diff" $O/patch.diff; wc -c < $O/patch.diff
