# every cell of one text workbook against another, by tab and by the row's key
import sys, zipfile, re, html
def rd(p):
    z=zipfile.ZipFile(p); ss=[]
    if 'xl/sharedStrings.xml' in z.namelist():
        for si in re.findall(r'<si>(.*?)</si>',z.read('xl/sharedStrings.xml').decode(),re.S): ss.append(html.unescape(''.join(re.findall(r'<t[^>]*>(.*?)</t>',si,re.S))))
    wb=z.read('xl/workbook.xml').decode(); names=[html.unescape(n) for n in re.findall(r'<sheet [^>]*name="([^"]*)"',wb)]; out={}
    for i,n in enumerate(names,1):
        x=z.read(f'xl/worksheets/sheet{i}.xml').decode(); rows=[]
        for r in re.findall(r'<row[^>]*>(.*?)</row>',x,re.S):
            c=[]
            for m in re.finditer(r'<c r="([A-Z]+)\d+"([^>]*?)(?:/>|>(.*?)</c>)',r,re.S):
                b=m.group(3) or ''; t=re.search(r't="(\w+)"',m.group(2)); v=re.search(r'<v>(.*?)</v>',b,re.S); it=''.join(re.findall(r'<t[^>]*>(.*?)</t>',b,re.S))
                val=ss[int(v.group(1))] if t and t.group(1)=='s' and v else html.unescape(it) if it else html.unescape(v.group(1)) if v else ''
                c.append((m.group(1),val))
            rows.append(dict(c))
        out[n]=rows
    return out
a,b=rd(sys.argv[1]),rd(sys.argv[2])
for t in dict.fromkeys([*a,*b]):
    A,B=a.get(t,[]),b.get(t,[]); K=lambda r:(r.get('A',''),r.get('B','') if t=='VOICE LINES' else ''); da={}; 
    ka={}; 
    for r in A: ka.setdefault(r.get('A',''),[]).append(r)
    kb={}
    for r in B: kb.setdefault(r.get('A',''),[]).append(r)
    ch=0
    for k in dict.fromkeys([*ka,*kb]):
        x,y=ka.get(k,[]),kb.get(k,[])
        if x!=y:
            ch+=1
            for i in range(max(len(x),len(y))):
                p=x[i] if i<len(x) else {}; q=y[i] if i<len(y) else {}
                d={c:(p.get(c,''),q.get(c,'')) for c in sorted({*p,*q}) if p.get(c,'')!=q.get(c,'')}
                if d: print(t,'|',k,'|',{c:(u[:110],v[:110]) for c,(u,v) in d.items()})
    print('==',t,len(A),'->',len(B),'rows;',ch,'changed')
