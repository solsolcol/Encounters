#!/bin/bash
# all.sh <key> <PLAN-B's diff | none> : hand7/<key>-life.diff (mine alone, over PLAN-B's: its parts, the chapter, my allow list and, where the chapter needs it, the seam's own mend) and hand7/<key>-all.diff (the pushed tip -> PLAN-B's and mine: what the checks and the cameras are given)
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; L=$S/ag/l-cam; k=$1; D=$2; T=origin/claude/vigilant-maxwell-frsy11
V=$(python3 -c "print({'e5c4':'v32.0','e5c3':'v31.0','e5c2':'v30.0','e5c1':'v29.0','e4c5':'v28.0','e4c4':'v27.0'}['$k'])"); [ "$D" = none ] && python3 $L/ch/mkbase.py $k none > /dev/null || python3 $L/ch/mkbase.py $k $D > /dev/null || exit 1; rm -f $L/ch/$k/mine.js; bash $L/ch/mk2.sh $k > /root/lcam/mk2.txt 2>&1; [ -s $L/ch/$k/mine.js ] && node --check $L/ch/$k/mine.js || { tail -2 /root/lcam/mk2.txt; exit 1; }      # (always over the newest of both)
W=/root/lcam/k-$k; rm -rf /root/lcam/k-$k; mkdir -p $W/a; cd /home/user/Encounters
git archive $T src/chapters/${k:0:2}/$k.js masters/$V tools/net/allow tools/filmcheck/$k docs/inventory/$k.json src/films/over.mjs src/films/heads.mjs src/main.js fixturetest.mjs 2>/dev/null | tar x -C $W/a || git archive $T src/chapters/${k:0:2}/$k.js masters/$V tools/net/allow docs/inventory/$k.json src/films/over.mjs src/films/heads.mjs src/main.js fixturetest.mjs | tar x -C $W/a
P=docs/V35.0-$(echo $k | tr a-z A-Z).md; [ -f $L/ch/$k/page.py ] && git archive $T $P | tar x -C $W/a
cp -r $W/a $W/p; [ "$D" = none ] || (cd $W/p && GIT_CEILING_DIRECTORIES=$W git apply $D) || exit 1
cp -r $W/p $W/b; rm -rf $W/b/masters/$V/parts; cp -r $L/ch/$k/parts $W/b/masters/$V/parts; cp $L/ch/$k/mine.js $W/b/src/chapters/${k:0:2}/$k.js; for f in $L/allow/$k-*.json; do [ -f $f ] && cp $f $W/b/tools/net/allow/; done
if [ -f $L/ch/$k/AHEAD ]; then      # (a chapter whose parts hold work not in the game yet: the camera is laid on the chapter's own file as well, and both prints are written down where tools/chapterparts.py keeps them)
  F=/root/lcam/f-$k; rm -rf /root/lcam/f-$k; mkdir -p $F; cp $W/p/src/chapters/${k:0:2}/$k.js $F/one.js; for f in $(cat $L/ch/$k/AHEAD); do ln -s one.js $F/$f.js; done; python3 $L/ch/$k/mine.py $F > /dev/null || exit 1; node --check $F/one.js || exit 1; cp $F/one.js $W/b/src/chapters/${k:0:2}/$k.js
  python3 - $W/b/masters/$V/chapter.json $F/one.js $L/ch/$k/mine.js <<'E'
import sys,json,re,hashlib
p,one,made=sys.argv[1:]; s=open(p,encoding='utf-8').read(); h=lambda f: hashlib.sha1(open(f,'rb').read()).hexdigest()
for k,f in (('file',one),('made',made)):
    m=re.findall(r'"%s": "([0-9a-f]{40})"'%k,s); assert len(m)==1,(k,m); s=s.replace(m[0],h(f))
open(p,'w',encoding='utf-8').write(s); json.loads(s)
E
fi
[ -f $L/ch/$k/SEAT ] && { python3 $L/ch/seat.py $W/b || exit 1; }      # (edits on the engine as it is now: never a copy of my own older one, which would take back what others have put in since)
[ -f $L/ch/$k/page.py ] && { python3 $L/ch/$k/page.py $W/b/$P || exit 1; }      # (what the judge of its camera saw, on the chapter's own page)
cd $W; mkdir x1 x2; mv p x1/a; cp -r b x1/b; cd x1; git diff --no-index --no-prefix a b > $L/hand7/$k-life.diff; cd ..; mv a x2/a; mv b x2/b; cd x2; git diff --no-index --no-prefix a b > $L/hand7/$k-all.diff
for f in $k-life $k-all; do echo "$f: $(grep -c '^diff' $L/hand7/$f.diff) files, $(wc -c < $L/hand7/$f.diff) bytes"; done; rm -rf /root/lcam/k-$k; cd /home/user/Encounters; git apply --check $L/hand7/$k-all.diff && echo "lies on this tree"
