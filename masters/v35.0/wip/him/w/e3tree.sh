#!/bin/bash
# e3tree.sh · EPISODE 5 CHAPTER 3 WITH HIM IN IT, over the live build: in git's index only: the live build + mine (all of it but e5c4's) + the face engine as HEADS and I have it + the hotel director's own pieces (OUT/dir3.diff, dir3-engine.diff, with-him/c_zzbthrow.js). Writes w/him-e5c3.diff (mine alone) and prints the whole tree
set -e; S=/tmp/claude-0/s/917798009212/scratchpad; H=$S/ag/him; W=$H/w; D=$S/ag/dir3/OUT; LIVE=$(cat $W/live-t6.txt); cd $H/t6
git add -A -- . ':!node_modules' ':!tools/net' ':!masters/v35.0/wip' 2>/dev/null || true; T=$(git write-tree); B=$(cat $W/base-t6.txt); export GIT_INDEX_FILE=$W/i3; rm -f $W/i3; git read-tree $LIVE
git diff --binary $B $T -- . ':!src/chapters' ':!masters/v32.0' ':!assets/faces-e5c4.json' ':!masters/v34.0/faces/chapters/e5c4.json' ':!masters/v34.0/faces/data/e5c4*' ':!masters/v34.0/faces/notes/e5c4.txt' ':!tools/filmcheck/films/e5c4.js' ':!src/faces' ':!masters/v31.0/parts/a_twins.js' > $W/mine3.diff
git apply --cached --3way --whitespace=nowarn $W/mine3.diff 2>&1 | grep -v "cleanly\|Falling back\|^Performing" | head -8 | cut -c1-160 || true
git ls-tree -r $T -- src/faces | while read m t b f; do git update-index --add --cacheinfo $m,$b,"$f"; done
git ls-files -u | awk '{print "MEETS", $4}' | sort -u; M=$(git write-tree); git diff --binary $LIVE $M > $W/him-e5c3.diff; echo "mine for e5c3: tree $M, $(stat -c %s $W/him-e5c3.diff) bytes"
for f in dir3.diff dir3-engine.diff; do git apply --cached --3way --whitespace=nowarn $D/$f 2>&1 | grep -v "cleanly\|Falling back\|^Performing" | head -8 | cut -c1-160 || true; done
b=$(git hash-object -w $D/with-him/c_zzbthrow.js); git update-index --add --cacheinfo 100644,$b,masters/v31.0/parts/c_zzbthrow.js; git ls-files -u | awk '{print "MEETS", $4}' | sort -u; T7=$(git write-tree); echo "everything $T7"; echo $T7 > $W/e3.txt
rm -rf $W/ask/*; mkdir -p $W/ask; git diff --binary $LIVE $T7 -- . ':!src/chapters' ':!assets/*.glb' ':!assets/audio' ':!assets/audio-opus' ':!tools/net/*.json.gz' ':!*.npy' > $W/ask/all.diff
git diff --name-only $LIVE $T7 -- assets | grep "glb$\|audio" | while read f; do echo "$(git cat-file blob $T7:$f | sha256sum | cut -c1-64)  $f"; done > $W/ask/need.txt; cp $W/live-t6.txt $W/ask/live.txt; cp $W/gap/gap.js $W/ask/
tar cJf $W/all.txz -C $W ask; base64 -w 200 $W/all.txz > $W/himall.txt; echo "$(stat -c %s $W/ask/all.diff) bytes of diff, $(wc -l < $W/ask/need.txt) files needed, $(stat -c %s $W/himall.txt) sent, $(md5sum $W/all.txz | cut -c1-12)"
