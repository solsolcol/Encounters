#!/bin/bash
# join3.sh [try]: my newest parts laid on DIR's copy (ag/dir/tree), by a merge of three: the common ground is ag/whole/t268 (my second piece with HIM's and LENS'); my nine bodies; the two lines of mine in others' files; me54.py on DIR's c_zzface.js; `try`: DIR's list with the pictures I propose (try54.py). Packed as mini2.tar
S=/tmp/claude-0/s/917798009212/scratchpad; P=masters/v32.0/parts; D=$S/ag/dir/tree; B=$S/ag/whole/t268; M=$S/ag/move/t2; W=$S/ag/move/wt/j3; rm -rf "${W:?}"; mkdir -p $W/$P $W/tools/filmcheck/e5c4 $W/assets
for f in c_yfilm.js c_yhome.js c_ygait.js c_ymorning.js; do git merge-file -p --ours $M/$P/$f $B/$P/$f $D/$P/$f > $W/$P/$f; done; cp $M/$P/c_yphone.js $W/$P/; for n in benny desmond jason lily mala meiling ravi rose ryan; do cp $M/assets/p54$n.glb $W/assets/; done; cp $M/tools/filmcheck/e5c4/allow.json $W/tools/filmcheck/e5c4/
python3 - "$W/$P/c_yfilm.js" "$D/$P/c_yfilm.js" <<'PY'
import sys,re
p,d=sys.argv[1:3]; s=open(p,encoding='utf-8').read(); o=open(d,encoding='utf-8').read()
m=re.search(r"return stubFilm\('fence', keys, (\[\[0, .*?\]), \(t\) => \{ fenceF",o); n=re.search(r"return stubFilm\('fence', keys, (\[\[0, .*?\]), \(t\) => \{ fenceF",s)
if m and n and m.group(1)!=n.group(1): s=s[:n.start(1)]+m.group(1)+s[n.end(1):]; print('the fence stands in',m.group(1)[:80])
for w in ('spotsMake','fencePhonesOff','<<<<<<<','>>>>>>>'):
    if w in s: sys.exit('join3: '+w+' is still in it')
open(p,'w',encoding='utf-8').write(s)
PY
cp $D/$P/c_zzface.js $W/$P/; cp $D/$P/a_*.js $D/$P/b_*.js $D/$P/c_cast.js $D/$P/c_castlight.js $W/$P/ 2>/dev/null; python3 $S/ag/move/me54.py $W/$P/c_zzface.js; rm -f $W/$P/a_*.js $W/$P/b_*.js $W/$P/c_cast.js $W/$P/c_castlight.js; python3 $S/ag/move/two54.py $D/$P $W/$P; [ "$1" = try ] && python3 $S/ag/move/try54.py $D/$P/z_shots.js $W/$P/z_shots.js
cd $W && tar cf $S/ag/move/mini2.tar $(find . -type f | sed 's#^\./##' | sort) && tar tvf $S/ag/move/mini2.tar | awk '{print $3,$6}' | tr '\n' ' '
