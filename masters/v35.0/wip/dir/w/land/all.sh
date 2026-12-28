#!/bin/bash
# all.sh: the landing made again from my whole copy, over what stands in w/land/live (the newest live parts with everything that goes in before mine)
S=/tmp/claude-0/s/917798009212/scratchpad; cd $S/ag/dir || exit 1; (cd open-src && python3 -I tools/assemble.py --chapter e5c4 2>&1 | grep -q "^wrote" || echo "MY COPY DOES NOT GO TOGETHER")
python3 w/land/mkland.py || exit 1; (cd land && python3 -I tools/assemble.py --chapter e5c4 2>&1 | tail -1 | grep -q "^wrote") || { echo "THE GROUND DOES NOT GO TOGETHER"; exit 1; }; cp land/src/chapters/e5/e5c4.js w/land/ground.js
SKIP=stalls54v,lampK,lightK,LOOKS_ON,f1Track,stubFilm CUT="ARMS54W:fence,village" node w/land/compile.mjs w/land/ground.js open-src/src/chapters/e5/e5c4.js picOpen w/land/open.json Open | head -1 | cut -c1-240 || exit 1
node w/land/lay.mjs w/land/ground.js w/land/open.json land/masters/v32.0/parts/ || exit 1
python3 - <<'PY'
import os
D='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/land/masters/v32.0/parts/'
def ed(f,a,b):
    p=D+f; s=open(p,encoding='utf-8').read(); assert s.count(a)==1,(f,s.count(a)); s=s.replace(a,b); open(p+'.n','w',encoding='utf-8').write(s); os.replace(p+'.n',p)
ed('c_zzahim.js',"f === 'open' ? RING.at[n]","f === 'open' ? RINGOpen.at[n]")
ed('c_yfilm.js',"    function stubFilm(name, keys, looks, onFrame, post, onEnd) {\n      return {\n","    function stubFilm(name, keys, looks, onFrame, post, onEnd) {\n      return { keys,      // (`keys`: where his own eyes are at any moment: c_zzahim.js)\n")
PY
python3 w/land/extra/e5c4-open.py || exit 1
cd land; python3 -I tools/assemble.py --chapter e5c4 2>&1 | tail -1 | cut -c1-120; node chaptertest.mjs e5c4 2>&1 | grep -A20 "^errors" | cut -c1-260
