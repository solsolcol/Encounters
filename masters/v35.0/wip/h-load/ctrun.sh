#!/bin/bash
# ctrun.sh <tree> : the chapters' test on a tree of mine, whatever is not in it lent by the project by links
R=/home/user/Encounters; T=$1; cd $T || exit 1; for f in $(git -C $R ls-files | grep -v "^masters/\|^assets/\|^dist/" | cut -d/ -f1 | sort -u) assets node_modules; do [ -e "$f" ] || ln -s "$R/$f" "$f"; done; for d in tools docs masters masters/v33.0; do [ -d "$d" ] && [ ! -L "$d" ] && for f in $(ls $R/$d); do [ -e "$d/$f" ] || ln -s "$R/$d/$f" "$d/$f"; done; done; for d in src src/faces; do for f in $(ls $R/$d); do [ -e "$d/$f" ] || ln -s "$R/$d/$f" "$d/$f"; done; done
node chaptertest.mjs 2>&1
