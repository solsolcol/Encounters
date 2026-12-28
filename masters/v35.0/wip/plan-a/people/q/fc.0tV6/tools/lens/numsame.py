# numsame.py <folder A> <folder B> : films tracked in two chapters by tools/lens/track.mjs, compared number by number: how many keys, pictures and numbers, how many differ, by how much. A chapter against ITSELF first: the idle bodies in the glimpses and the opening on a phone (.002) differ from one run to the next
import sys,json,os
A,B=sys.argv[1:3]; F=sorted(set(os.listdir(A))&set(os.listdir(B))); only=set(os.listdir(A))^set(os.listdir(B)); tot=[0]*6
def flat(o,p=''):
    if isinstance(o,dict):
        for k,v in o.items(): yield from flat(v,p+'.'+str(k))
    elif isinstance(o,list):
        for i,v in enumerate(o): yield from flat(v,p+'[%d]'%i)
    else: yield p,o
for f in F:
    a,b=json.load(open(A+'/'+f)),json.load(open(B+'/'+f)); nk=max(len(a['keys']),len(b['keys'])); dk=sum(1 for i in range(nk) if i>=len(a['keys']) or i>=len(b['keys']) or a['keys'][i]!=b['keys'][i]); nr=max(len(a['rows']),len(b['rows'])); lens=dr=n=dn=0; mx=0
    for i in range(nr):
        if i>=len(a['rows']) or i>=len(b['rows']): dr+=1; continue
        x,y=a['rows'][i],b['rows'][i]; lens+=(x[2:9]!=y[2:9]); fx,fy=dict(flat(x)),dict(flat(y)); n+=len(set(fx)|set(fy)); bad=[k for k in set(fx)|set(fy) if fx.get(k)!=fy.get(k)]; dn+=len(bad); dr+=bool(bad)
        for k in bad:
            if isinstance(fx.get(k),(int,float)) and isinstance(fy.get(k),(int,float)): mx=max(mx,abs(fx[k]-fy[k]))
            else: mx=9e9
    for i,v in enumerate((nk,dk,nr,lens,n,dn)): tot[i]+=v
    if dk or dr or '-v' in sys.argv: print('%-22s keys %d, differ %d | pictures %d, the lens differs in %d, anybody in %d | numbers %d, differ %d, the most by %.6f'%(f,nk,dk,nr,lens,dr,n,dn,mx))
print('FILMS %d%s | keys compared %d, differ %d | pictures %d, lens differs in %d | numbers %d, differ %d'%(len(F),'' if not only else ' (ONLY IN ONE: %s)'%sorted(only),*tot))
