#!/bin/bash
# mix.sh: DIR3's newest films (his try/, only read) in my newest place: assembled in a folder of my own (mix/, hard links of tree/), the chapter packed to w/mix.js.gz; [clean] = the same without my place (w/mix0.js.gz), for the judge's pairs
set -e; S=/tmp/claude-0/s/917798009212/scratchpad; T=$S/ag/hotel/tree; D=$S/ag/dir3/try; M=$S/ag/hotel/mix
[ -d $M ] || cp -al $T $M; cd $M
for f in $(cd $D && ls masters/v31.0/parts/*.js) build.py masters/v31.0/assemble.py assets/faces-e5c3.json src/people/him.mjs src/people/himself.mjs src/main.js; do [ -f $D/$f ] || continue; mkdir -p $(dirname $f); rm -f $f; cp $D/$f $f; done
if [ "$1" = clean ]; then rm -f masters/v31.0/parts/b_world?_*.js; O=mix0; else
for f in $(cd $T && ls masters/v31.0/parts/b_world*.js masters/v31.0/parts/c_play.js); do rm -f $f; cp $T/$f $f; done; O=mix; python3 - <<'P'
import re,os
S='/tmp/claude-0/s/917798009212/scratchpad'; T=S+'/ag/hotel/tree/masters/v31.0/parts/'; M=S+'/ag/hotel/mix/masters/v31.0/parts/'
a=open(M+'a_head.js',encoding='utf-8').read(); h=open(T+'a_head.js',encoding='utf-8').read(); i,j=(h.index("/* >>> this chapter's own keys"),h.index("/* <<< this chapter's own keys")); want=re.findall(r"'(w53\w+)'",h[i:j]); have=set(re.findall(r"'(w53\w+)'",a)); add=[k for k in want if k not in have]
if add: a=a.replace("/* <<< this chapter's own keys","".join("'%s', "%k for k in add)+"\n      /* <<< this chapter's own keys",1); open(M+'a_head.js','w',encoding='utf-8').write(a)
t=open(M+'a_twins.js',encoding='utf-8').read(); u=open(T+'a_twins.js',encoding='utf-8').read(); m=re.search(r"\n      (w53alms: \{.*\})",u)
if m and 'w53alms:' not in t: t=t.replace("\n    };",",\n      "+m[1]+"\n    };",1); open(M+'a_twins.js','w',encoding='utf-8').write(t)
print('keys added',add)
P
python3 - <<'P'
# (DIR3's own key on the counter given the near one, till he does it himself)
import re
f='/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/mix/masters/v31.0/parts/c_yfilm.js'; s=open(f,encoding='utf-8').read(); i=s.index('    function keyLaid(on) {'); j=s.index('\n',i); s=s[:i]+'    function keyLaid(on) { WORLD.keyNear(on ? KEYAT : null); }'+s[j:]; import os; os.remove(f); open(f,'w',encoding='utf-8').write(s)
P
fi
git checkout -q HEAD -- src/chapters/e5/e5c3.js 2>/dev/null || true; rm -f src/chapters/e5/e5c3.js; python3 -I tools/assemble.py --chapter e5c3 2>&1 | grep "wrote\|assemble:\|Error" | cut -c1-200; node --check --input-type=commonjs - < src/chapters/e5/e5c3.js; gzip -c src/chapters/e5/e5c3.js > $S/ag/hotel/w/$O.js.gz; ls -la $S/ag/hotel/w/$O.js.gz | awk '{print $5}'
