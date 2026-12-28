cd /root/pla; . env.sh; uptime | cut -c1-90; sed 's/^xargs .*$/echo listed/' walkscan.sh > wslist.sh; chmod +x wslist.sh; ./wslist.sh t e2c5 e4c1 ch1 e3c5 | tail -n 2; cat out/wk-list-t.txt | tr '\n' ';'; cat > run/walks.py <<'E'
# walks.py <tag a> <tag b> [chapter ...] : every walk of everybody in every film, as it is (a) and as laid (b), by two measures: a step's length and steps a second; what lost is named
import sys,glob,re,json,math,os
A,B=sys.argv[1:3]; CH=sys.argv[3:]
def rd(p):
    R=[]
    for l in open(p,errors='replace'):
        m=re.match(r'\s*([\d.]+) s\s+(\[.*)$',l)
        if m:
            try: s,o=json.loads(m.group(2)); R.append((float(m.group(1)),s,o))
            except Exception: pass
    return R
def walks(R,n):
    # stretches in one shot where the hips go over the ground at a walker's pace
    out=[]; cur=None; P=None
    for i,(t,s,o) in enumerate(R):
        q=o.get(n); ok=False
        if q and i>5 and R[i-6][1]==s and n in R[i-6][2]:
            a=R[i-6][2][n][0]; v=math.hypot(q[0][0]-a[0],q[0][2]-a[2])/max(1e-3,t-R[i-6][0]); ok=0.45<v<2.6
        if ok and cur is None: cur=i-3
        if not ok and cur is not None:
            if i-cur>45: out.append((cur,i-1))
            cur=None
    if cur is not None and len(R)-cur>45: out.append((cur,len(R)-1))
    return out
def meas(R,n,ta,tb):
    P=[(t,o[n]) for t,s,o in R if ta<=t<=tb and n in o]
    if len(P)<30: return None
    way=sum(math.hypot(P[i][1][0][0]-P[i-1][1][0][0],P[i][1][0][2]-P[i-1][1][0][2]) for i in range(1,len(P))); dur=P[-1][0]-P[0][0]; s=[]
    for i in range(len(P)):
        a,b=P[max(0,i-4)][1][0],P[min(len(P)-1,i+4)][1][0]; dx,dz=b[0]-a[0],b[2]-a[2]; k=math.hypot(dx,dz)
        if k<1e-3: s.append(s[-1] if s else 0); continue
        l,r=P[i][1][1],P[i][1][2]; s.append(((l[0]-r[0])*dx+(l[2]-r[2])*dz)/k)
    cr=[i for i in range(1,len(s)) if s[i-1]*s[i]<0]; cr=[c for j,c in enumerate(cr) if j==0 or c-cr[j-1]>4]
    if len(cr)<3: return (way/dur,0,0,0,0)
    top=[max(abs(v) for v in s[cr[j]:cr[j+1]]) for j in range(len(cr)-1)]; sl=0
    for i in range(1,len(P)):
        a,b=P[i][1],P[i-1][1]; j=1 if a[1][1]<a[2][1] else 2; sl+=math.hypot(a[j][0]-b[j][0],a[j][2]-b[j][2])
    tall=max(q[1][3]-min(q[1][1][1],q[1][2][1]) for q in P)+0.14
    return (way/dur,(len(cr)-1)/(P[cr[-1]][0]-P[cr[0]][0]),sum(top)/len(top),100*sl/max(1,len(cr)),tall)
nw=lost=0
for p in sorted(glob.glob('/root/pla/out/wk-%s-*.txt'%A)):
    m=re.match(r'wk-%s-(\w+)-(\w+)\.txt'%re.escape(A),os.path.basename(p))
    if not m or (CH and m.group(1) not in CH): continue
    q='/root/pla/out/wk-%s-%s-%s.txt'%(B,m.group(1),m.group(2))
    if not os.path.exists(q): continue
    Ra,Rb=rd(p),rd(q)
    if not Ra or not Rb: print(m.group(1),m.group(2),'nothing read',len(Ra),len(Rb)); continue
    for n in sorted({k for _,_,o in Ra for k in o}):
        for i,j in walks(Ra,n):
            ta,tb=Ra[i][0],Ra[j][0]; ta=min(ta+0.8,tb-1.0) if tb-ta>2.4 else ta; x,y=meas(Ra,n,ta,tb),meas(Rb,n,ta,tb)
            if not x or not y or not x[1]: continue
            nw+=1; L=y[2]<x[2]*0.93 or y[1]>x[1]*1.08; lost+=L
            if L or os.environ.get('ALL'): print('%s %-9s %-14s %6.1f-%6.1f %.2f m/s | as it is %.2f a s, %.2f m (%.2f H), slides %3.0f cm | laid %.2f m/s %.2f a s, %.2f m (%.2f H), slides %3.0f cm %s'%(m.group(1),m.group(2),n,ta,tb,x[0],x[1],x[2],x[2]/x[4],x[3],y[0],y[1],y[2],y[2]/x[4],y[3],'LOST' if L else ''))
print(nw,'walks read,',lost,'lost by one of the two measures')
E
tail -n 1 out/tpg.log 2>/dev/null | cut -c1-30; ls out/*.log | grep tp | tail -n 3