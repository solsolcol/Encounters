#!/bin/bash
# variant.sh <name> [NOPIM=1] [NOLIGHT=1]: the joined version without one of the others' parts, only as a patch for the farm (w/var-<name>.diff)
D=/tmp/claude-0/s/917798009212/scratchpad/ag/dir3; N=$1; shift; for a in "$@"; do export "$a"; done
H=$(cat $D/w/open.base); export GIT_DIR=$D/w/g/.git GIT_INDEX_FILE=$D/w/g/var-$N.index; rm -f "$GIT_INDEX_FILE"; git read-tree $H && git apply --cached --whitespace=nowarn $D/../him/OUT/opening-with-him.diff || exit 1
python3 -I $D/w/joinfix.py him || exit 1
if [ -z "$NOLIGHT" ]; then git apply --cached --whitespace=nowarn --exclude='src/chapters/*' $D/../road/OUT/e5c3-light.diff || exit 1; fi
H2=$D/../heads2/OUT; if [ -z "$NOPIM" ]; then git apply --cached --3way --whitespace=nowarn --exclude='src/chapters/*' --exclude=docs/FACE-STANDARD.md --exclude=docs/SEAMS.md --exclude=tools/face/standard.json --exclude='src/faces/*' --exclude=masters/v31.0/assemble.py $H2/pim.diff > $D/w/pim-$N.log 2>&1 || exit 1; git update-index --add --cacheinfo 100644,$(git hash-object -w $H2/final/p53pimhf.glb),assets/p53pimhf.glb; python3 -I $D/w/joinfix.py pim || exit 1; fi
git update-index --add --cacheinfo 100644,$(git hash-object -w $D/w/e5c3-opening.json),tools/net/allow/e5c3-opening.json
git diff --cached --binary $H -- . ':!src/chapters' ':!assets/*.glb' > $D/w/var-$N.diff; ls -la $D/w/var-$N.diff | awk '{print $5}'
