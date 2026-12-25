import json,sys,re
f=sys.argv[1]; n=0
for i,l in enumerate(open(f,encoding='utf-8')):
    if 'gpu_rental_exec' not in l: continue
    try: o=json.loads(l)
    except Exception: continue
    c=(o.get('message') or {}).get('content')
    if not isinstance(c,list): continue
    for b in c:
        if b.get('type')=='tool_use' and 'gpu_rental_exec' in b.get('name',''):
            cmd=b['input'].get('command',''); n+=1
            mk=re.findall(r"(?:cat|tee) >+ ?([^\s<]+)|open\('([^']+)','wb?'\)|sed -i[^\n]*? ([\w./-]+\.(?:py|sh|mjs|json|js))|curl[^\n]*? -o ([^\s]+)|git clone[^\n]* ([\w./-]+)|cp [^\n;&]*? ([\w./-]+)(?=[;&\n]|$)",cmd)
            mk=[next(x for x in t if x) for t in mk if any(t)]
            if mk: print(n,i,o.get('timestamp','')[11:19],len(cmd),' '.join(dict.fromkeys(mk))[:230])
