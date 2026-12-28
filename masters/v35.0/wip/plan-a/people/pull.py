import json,sys,re,os,base64,lzma
f=sys.argv[1]; out=sys.argv[2]; want=set(int(x) for x in sys.argv[3].split(',')); n=0
for i,l in enumerate(open(f,encoding='utf-8')):
    if 'gpu_rental_exec' not in l: continue
    try: o=json.loads(l)
    except Exception: continue
    c=(o.get('message') or {}).get('content')
    if not isinstance(c,list): continue
    for b in c:
        if b.get('type')=='tool_use' and 'gpu_rental_exec' in b.get('name',''):
            cmd=b['input'].get('command',''); n+=1
            if n in want:
                open('%s/calls/%03d.sh'%(out,n),'w').write(cmd)
                for m in re.finditer(r"cat >+ ?([^\s<]+) <<-?'?(\w+)'?[^\n]*\n(.*?)\n\2(?=\n|$)",cmd,re.S):
                    nm=m.group(1).replace('/root/pla/','').replace('../','').replace('/','__')
                    open('%s/f/%03d.%s'%(out,n,nm),'w').write(m.group(3)+'\n')
                for m in re.finditer(r'b="""(.*?)"""(.*?)\nE',cmd,re.S):
                    try: raw=lzma.decompress(base64.b64decode(m.group(1)))
                    except Exception as e: continue
                    nm=re.search(r"open\('([^']+)'",m.group(2)); nm=nm.group(1).replace('/root/pla/','').replace('/','__') if nm else 'x'
                    open('%s/f/%03d.%s'%(out,n,nm),'wb').write(raw)
