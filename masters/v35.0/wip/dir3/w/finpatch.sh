#!/bin/bash
# finpatch.sh <file under the project> ...: the last whole joined version with these files of mine taken anew from tree2 (nobody else's newer work comes in with it); the parcel w/fin.tgz, w/fin-text.diff, OUT/opening-final.diff made again
D=/tmp/claude-0/s/917798009212/scratchpad/ag/dir3; H=$(cat $D/w/open.base); export GIT_DIR=$D/w/g/.git GIT_INDEX_FILE=$D/w/g/fin.index
for f in "$@"; do git update-index --add --cacheinfo 100644,$(git hash-object -w $D/tree2/$f),$f && echo "$f laid"; done
export GIT_WORK_TREE=$D/w/fin; git diff --cached --binary $H -- . ':!src/chapters' > $D/OUT/opening-final.diff; git diff --cached --binary $H -- . ':!src/chapters' ':!assets/*.glb' > $D/w/fin-text.diff; unset GIT_WORK_TREE
for f in "$@"; do rm -f "$D/w/fin/$f"; git checkout-index -f --prefix=$D/w/fin/ -- $f; done; cd $D/w/fin && tar czf $D/w/fin.tgz --exclude='*.glb' .; ls -la $D/OUT/opening-final.diff $D/w/fin-text.diff $D/w/fin.tgz | awk '{print $5}' | tr '\n' ' '; echo; [ -z "$NOSEND" ] && $D/w/send.sh $D/w/fin.tgz | tail -1 | tee $D/w/mk6.link
