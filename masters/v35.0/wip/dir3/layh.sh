#!/bin/bash
# layh.sh · my films in HOTEL's NEW PLACE: lay.sh first (try/ = tip + HIM + mine; w/try.diff stays clean of HOTEL's), then his parts laid over for the assembling alone, the chapter into w/hot/e5c3.js, and try/ put back as it was
set -e; S=/tmp/claude-0/s/917798009212/scratchpad; D=$S/ag/dir3; H=$S/ag/hotel/tree/masters/v31.0/parts; P=$D/try/masters/v31.0/parts; test -d $H; test -d $P
[ "$1" = keep ] || $D/lay.sh; B=$D/w/hot/back; rm -rf $D/w/hot/back; mkdir -p $B; cp $P/a_head.js $P/a_twins.js $P/b_world.js $B/
back() { for f in a_head.js a_twins.js b_world.js; do rm -f $P/$f; cp $B/$f $P/$f; done; for f in $(ls $H | grep '^b_world' | grep -v '^b_world.js$'); do git -C $D/try ls-files --error-unmatch masters/v31.0/parts/$f > /dev/null 2>&1 || rm -f $P/$f; done; cd $D/try; rm -f src/chapters/e5/e5c3.js; python3 -I tools/assemble.py --chapter e5c3 > /dev/null 2>&1; }
trap back EXIT
for f in $(ls $H | grep '^b_world'); do rm -f $P/$f; cp $H/$f $P/$f; done
python3 - <<'Y'
import re
P='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/try/masters/v31.0/parts/'; H='/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/tree/masters/v31.0/parts/'
a=open(P+'a_head.js',encoding='utf-8').read(); h=open(H+'a_head.js',encoding='utf-8').read()
i,j=(h.index("/* >>> this chapter's own keys"),h.index("/* <<< this chapter's own keys")); want=re.findall(r"'(w53\w+)'",h[i:j]); have=set(re.findall(r"'(w53\w+)'",a)); add=[k for k in want if k not in have]
a=a.replace("/* <<< this chapter's own keys","".join("'%s', "%k for k in add)+"\n      /* <<< this chapter's own keys",1); 
import os; os.remove(P+'a_head.js'); open(P+'a_head.js','w',encoding='utf-8').write(a)
t=open(P+'a_twins.js',encoding='utf-8').read(); u=open(H+'a_twins.js',encoding='utf-8').read(); m=re.search(r"\n      (w53alms: \{.*\})",u)
if m and 'w53alms:' not in t: t=t.replace("\n    };",",\n      "+m[1]+"\n    };",1); os.remove(P+'a_twins.js'); open(P+'a_twins.js','w',encoding='utf-8').write(t)
print('hotel keys added',add)
Y
cd $D/try; rm -f src/chapters/e5/e5c3.js; python3 -I tools/assemble.py --chapter e5c3 2>&1 | tail -1 | cut -c1-120; node --check src/chapters/e5/e5c3.js; mkdir -p $D/w/hot; cp src/chapters/e5/e5c3.js $D/w/hot/e5c3.js; gzip -kf $D/w/hot/e5c3.js; ls -la $D/w/hot/e5c3.js.gz | awk '{print $5}'
