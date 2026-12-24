# named.py: which rigged bodies each chapter's code names (as a quoted key)
import re,glob,json
F='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-cast/'
H=json.load(open(F+'skins.json')); sk={k for f,v in H.items() if v['skins'] for k in v['keys']}; out={}
for p in sorted(glob.glob('/home/user/Encounters/src/chapters/*.js')+glob.glob('/home/user/Encounters/src/chapters/*/*.js')):
    s=open(p,encoding='utf-8').read(); q=set(re.findall(r"'([A-Za-z][A-Za-z0-9_]{2,14})'",s)); out[p.split('/')[-1][:-3]]=sorted(q&sk)
json.dump(out,open(F+'named.json','w'),indent=1)
for k in ('e4c4','e4c5','e5c1','e5c2','e5c3','e5c4','e5c5'): print(k,'|',' '.join(out[k]))
