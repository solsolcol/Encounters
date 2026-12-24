import sys, json, math, importlib.util, collections
sp=importlib.util.spec_from_file_location('es','/home/user/Encounters/tools/filmcheck/eyesim.py'); es=importlib.util.module_from_spec(sp); sp.loader.exec_module(es)
D={}
for f in sys.argv[1:]:
    d=json.load(open(f)); 
    for k,v in d.items(): D[k]=v
tot=collections.defaultdict(lambda:[0,0.0,[]])
for k,rows in D.items():
    for w in ('cheryl','zavier','clerk'):
        R=[r for r in rows if r[0]==w and r[4] is not None]
        if len(R)<30: continue
        O=es.run(R,DWELL=0.3); T=sum(min(.05,b[0]-a[0]) for a,b in zip(O,O[1:]) if 0<b[0]-a[0]<.2); go=0; run=0; size=[]; st=None
        for (t0,x0,s0),(t1,x1,s1) in zip(O,O[1:]):
            q=t1-t0
            if q<=0 or q>.2 or s0!=s1: st=None; continue
            v=(x1-x0)/q*18
            if abs(v)>8:
                if st is None: st=(t0,x0)
            elif st is not None:
                a=abs(x0-st[1])*18
                if a>3: go+=1; size.append(a)
                st=None
        tot[w][0]+=go; tot[w][1]+=T; tot[w][2]+=size; print(k.ljust(10),w.ljust(7),round(T,1),'s eyes on something','goes',go)
for w,(g,T,z) in tot.items(): z.sort(); print(w,'goes a minute',round(g/T*60,1),'of',round(T),'s; size middle',round(z[len(z)//2],1) if z else None)
