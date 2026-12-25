#!/bin/bash
# parcel.sh: the finale's parcel (an outline kept) cut whole on the branch as it stands now, the finale assembled again from its parts, into hand6/0-outline.diff
L=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam; cd /home/user/Encounters; T=origin/claude/vigilant-maxwell-frsy11; git fetch -q origin claude/vigilant-maxwell-frsy11; git log -1 --format='on %h' $T; python3 $L/parcel.py || exit 1
rm -rf $L/edge/fin33; mkdir -p $L/edge/fin33; git archive $T masters/v33.0/parts | tar x -C $L/edge/fin33; P=$L/edge/fin33/masters/v33.0/parts; cp $L/edge/parcel/masters/v33.0/parts/c_yfilm.js $P/; timeout 200 python3 -I tools/assemble.py --chapter e5c5 --parts $P --out $L/edge/fin33/now.js 2>&1 | tail -1 | cut -c1-120; git show $T:src/chapters/e5/e5c5.js > $L/edge/fin33/was.js
python3 - <<'EOF'
import difflib
L='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam/'; p='src/chapters/e5/e5c5.js'
a=open(L+'edge/fin33/was.js',encoding='utf-8').read(); b=open(L+'edge/fin33/now.js',encoding='utf-8').read(); u=list(difflib.unified_diff(a.splitlines(True),b.splitlines(True),'a/'+p,'b/'+p)); print('the finale:',sum(1 for l in u if l[0]=='-' and l[1]!='-'),'line gone,',sum(1 for l in u if l[0]=='+' and l[1]!='+'),'come')
open(L+'hand6/0-outline.diff','w',encoding='utf-8').write(open(L+'edge/parcel/outline.diff',encoding='utf-8').read()+'diff --git a/%s b/%s\n'%(p,p)+''.join(u))
EOF
W=$(mktemp -d); git -C /home/user/Encounters worktree list > /dev/null; mkdir -p $W/t; git archive $T src/main.js src/chapters/e5/e5c5.js masters/v33.0/parts/c_yfilm.js fixturetest.mjs docs/SEAMS.md | tar x -C $W/t; (cd $W/t && git init -q . && git apply $L/hand6/0-outline.diff && cmp src/chapters/e5/e5c5.js $L/edge/fin33/now.js && cmp src/main.js $L/edge/parcel/src/main.js && node --check fixturetest.mjs && echo "applies on the tip and gives the files tried"); rm -rf $W
