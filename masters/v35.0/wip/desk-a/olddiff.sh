#!/bin/bash
# olddiff.sh <masters/vNN.N> <key> <folder with parts/ and <key>.js> <out.diff> : the newest commit with those parts and that chapter in their places, as one diff (objects and index of my own; nothing written in the project)
set -e; D=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-a; R=/home/user/Encounters; H=${H:-$(git -C $R rev-parse HEAD)}; mkdir -p $D/obj $D/steps
G() { GIT_DIR=$R/.git GIT_INDEX_FILE=$D/steps/.idx.old GIT_OBJECT_DIRECTORY=$D/obj GIT_ALTERNATE_OBJECT_DIRECTORIES=$R/.git/objects git "$@"; }
G read-tree $H; for f in $3/parts/*.js; do b=$(G hash-object -w $f); G update-index --add --cacheinfo 100644,$b,$1/parts/$(basename $f); done
E=$(G ls-files "src/chapters/*/$2.js" "src/chapters/$2.js" | head -1); G update-index --add --cacheinfo 100644,$(G hash-object -w $3/$2.js),$E; T=$(G write-tree); G diff --binary $H $T > $4; rm -f $D/steps/.idx.old
echo "$4 $(stat -c %s $4) bytes $(sha1sum $4 | cut -c1-12) over $(git -C $R rev-parse --short $H)"; grep "^diff --git" $4 | sed 's# b/.*##' | cut -c12-90
