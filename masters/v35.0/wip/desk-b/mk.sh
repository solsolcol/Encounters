#!/bin/bash
# mk.sh <commit> : both parcels made again on that commit (1: the engine's, with a build number; 2: tools and tests)
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; D=$S/ag/desk-b; cd $D; T=$(git -C /home/user/Encounters rev-parse ${1:-HEAD}); echo $T > tip.txt; P="src tools shell.html build.py wrap.py package.json fixturetest.mjs leaktest.mjs hudtest.mjs chaptertest.mjs testlib.mjs runtests.mjs docs/SEAMS.md docs/WORKFLOW.md docs/OPEN-ITEMS.md masters/v33.0/parts masters/v33.0/pinned masters/v33.0/assemble.py masters/v33.0/script masters/v33.0/sound/breath/MADE.json masters/v33.0/voices/phone.json"
rm -rf base tree tree2; mkdir base; git -C /home/user/Encounters archive $T $(for p in $P; do git -C /home/user/Encounters cat-file -e $T:$p 2>/dev/null && echo $p; done) | tar xf - -C base; cp -r base tree; cp -r base tree2
ln -s /home/user/Encounters/node_modules base/node_modules; ln -s /home/user/Encounters/node_modules tree/node_modules
cat > cut.py <<'P'
# the engine's part of H-OWED's patch 8 (the sound asked for and in no pack) goes with parcel 1, the rest with parcel 2
import re,sys
s=open(sys.argv[1],encoding='utf-8').read(); H=re.split(r'(?m)^(?=diff --git )',s); A=[h for h in H if h.startswith('diff --git a/src/main.js')]; B=[h for h in H if h.startswith('diff --git') and h not in A]
open(sys.argv[2],'w',encoding='utf-8').write(''.join(A)); open(sys.argv[3],'w',encoding='utf-8').write(''.join(B))
P
python3 -I cut.py $S/ag/h-owed/hand/8-told-askscan-note.patch s1.diff s2.diff
sh $S/ag/h-speed/setA/lay.sh $D/tree > lay.log 2>&1 || { tail -n 3 lay.log; exit 1; }; (cd tree && git init -q . && git apply ../s1.diff && echo "told in"; rm -rf .git); python3 -I $D/mineA.py $D/tree/ && (cd tree && python3 -I masters/v33.0/assemble.py 2>&1 | tail -n 1 | cut -c1-150) && echo "mine A in"; node --check tree/src/chapters/e5/e5c5.js && echo "1 made: $(tail -n 1 lay.log | cut -c1-140)"
(cd tree2 && git init -q . && git apply ../s2.diff && echo "scan in"; for f in $S/ag/h-farm/hud-parts.patch $S/ag/h-farm/conveyor.patch; do git apply $f && echo "$(basename $f) in"; done; rm -rf .git); python3 -I $D/mine.py $D/tree2/ && echo "mine in"
rm -f base/node_modules tree/node_modules
for n in 1 2; do t=tree; [ $n = 2 ] && t=tree2; git diff --no-index --no-color --src-prefix=a/ --dst-prefix=b/ base $t | sed -E "s#(a|b)/(base|$t)/#\1/#g" | grep -v '^Binary files' > out/$n.diff; echo "== $n"; grep "^diff --git" out/$n.diff | sed 's/ b.*//' | cut -c12-; git -C /home/user/Encounters apply --check $D/out/$n.diff && echo LIES; done
