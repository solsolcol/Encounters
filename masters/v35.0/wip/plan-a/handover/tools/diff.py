# diff.py <live.json...> : pairs live/new by name; per film and person: the pictures where they are the same to a tenth of a millimetre, outside and inside the fades (a take crossing another, one put on, one coming round, and half a second after), and how far they are apart
import json,sys,glob,re
P='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-a/people/net/'
ch=sys.argv[1]; LIM=float(sys.argv[2]) if len(sys.argv)>2 else 0.11; L={};N={}
for tag,D in (('live',L),('new',N)):
    for f in glob.glob(P+'%s-%s*.json'%(ch,tag)):
        for k,v in json.load(open(f)).items(): D[k]={w:[r[:4]+(r[4] if isinstance(r[4],list) else [r[4]]) for r in R] for w,R in v.items()}
NM=['hips','head','elbowL','elbowR','handL','handR','footL','footR']; tot=[0,0,0,0]
print('%-8s %-8s %7s %28s %34s'%('film','who','pictures','outside a fade: same/all, most mm','inside a fade: same/all, most mm (joint, when)'))
for f in L:
    for w in L[f]:
        a,b=L[f][w],N.get(f,{}).get(w,[]); mb={r[0]:r for r in b}; fade=-9; last=None; O=[0,0,0,'']; I=[0,0,0,'']; S=[]
        for r in a:
            t,n,cur,tm=r[:4]
            if n!=1 or (last and (last[1]!=cur or tm<last[2]-0.05)): fade=t
            last=(t,cur,tm); q=mb.get(t); X=I if t-fade<=1.0 else O; X[1]+=1
            if q is None: continue
            if len(r)==5: d=0 if r[4]==q[4] else 9999; j=0
            else:
                E=[((r[4+3*i]-q[4+3*i])**2+(r[5+3*i]-q[5+3*i])**2+(r[6+3*i]-q[6+3*i])**2)**.5/10 for i in range(8)]; d=max(E); j=E.index(d)
            if d<=LIM: X[0]+=1
            else: S.append((t,round(d,1),NM[j]))
            if d>X[2]: X[2]=d; X[3]='%s %.2f'%(NM[j],t)
        for i,v in enumerate((O[0],O[1],I[0],I[1])): tot[i]+=v
        st=[]; 
        for t,d,j in S:
            if st and t-st[-1][1]<0.1: st[-1][1]=t; st[-1][2]=max(st[-1][2],d)
            else: st.append([t,t,d])
        print('%-8s %-8s %7d   %5d/%-5d %6.1f %-14s   %5d/%-5d %6.1f %-14s | %s'%(f,w,len(a),O[0],O[1],O[2],O[3],I[0],I[1],I[2],I[3],' '.join('%.1f-%.1f:%.0f'%tuple(x) for x in st)[:200]))
print('outside the fades the same in %d of %d pictures; inside %d of %d'%tuple(tot))
