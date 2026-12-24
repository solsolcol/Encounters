#!/bin/sh
# mkch.sh <out.js>: the chapter for the recorder and the sound tools: today's parts, the bridge standing as its opening
S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; B=$S/ag/bridge; V=$B/vid; rm -rf $V/pt; cp -r $B/parts $V/pt; python3 - "$1" <<'EOP'
import sys
V='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/bridge/vid/'
def ed(p,a,b):
    s=open(p,encoding='utf-8').read(); assert s.count(a)==1,(p,s.count(a)); open(p,'w',encoding='utf-8').write(s.replace(a,b))
ed(V+'pt/y_zbridge.js','const BRIDGE55 = false;','const BRIDGE55 = true;'); a='.e5c5 = Object.assign(DATA, {\n    build,\n    intro,'; ed(V+'pt/z_tail.js',a,a.replace('    intro,','    intro: bridge,'))
EOP
cp $B/parts/y_zbridge.js $B/tree/masters/v33.0/parts/; cd $B/tree && ENC_PARTS=$V/pt python3 -I masters/v33.0/assemble.py --out $1 > /dev/null 2>&1; rm -rf $V/pt; python3 - "$1" <<'EOP'
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read(); a=next(q for q in ('/* FILMS-DOOR */',"FILMSAPI.end = wrap(FILMSAPI.end, 'end'); }") if s.count(q)==1); open(p,'w',encoding='utf-8').write(s.replace(a,a+"\n      window.__br = () => (typeof BRG !== 'undefined' ? BRG.made : null);\n"))
EOP
node --check $1 && echo "made $(basename $1)"
