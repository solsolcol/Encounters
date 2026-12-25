#!/bin/sh
# parts3.sh : parcel 3 (her mouth and the shut eyes) as one patch on the newest pushed version, made by git in an index of its own
cd "$(dirname "$0")"; D=$PWD; R=/home/user/Encounters; H=$(cat base.txt); T=$(mktemp -d); mkdir $T/o; export GIT_INDEX_FILE=$T/i GIT_OBJECT_DIRECTORY=$T/o GIT_ALTERNATE_OBJECT_DIRECTORIES=$R/.git/objects GIT_DIR=$R/.git
F5="masters/v33.0/parts/c_zface.js src/faces/mix.mjs src/faces/lids.mjs src/faces/skin.mjs src/faces/cast.mjs tools/face/lidatlas.py"
put() { b=$(git hash-object -w --no-filters "$2"); git update-index --add --cacheinfo 100644,$b,"$1"; }
git read-tree $H; A=$(git write-tree); for f in $F5; do put $f tree/$f; done; C=$(git write-tree); git diff-tree -r -p $A $C > out/5.diff; git diff-tree -r --stat $A $C; unset GIT_INDEX_FILE GIT_OBJECT_DIRECTORY GIT_ALTERNATE_OBJECT_DIRECTORIES GIT_DIR; rm -r $T
echo "5: +$(grep -c '^+[^+]' out/5.diff) -$(grep -c '^-[^-]' out/5.diff)"; cd $R && git apply --check $D/out/5.diff && echo "5 lies on the project"
