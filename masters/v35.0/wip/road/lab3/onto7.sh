#!/bin/sh
# onto7.sh [DIR3's diff] : (my e5c4 light is in the tip since build 271) the tree brought to the tip, DIR3's opening laid (three ways: build 271 wrote the throws' blur beside his row), the hotel's light on its people over it: OUT/e5c3-light.diff (mine alone, over the tip + his), OUT/opening-on-tip.diff (his, over the tip as it stands), OUT/e5c3-all.diff (both, for the machines)
set -e; R=/tmp/claude-0/s/917798009212/scratchpad/ag/road; O=${1:-/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/OUT/opening.diff}; cd $R/tree; H=$(git -C /home/user/Encounters rev-parse HEAD); W="masters/v31.0 masters/v33.0 masters/v34.0 src docs tools/net tools/light tools/filmcheck assets build.py chaptertest.mjs"
git reset -q HEAD -- . ; git checkout -q -f HEAD -- . ; for f in $(git status --porcelain -uall -- src docs tools/net tools/light tools/filmcheck assets masters/v33.0 masters/v34.0 masters/v32.0/parts masters/v31.0/parts masters/v31.0 | grep '^??' | cut -c4-); do rm -f "$f"; done
[ "$(git rev-parse HEAD)" = "$H" ] || git checkout -q -f --detach $H; git log --oneline -1 | cut -c1-90
git apply --3way --whitespace=nowarn $O > $R/lab3/apply7.log 2>&1 || true; grep -i "error\|conflict" $R/lab3/apply7.log || true; python3 -I - <<'P'
# his row of the opening, the throws' blur of build 271
import re
p='masters/v31.0/parts/z_tail.js'; s=open(p,encoding='utf-8').read(); m=re.search(r'<<<<<<< ours\n(.*?)=======\n(.*?)>>>>>>> theirs\n',s,re.S)
if m:
    a,b=m[1].split('\n'),m[2].split('\n'); his=[l for l in b if l.startswith('      intro: ')]; blur=[l for l in a if l.startswith('      door: ')]; assert len(his)==1 and len(blur)==1 and len(a)==3 and len(b)==3; s=s[:m.start()]+his[0]+'\n'+blur[0]+'\n'+s[m.end():]; open(p,'w',encoding='utf-8').write(s); print('z_tail: his row, the blur kept')
P
if grep -rln "^<<<<<<< " masters/v31.0 src build.py chaptertest.mjs; then echo "STILL TWO WAYS"; exit 1; fi
rm -f src/chapters/e5/e5c3.js; python3 -I tools/assemble.py --chapter e5c3 | tail -1 | cut -c1-150; node --check src/chapters/e5/e5c3.js; node --check src/main.js 2>/dev/null || node --input-type=module --check < src/main.js; git add -A -- $W; git diff --binary HEAD -- $W > $R/OUT/opening-on-tip.diff; sha1sum src/chapters/e5/e5c3.js src/chapters/e5/e5c4.js | cut -c1-12
cmp src/light/index.mjs $R/lab/lib/index.mjs || echo "THE TIP'S LIGHT IS NOT MY LAST"; python3 -I $R/lab3/cube.py; cp $R/lab3/lib/index.mjs src/light/index.mjs; python3 -I $R/lab3/lay3.py .; python3 -I $R/lab3/docs3.py .; python3 -I tools/assemble.py --chapter e5c3 | tail -1 | cut -c1-200; node --check src/chapters/e5/e5c3.js; node --check src/light/index.mjs
git add -N masters/v31.0/parts/c_castlight.js tools/net/allow/e5c3-light.json; git diff --binary -- masters/v31.0 src docs tools/net tools/light > $R/OUT/e5c3-light.diff; git diff --stat -- masters/v31.0 src docs tools/net | tail -8; git add masters/v31.0/parts/c_castlight.js tools/net/allow/e5c3-light.json
git diff --binary HEAD -- $W > $R/OUT/e5c3-all.diff; sha1sum src/chapters/e5/e5c3.js src/chapters/e5/e5c4.js | cut -c1-12; node chaptertest.mjs 2>&1 | tail -1; wc -c $R/OUT/e5c3-light.diff $R/OUT/e5c3-all.diff | head -2; echo READ7
