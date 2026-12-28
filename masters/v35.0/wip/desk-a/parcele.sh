#!/bin/sh
# parcele.sh : her hem, collar, the hair's hem, her ears and his one ear, one binary diff on the newest pushed version (files only; no chapter file, no number)
cd "$(dirname "$0")"; D=$PWD; R=/home/user/Encounters; H=$(git -C $R rev-parse HEAD); T=$(mktemp -d); mkdir $T/o; mkdir -p out/e
for f in masters/v33.0/people/RECORD.md masters/v33.0/people/people.sh masters/v33.0/people/tailor.sh tools/tailor.mjs tools/face/faceraw.mjs tools/face/pass.json; do mkdir -p $T/w/$(dirname $f); git -C $R show $H:$f > $T/w/$f; done
(cd $T/w && patch -p1 -s < $D/../h-owed/hand/10-borders.patch) || exit 1
P=../hunt-gone/patch-lap; for f in tools/tailor.mjs tools/face/borderpaint.py tools/face/faceraw.mjs masters/v33.0/people/tailor.sh masters/v33.0/people/borders.sh; do cp $P/$f $T/w/$f; done
mkdir -p $T/w/assets; cp $P/assets/p55cheryl.glb $P/assets/p55cherylh.glb ../h-owed/hand/borders/p55zavh.glb $T/w/assets/
python3 -I - $T/w/tools/face/pass.json t2/tools/face/pass.json $T/w/assets/p55cherylh.glb $T/w/assets/p55zavh.glb <<'P'
import sys,json,hashlib
p,m,*A=sys.argv[1:]; P=json.load(open(p)); M=json.load(open(m))
for a in A:
    h=hashlib.sha256(open(a,'rb').read()).hexdigest(); assert h in M,('no pass for',a); P[h]=M[h]; print('pass',a.split('/')[-1],h[:12],M[h]['on'])
json.dump(P,open(p,'w'),indent=1)
P
[ $? = 0 ] || exit 1
export GIT_INDEX_FILE=$T/i GIT_OBJECT_DIRECTORY=$T/o GIT_ALTERNATE_OBJECT_DIRECTORIES=$R/.git/objects GIT_DIR=$R/.git
git read-tree $H; A=$(git write-tree); (cd $T/w; find . -type f | sed 's#^\./##') | while read f; do b=$(git hash-object -w --no-filters $T/w/$f); git update-index --add --cacheinfo 100644,$b,"$f"; done; B=$(git write-tree)
git diff-tree -r -p --binary $A $B > out/e.diff; git diff-tree -r --stat $A $B; git diff-tree -r -p $A $B -- masters tools > out/e/text.diff
unset GIT_INDEX_FILE GIT_OBJECT_DIRECTORY GIT_ALTERNATE_OBJECT_DIRECTORIES GIT_DIR; rm -rf $T; (cd $R && git apply --check $D/out/e.diff && echo "e lies on $H"); ls -la out/e.diff | awk '{print $5}'
