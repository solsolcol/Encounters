#!/usr/bin/env python3
"""talkin.py <scene> ...: the new lines of a scene put into my copy's lines.json before their voices are there (no `secs`: the assembler gives each a provisional length), in the talk's own order; run again once the measured ones have landed it changes nothing of those"""
import json, os, sys
R='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/script/'; T=json.load(open(R+'talk2.json')); D=json.load(open(R+'lines.json')); S0=open(R+'lines.json',encoding='utf-8').read()
how=next((lambda d,i=i,e=e: json.dumps(d,ensure_ascii=False,indent=i)+e) for i in (2,1,4,None) for e in ('','\n') if json.dumps(D,ensure_ascii=False,indent=i)+e==S0); rows=D['lines']; have={r['key'] for r in rows}; new=[]
for s in T:
    if s['scene'] not in sys.argv[1:]: continue
    prev=None
    for l in s['lines']:
        k=l.get('key')
        if not k: continue
        if not l['today'] and k not in have:
            i=next((j for j,r in enumerate(rows) if r['key']==prev),None)
            if i is None: i=next(j for j,r in enumerate(rows) if r.get('at')==s['scene'])-1
            rows.insert(i+1,dict(key=k,who=l['who'],at=s['scene'],where=l['where'],text=l['text'])); have.add(k); new.append(k)
        prev=k
open(R+'lines.json.n','w',encoding='utf-8').write(how(D)); os.replace(R+'lines.json.n',R+'lines.json'); print(len(new),new)
