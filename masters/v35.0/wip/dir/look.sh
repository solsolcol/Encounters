#!/bin/bash
# look.sh <name> <film> <shots,shots,...> [phone desk]: the landing's own chapter (land/, relay.sh) looked at on GitHub's free machines: the newest commit's own build with MOVE's newest bodies (the patch), and in it my chapter's file laid over the built one; <shots>: groups by /, numbers in a group by commas (8,13/14-15), each group a machine a screen
S=/tmp/claude-0/s/917798009212/scratchpad/ag/dir; N=$1; F=$2; G=$3; shift 3; SC=${*:-phone desk}; cd $S/land || exit 1; C=$(cat $S/w/land/base)
B="benny desmond jason lily rose ryan"; for b in $B; do rm -f assets/p54$b.glb; ln $S/tree/assets/p54$b.glb assets/p54$b.glb; done
git diff --binary HEAD -- $(for b in $B; do echo assets/p54$b.glb; done) > $S/w/look-bodies.diff; true
mkdir -p $S/w/with; rm -f $S/w/with/*; gzip -9nc $S/land/src/chapters/e5/e5c4.js | base64 > $S/w/with/e5c4look.txt; A=(); for sc in $SC; do for g in ${G//\// }; do A+=("$N-$sc-${g//,/_}" "base64 -d farm-with/e5c4look.txt | gunzip > /tmp/c.js && cp /tmp/c.js \$(ls dist/assets/e5c4.*.js | head -1) && ENC_DIST=dist bash tools/films/board.sh e5c4 $F shots=$g one=$sc"); done; done
cd /home/user/Encounters && python3 -I tools/farm/farm.py ask "${A[@]}" --patch $S/w/look-bodies.diff --on github --with $S/w/with/e5c4look.txt --commit $C --by DIR --mins 25 > $S/w/look-$N.log 2>&1; echo "DONE $?" >> $S/w/look-$N.log
