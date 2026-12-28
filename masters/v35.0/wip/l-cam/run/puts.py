# puts.py <first id> <name1> <name2> ...: the upload addresses of my last media_upload answer, each into puts/<name>.put (its id into puts/<name>.id)
import json,re,sys
L='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam/'; f=open(L+'mytranscript').read().strip(); got=None
for l in open(f,encoding='utf-8',errors='replace'):
    if sys.argv[1] not in l or 'upload_url' not in l or 'tool_result' not in l: continue
    d=json.loads(l)
    for b in (d.get('message') or {}).get('content') or []:
        if isinstance(b,dict) and b.get('type')=='tool_result':
            r=b.get('content'); r=r if isinstance(r,str) else ' '.join(x.get('text','') for x in r if isinstance(x,dict)); u=re.findall(r'"upload_url":"([^"]+)"',r)
            if u and sys.argv[1] in u[0]: got=u
for n,u in zip(sys.argv[2:],got): open(L+'puts/%s.put'%n,'w').write(u); i=re.search(r'/([0-9a-f-]{36})\.gz',u).group(1); open(L+'puts/%s.id'%n,'w').write(i); print(n,i)
