# keys.py: every asset key of build.py with its file and its own comment
import re, json
s=open('/home/user/Encounters/build.py',encoding='utf-8').read(); a=s.index('ASSETS = {'); b=s.index('HOSTED_ONLY = ',a); t=s[a:b]
R={}
for m in re.finditer(r"^\s*'([\w]+)'\s*:\s*\(\s*'([^']+)'[^)]*\)\s*,?\s*(#.*)?$", t, re.M):
    R[m.group(1)]={'file':m.group(2),'note':(m.group(3) or '').lstrip('# ').strip()}
# several on a line
for m in re.finditer(r"'([\w]+)'\s*:\s*\(\s*'(assets/[^']+)'", t):
    R.setdefault(m.group(1),{'file':m.group(2),'note':''})
json.dump(R,open('/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-cast/keys.json','w'),indent=1)
g={k:v for k,v in R.items() if v['file'].endswith('.glb')}
print('keys',len(R),'glb keys',len(g))
import os
fs=set(os.listdir('/home/user/Encounters/assets')); used={os.path.basename(v['file']) for v in g.values()}
print('glb files no key names:', sorted(f for f in fs if f.endswith('.glb') and f not in used)[:60])
