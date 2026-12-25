# calls.py <agent.jsonl> <regex>: my own calls to the rented machine out of the transcript, in order
import json,sys,re
f,rx=sys.argv[1],re.compile(sys.argv[2]); n=0
for i,l in enumerate(open(f,encoding='utf-8')):
    if 'gpu_rental_exec' not in l: continue
    try: o=json.loads(l)
    except Exception: continue
    m=o.get('message') or {}
    c=m.get('content')
    if not isinstance(c,list): continue
    for b in c:
        if b.get('type')=='tool_use' and 'gpu_rental_exec' in b.get('name',''):
            cmd=b['input'].get('command',''); n+=1
            if rx.search(cmd): print('@@',i,n,o.get('timestamp','')[:19],len(cmd),'|',cmd[:int(sys.argv[3]) if len(sys.argv)>3 else 160].replace('\n','⏎'))
