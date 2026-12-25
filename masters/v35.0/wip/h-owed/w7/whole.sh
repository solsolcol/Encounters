#!/bin/bash
# w7/whole.sh [keys] · the five small mends made whole: each part's change laid on the small copy of the tree (w7/t), the chapter assembled from it, and the chapter file's own change added to the diff (the build refuses a chapter that is not the very file its parts make)
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; T=$K/w7/t; cd /home/user/Encounters; python3 -I $K/w7/five.py > /dev/null || exit 1
for p in "v28.0 e4c5 e4" "v29.0 e5c1 e5" "v30.0 e5c2 e5" "v31.0 e5c3 e5" "v32.0 e5c4 e5"; do set -- $p; case " ${KEYS:-e4c5 e5c1 e5c2 e5c3 e5c4} " in *" $2 "*) ;; *) continue;; esac
  git archive HEAD masters/$1/parts masters/$1/assemble.py $(git ls-tree --name-only HEAD masters/$1/pinned masters/$1/script 2>/dev/null) | tar -x -C $T || exit 1
  git show HEAD:src/main.js > $T/src/main.js; (cd $T && git apply $K/w7/five/continue-$2.diff) || exit 1
  timeout 100 python3 -I $T/masters/$1/assemble.py --out $T/$2.js > $T/$2.log 2>&1 || { tail -n 3 $T/$2.log; exit 1; }
  mkdir -p $T/x/a/src/chapters/$3 $T/x/b/src/chapters/$3; git show HEAD:src/chapters/$3/$2.js > $T/x/a/src/chapters/$3/$2.js; cp $T/$2.js $T/x/b/src/chapters/$3/$2.js
  (cat $K/w7/five/continue-$2.diff; cd $T/x && git diff --no-index --no-prefix a/src/chapters/$3/$2.js b/src/chapters/$3/$2.js) > $S/accepted/continue-$2.diff
  git apply --check $S/accepted/continue-$2.diff && echo "$2 $(wc -c < $S/accepted/continue-$2.diff) bytes $(sha1sum $S/accepted/continue-$2.diff | cut -c1-12) applies; lines of the chapter file changed: $(grep -c '^[-+][^-+]' $S/accepted/continue-$2.diff)"; done
