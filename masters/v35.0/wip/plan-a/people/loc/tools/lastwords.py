#!/usr/bin/env python3
"""lastwords.py <agent id> [how many] [letters a piece] · THE LAST THINGS A HELPER SAID AND DID, read from its transcript (after a restart a fork of the session cannot be resumed; it can be read: its replacement begins here. R253, 25 Dec 2026)"""
import glob,json,os,sys
a=sys.argv[1]; n=int(sys.argv[2]) if len(sys.argv)>2 else 40; w=int(sys.argv[3]) if len(sys.argv)>3 else 900
f=sorted(glob.glob(os.path.expanduser('~/.claude/projects/*/*/subagents/agent-%s.jsonl'%a)),key=os.path.getmtime)[-1]; out=[]
for l in open(f,encoding='utf-8',errors='replace'):
    try: d=json.loads(l)
    except Exception: continue
    m=d.get('message') or {}; c=m.get('content'); t=(d.get('timestamp') or '')[11:19]
    if isinstance(c,str): out.append((t,d.get('type'),c)); continue
    for b in c or []:
        k=b.get('type')
        if k=='text': out.append((t,d.get('type')+' said',b['text']))
        elif k=='tool_use': i=b.get('input') or {}; out.append((t,'did '+b.get('name',''),i.get('description','')+' :: '+(i.get('command') or i.get('message') or json.dumps(i))))
        elif k=='tool_result': r=b.get('content'); r=r if isinstance(r,str) else ' '.join(x.get('text','') for x in (r or []) if isinstance(x,dict)); out.append((t,'got',r))
for t,k,x in out[-n:]: print('['+t+'] '+k+': '+x.strip()[:w].replace('\n','\n    ')); print()
