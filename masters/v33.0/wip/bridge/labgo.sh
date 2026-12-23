#!/bin/sh
# labgo.sh [PHONE=1 W= H=]: the newest parts with the bridge on, in place of the opening, in the lab called "bridge"
S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; B=$S/ag/bridge; cd $S; rm -rf ag/bridgelab/parts; cp -r $B/parts ag/bridgelab/parts
python3 - <<'EOP'
P='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/bridgelab/parts/'
s=open(P+'y_zbridge.js',encoding='utf-8').read(); assert s.count('const BRIDGE55 = false;')==1; open(P+'y_zbridge.js','w',encoding='utf-8').write(s.replace('const BRIDGE55 = false;','const BRIDGE55 = true;'))
s=open(P+'z_tail.js',encoding='utf-8').read(); a='.e5c5 = Object.assign(DATA, {\n    build,\n    intro,'; assert s.count(a)==1; open(P+'z_tail.js','w',encoding='utf-8').write(s.replace(a,a.replace('    intro,','    intro: bridge,')))
EOP
export LABHOME=$S; (nohup env LABHOME=$S sh aglab.sh bridgelab bridge MINS=60 "$@" NEW="$(python3 newkeys.py /home/user/e55-s167a);w55season=$B/season.webp" > $B/lab.log 2>&1 &)
