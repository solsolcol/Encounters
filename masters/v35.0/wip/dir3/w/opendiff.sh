#!/bin/bash
# opendiff.sh: OUT/opening.diff over w/open.base from tree2/ (an index of my own: tree2's git re-reads every heavy file)
D=/tmp/claude-0/s/917798009212/scratchpad/ag/dir3; H=$(cat $D/w/open.base); cd $D/tree2 || exit 1; export GIT_DIR=$D/w/g/.git GIT_WORK_TREE=$D/tree2 GIT_INDEX_FILE=$D/w/g/open.index; git read-tree $H; F="src/faces/lids.mjs src/main.js src/people src/films masters/v31.0/parts masters/v31.0/assemble.py build.py assets/faces-e5c3.json chaptertest.mjs masters/v34.0/faces/chapters/e5c3.json masters/v34.0/faces/data/e5c3-lipmarks.json masters/v34.0/faces/data/e5c3-rows.json.gz masters/v34.0/faces/notes/e5c3.txt"
git add -N masters/v34.0/faces/chapters/e5c3.json masters/v34.0/faces/data masters/v34.0/faces/notes/e5c3.txt
git add -N src/people src/films masters/v31.0/parts assets/faces-e5c3.json; git diff --binary $H -- $F > $D/OUT/opening.diff; git diff --stat $H -- $F | cat; ls -la $D/OUT/opening.diff | awk '{print $5}'
