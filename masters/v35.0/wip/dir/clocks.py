import re,json,sys
key=sys.argv[1] if len(sys.argv)>1 else 'e5/e5c4'
s=open('/home/user/Encounters/src/chapters/'+key+'.js',encoding='utf-8').read()
def obj(n):
    m=re.search(r'\b(const|let|var)\s+'+n+r'\s*=\s*\{',s); i=m.end()-1; d=0; j=i; q=None
    while True:
        c=s[j]
        if q:
            if c=='\\': j+=1
            elif c==q: q=None
        elif c in '\'"`': q=c
        elif s.startswith('//',j): j=s.index('\n',j)
        elif s.startswith('/*',j): j=s.index('*/',j)+1
        elif c=='{': d+=1
        elif c=='}':
            d-=1
            if d==0: break
        j+=1
    return s[i:j+1]
SECS={a:float(b) for a,b in re.findall(r"'([a-z0-9]+[A-Za-z0-9]*)':\s*([\d.]+)",obj('SECS'))}
LINES={a:(b,c,d) for a,b,c,d in re.findall(r"'([A-Za-z0-9]+)': \['(\w+)', '(\w+)', \"((?:[^\"\\]|\\.)*)\"\]",obj('LINES'))}
for m in re.finditer(r"tl\(\s*([\d.]+)\s*,\s*\[((?:\[[^\]]*\]\s*,?\s*)+)\]\)",s):
    head=s[max(0,m.start()-60):m.start()].replace('\n',' ')[-50:]; t=float(m.group(1)); print('=====',head.strip())
    for it in re.findall(r"\[([^\]]*)\]",m.group(2)):
        p=[x.strip() for x in it.split(',')]
        if p[0].startswith("'@"): print('  %6.2f  %s'%(t,p[0].strip("'"))); continue
        if p[0].startswith("'"):
            n=p[0].strip("'"); L=LINES.get(n,('?','?','?')); d=SECS.get(n,2.5); print('  %6.2f %5.2f %s %s: %s'%(t,d,n,L[0],L[2])); t+=d+(float(p[1]) if len(p)>1 else 0); continue
        try: t+=float(p[0])
        except: print('?',p)
    print('  %6.2f  end of list'%t)
