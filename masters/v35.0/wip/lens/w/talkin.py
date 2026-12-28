# talkin.py <tree> [endA endC ...]: the new talk's lines laid into the chapter's script (masters/v32.0/script/lines.json) where talk2.json has them; a new line lasts words/2.6 + 0.6 s until its take is there (never written over a row that is there already)
import sys,os,json
R=sys.argv[1].rstrip('/'); want=sys.argv[2:] or ['endA','endC']; M='/home/user/Encounters/masters/v32.0/script/talk2.json'
p=R+'/masters/v32.0/script/lines.json'; raw=open(p,encoding='utf-8').read(); D=json.loads(raw); L=D['lines']; have={r['key']:i for i,r in enumerate(L)}; n=0
for sc in json.load(open(M,encoding='utf-8')):
    if sc['scene'] not in want: continue
    prev=None
    for r in sc['lines']:
        if 'key' not in r: continue
        k=r['key']
        if k not in have:
            row=dict(key=k,who=r['who'],at=sc['scene'],where=r['where'],text=r['text'],secs=round(len(r['text'].split())/2.6+0.6,2)); i=next(j for j,q in enumerate(L) if q['key']==prev); L.insert(i+1,row); n+=1; have={q['key']:j for j,q in enumerate(L)}
        prev=k
# the file keeps its own shape: how it was written
ind=1 if '\n "' in raw[:40] else 2
open(p+'.n','w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=ind)+('\n' if raw.endswith('\n') else '')); os.replace(p+'.n',p); print(n,'lines laid in; the file now',len(L))
