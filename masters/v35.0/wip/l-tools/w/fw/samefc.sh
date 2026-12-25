#!/bin/bash
# samefc.sh <chapter> <desk|phone>: the motion check as the commit has it and as the patch makes it, on one build, answer for answer
C=$1; [ "$2" = phone ] && export FRAME=phone; W=$PWD; O=$HOME/oldt; rm -rf $O; mkdir -p $O; cp -a tools $O/tools; for x in node_modules testlib.mjs masters src package.json; do ln -s $W/$x $O/$x; done
for f in $(git diff --name-only HEAD -- tools); do rm -f $O/$f; git show HEAD:$f > $O/$f; done; for f in $(git ls-files -o --exclude-standard tools); do rm -f $O/$f; done
python3 -I - "$W" "$O" <<'P'
import sys
p=sys.argv[2]+'/tools/filmcheck/filmcheck.mjs'; s=open(p).read(); m=open(sys.argv[1]+'/tools/filmcheck/filmcheck.mjs').read(); i=m.index("if (!GAME) await p.waitForFunction(() => { const w = window, n = (w.__enc.loads"); l=m[i+len("if (!GAME) "):m.index('\n',i)+1]; a="await new Promise(r => setTimeout(r, QUICK ? 300 : 1500));"; assert s.count(a)==1; open(p,'w').write(s.replace(a,l+a))
P
export QUICK=1 PAGES=3 CH=$C; (cd $O && OUT=$W/old.json node tools/filmcheck/filmcheck.mjs > $W/old.txt 2>&1); echo "as the commit has it: $(grep PASSED old.txt | cut -c1-140)"; OUT=$W/new.json node tools/filmcheck/filmcheck.mjs > new.txt 2>&1; echo "with the patch:       $(grep PASSED new.txt | cut -c1-140)"
python3 -I farm-with/same.py old.json new.json
