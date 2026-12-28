#!/bin/bash
# join2.sh: my newest parts for a copy that holds everybody's (DIR's: ag/dir/tree): c_yfilm.js and c_yhome.js with the two lines that are HIM's and LENS', the eyes' mends on DIR's c_zzface.js, my allow list; packed as mini2.tar
S=/tmp/claude-0/s/917798009212/scratchpad; P=masters/v32.0/parts; D=$S/ag/dir/tree; W=$S/ag/move/wt/j2; mkdir -p $W/$P $W/tools/filmcheck/e5c4
cp $S/ag/move/t2/$P/{c_yfilm.js,c_yhome.js,c_ygait.js,c_ymorning.js,c_yphone.js} $W/$P/; [ -f $W/$P/a_head.js ] && rm -f $W/$P/a_head.js;  mkdir -p $W/assets; for n in benny desmond jason lily mala meiling ravi rose ryan; do cp $S/ag/move/t2/assets/p54$n.glb $W/assets/; done; cp $D/$P/c_zzface.js $W/$P/c_zzface.js; cp $S/ag/move/t2/tools/filmcheck/e5c4/allow.json $W/tools/filmcheck/e5c4/
python3 - "$W/$P/c_yfilm.js" "$D/$P/c_yfilm.js" <<'PY'
import sys
p,d=sys.argv[1:3]; s=open(p,encoding='utf-8').read(); o=open(d,encoding='utf-8').read()
def rep(a,b,w):
    global s
    if s.count(a)!=1: sys.exit(w+': '+str(s.count(a)))
    s=s.replace(a,b)
i=s.index('    function stubFilm('); j=s.index('      return {\n',i); s=s[:j]+"      return { keys,      // (`keys`: where his own eyes are at any moment: c_zzahim.js)\n"+s[j+len('      return {\n'):]
if 'stalls54v' in o and 'stalls54v' not in s: rep("(t) => { ringF(t, T); }, null, waistBack);","(t) => { ringF(t, T); stalls54v(t, T); }, null, () => { stalls54v(null); waistBack(); });",'stalls')
m=[l for l in o.split('\n') if l.strip().startswith("if (T.past != null) keys.push(keyAt(T.past, 'hand'")]
if m and m[0] not in s: rep("      return stubFilm('fence', keys, [[0, 'HILL']],", m[0]+"\n      return stubFilm('fence', keys, [[0, 'HILL']],", 'past')
open(p,'w',encoding='utf-8').write(s); print('mine joined')
PY
cp $D/$P/c_castlight.js $W/$P/c_castlight.js;   cp $D/$P/a_*.js $D/$P/b_*.js $D/$P/c_cast.js $W/$P/ 2>/dev/null; python3 $S/ag/move/me54.py $W/$P/c_zzface.js; rm -f $W/$P/a_*.js $W/$P/b_*.js $W/$P/c_cast.js; node --check $W/$P/c_yhome.js 2>/dev/null; python3 $S/ag/move/two54.py $D/$P $W/$P; cd $W && tar cf $S/ag/move/mini2.tar $(find . -type f | sed 's#^\./##' | sort) && tar tvf $S/ag/move/mini2.tar | awk '{print $3,$6}'
