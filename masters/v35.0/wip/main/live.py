#!/usr/bin/env python3
# live.py <build> <deploy id> <chapter sha1> <from commit> <"25 Dec 2026, 03:16 UTC"> <file with the history's text>   · the three records of a build that went live: CLAUDE.md's LIVE NOW, docs/HISTORY.md after the last build's entry, asks.py's NOW
import re,sys
R='/home/user/Encounters/'; b,d,sha,frm,when,txt=sys.argv[1:7]; T=open(txt,encoding='utf-8').read().strip()
# (CLAUDE.md's LIVE NOW is written by the conveyor itself since 25 Dec 2026)
p=R+'docs/HISTORY.md'; s=open(p,encoding='utf-8').read(); L=s.split('\n'); i=max(j for j,l in enumerate(L) if re.match(r'- \*\*v3\d\.0 build \d+\*\*',l)); j=i+1
while L[j].startswith('  '): j+=1
v=re.match(r'- \*\*(v3\d\.0)',L[i])[1]; L.insert(j, f'- **{v} build {b}** ({when}; deploy {d}, every file identical, from {frm}). {T}'); open(p,'w',encoding='utf-8').write('\n'.join(L))
p=R+'masters/v33.0/asks/asks.py'; s=open(p,encoding='utf-8').read(); s,k=re.subn(r"(?m)^NOW = '\d+'", f"NOW = '{b}'", s); assert k==1,k; open(p,'w',encoding='utf-8').write(s); print('records level with build',b)
