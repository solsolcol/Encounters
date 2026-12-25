#!/bin/sh
# parts.sh : the parcels as patches one on the other, made by git itself in an index and an object folder of my own (nothing is written in the project): 4 (the camera, but for one line), 4b (that one line, with no context: its neighbour is H-LENS-BC's), 5 (mouth and lids)
cd "$(dirname "$0")"; D=$PWD; R=/home/user/Encounters; H=$(cat base.txt); mkdir -p out; T=$(mktemp -d); mkdir $T/o; export GIT_INDEX_FILE=$T/i GIT_OBJECT_DIRECTORY=$T/o GIT_ALTERNATE_OBJECT_DIRECTORIES=$R/.git/objects GIT_DIR=$R/.git
F4="masters/v33.0/parts/b_world.js masters/v33.0/parts/z_tail.js tools/lens/side.js tools/lens/README.md tools/lens/edge.py tools/lens/track.mjs tools/gpu/q/cutoff.js"; F5="masters/v33.0/parts/c_zface.js src/faces/mix.mjs src/faces/lids.mjs src/faces/skin.mjs src/faces/cast.mjs tools/face/lidatlas.py"; Y=masters/v33.0/parts/c_yfilm.js
python3 -I - layer/0.js layer/4.js layer/4a.js <<'P'
import sys
a,b,o=sys.argv[1:]; A=[l for l in open(a,encoding='utf-8') if "'him', 'zavier', E6(5.50, 1.45, 2.12)" in l]; s=open(b,encoding='utf-8').read(); B=[l for l in s.splitlines(True) if "'him', 'zavier', E6(5.74, 1.47, 1.10)" in l]; assert len(A)==1 and len(B)==1,(len(A),len(B)); open(o,'w',encoding='utf-8').write(s.replace(B[0],A[0]))
P
put() { b=$(git hash-object -w --no-filters "$2"); git update-index --add --cacheinfo 100644,$b,"$1"; }
git read-tree $H; A=$(git write-tree); for f in $F4; do put $f tree/$f; done; put $Y layer/4a.js; B=$(git write-tree); put $Y layer/4.js; B2=$(git write-tree); for f in $F5; do put $f tree/$f; done; C=$(git write-tree)
git diff-tree -p $A $B > out/4.diff; git diff-tree -p -U0 $B $B2 > out/4b.diff; git diff-tree -p $B2 $C > out/5.diff; git diff-tree -p $A $C > out/all.diff; unset GIT_INDEX_FILE GIT_OBJECT_DIRECTORY GIT_ALTERNATE_OBJECT_DIRECTORIES GIT_DIR; rm -r $T
for n in 4 4b 5; do echo "$n: +$(grep -c '^+[^+]' out/$n.diff) -$(grep -c '^-[^-]' out/$n.diff)"; done; cd $R && git apply --check $D/out/4.diff && echo "4 lies on the project" && git apply --check --unidiff-zero $D/out/4b.diff && echo "4b lies on the project"
