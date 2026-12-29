import re,glob,json,math,sys,os
# picks.py <ask> [write]: a character of light a chapter, its brightness from the tool's own finding
P='/home/user/Encounters/src/place/looks.json'; J=json.load(open(P)); A=sys.argv[1]
V={'soft':{"ao":1,"floor":0.5,"lee":0.55},'mid':{"ao":0.6,"floor":0.7,"lee":0.75},'glow':{"ao":0.3,"floor":0.9,"lee":1}}
C={'ch1':'mid','ch2':'mid','ch3':'glow','ch4':'mid','e2c1':'mid','e2c2':'glow','e2c3':'mid','e2c4':'glow','e2c5':'soft','e3c1':'glow','e3c2':'mid','e3c3':'glow','e3c4':'mid','e3c5':'mid','e5c1':'mid','e5c2':'mid','e5c3':'mid','e5c4':'glow'}
AT={'ch1':{'1':'soft','2':'soft','3':'soft'},'e2c2':{'0':'mid'}}
mean=lambda L:math.exp(sum(math.log(v) for v in L)/len(L))
T=''.join(open(f,errors='replace').read() for f in glob.glob('/tmp/enc-farm/'+A+'/*.txt'))
G={}
for f in glob.glob('/tmp/enc-farm/'+A+'/k1_*.txt'):
    c=re.search(r'k1_(\w+?)\.txt',f)
    if not c or c[1] not in C: continue
    t=open(f,errors='replace').read(); W=re.findall(r'(live|soft|mid|glow) place (-?\d+) (?:gain ([\d.]+))?',t); M=re.findall(r"see|bracket\.mjs \S+ \S+/(\S+?) (\S+?) ",t)
    # four words a moment, in the order the moments were asked
    names=[m[0].split('-',1)[1] for m in M if m[0]] if M and isinstance(M[0],tuple) else []
    k=-1
    for v,p,g in W:
        if v=='live': k+=1; continue
        if g: G.setdefault(c[1],[]).append((k,v,p,float(g)))
    G[c[1]+'#']=names
for c in C:
    if c not in G or c not in J: print(c,'nothing'); continue
    N=G[c+'#']; L=[(N[k] if k<len(N) else '?',v,p,g) for k,v,p,g in G[c]]; D=J[c]; base={k:D[k] for k in D if k in ('name','glow','contrast','sat','k')}; places=sorted({p for *_,p,_ in L}|set(D.get('at',{}))|{'0'}); out={}
    new=dict(base); new.update(V[C[c]]); at={}; films={}
    allg=[g for n,v,p,g in L if v==C[c]]
    for p in places:
        ch=AT.get(c,{}).get(p,C[c]); M=[(n,g) for n,v,q,g in L if q==p and v==ch]; pl=[g for n,g in M if n.startswith('play')]; gg=mean(pl or [g for n,g in M]) if M else mean(allg) if allg else 1.0; row=dict(V[ch]); row['gain']=round(min(3.2,max(0.4,gg)),2)
        if p=='0' and '0' in {q for *_,q,_ in L} or (p=='0' and not D.get('at',{}).get('0')): new.update(row)
        else: old={k:v for k,v in D.get('at',{}).get(p,{}).items() if k in ('name','glow','contrast','sat','k')}; at[p]={**old,**row}
        for n,g in M:
            f=n.rsplit('-',1)[0]
            if f=='play': continue
            fk={'opening':'intro'}.get(f,'end'+f if len(f)==1 else f); films.setdefault((fk,p),[]).append(g)
    if at: new['at']=at
    F={}
    for (fk,p),gs in films.items():
        b=(at.get(p) or new)['gain']; m=mean(gs)
        if len({q for (f,q) in films if f==fk})==1 and abs(math.log(m/b))>0.15: F[fk]={'gain':round(min(3.2,max(0.35,m)),2)}
    if F: new['films']=F
    print(c,json.dumps(new)); J[c]=new
if 'write' in sys.argv: open(P,'w').write(json.dumps(J,indent=1)+'\n')
