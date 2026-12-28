# the other lanes' notes for the inventory (what a new thing stands in place of), taken into my copy so its builds pass
import json
S='/tmp/claude-0/s/917798009212/scratchpad/ag/'; p=S+'sound/tree/docs/inventory/allow.json'; A=json.load(open(p,encoding='utf-8')); n=0
for w in ('dir','heads','him','lens','road'):
    try: B=json.load(open(S+w+'/tree/docs/inventory/allow.json',encoding='utf-8'))
    except Exception as e: continue
    for ch,rows in B.items():
        if not isinstance(rows,list): continue
        have={r.get('what') for r in A.get(ch,[]) if isinstance(r,dict)}
        for r in rows:
            if isinstance(r,dict) and r.get('what') not in have: A.setdefault(ch,[]).append(r); have.add(r['what']); n+=1
open(p,'w',encoding='utf-8').write(json.dumps(A,ensure_ascii=False,indent=1)+'\n'); print('allow.json:',n,'rows of the others taken in')
