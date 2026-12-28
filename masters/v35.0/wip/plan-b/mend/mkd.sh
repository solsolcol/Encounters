#!/bin/bash
# mkd.sh <chapter> <its file> <folder> : the standing build with one chapter's file in its place, as links (no copy kept)
B=$(ls -d /home/user/e55-s2* | tail -1); D=$3; mkdir -p $D/assets; for f in $B/*; do [ "$(basename $f)" != assets ] && ln -sfn $f $D/$(basename $f); done; for f in $B/assets/*; do ln -sfn $f $D/assets/$(basename $f); done; n=$(basename $(ls $D/assets/$1.*.js)); unlink $D/assets/$n; cp $2 $D/assets/$n; echo $D/assets/$n
