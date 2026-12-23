# WHO WEARS WHICH BODY AND WHAT CLOTHES (v5.29's way): seven bodies, forty-one people. Against the opening's own lens, every quarter second, both screens' shapes: two copies of one body may not both be
# seen large enough to be known (MINPX tall on a 720-line picture) within a third of the picture of each other. Annealed from a seed; the stats printed.
import json,math,random,sys
W='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/life/w/'
D=json.load(open(W+'lens-d.json')); R=json.load(open(W+'roles.json')); MINPX=float(sys.argv[1]) if len(sys.argv)>1 else 30
def rot(q,v):
    x,y,z,w=q; tx=2*(y*v[2]-z*v[1]); ty=2*(z*v[0]-x*v[2]); tz=2*(x*v[1]-y*v[0]); return (v[0]+w*tx+y*tz-z*ty, v[1]+w*ty+z*tx-x*tz, v[2]+w*tz+x*ty-y*tx)
def at(r,t):
    if not r['path']: return (r['x'],r['z'])
    P=r['L']/r['sp']+60; u=((t+r['ph'])%P+P)%P; d=u*r['sp']
    if d>r['L']: return None
    (x0,z0),(x1,z1)=r['path']; k=d/r['L']; return (x0+(x1-x0)*k, z0+(z1-z0)*k)
N=len(R); seen=[]
for o in D['o']:
    t,ex,ey,ez,qx,qy,qz,qw,fov,asp=o; T=math.tan(math.radians(fov)/2); row={}
    for i,r in enumerate(R):
        p=at(r,t)
        if not p: continue
        v=rot((-qx,-qy,-qz,qw),(p[0]-ex,-0.15+0.9-ey,p[1]-ez))
        if v[2]>-0.6: continue
        dz=-v[2]; nx=v[0]/(dz*T*asp); ny=v[1]/(dz*T); px=1.7/dz*360/T
        if abs(nx)<1.04 and abs(ny)<0.95: row[i]=(nx,px)
    seen.append((t,row))
C=[[0]*N for _ in range(N)]; big=[0]*N
for t,row in seen:
    K=[(i,nx,px) for i,(nx,px) in row.items() if px>=MINPX]
    for a in range(len(K)):
        big[K[a][0]]=max(big[K[a][0]],K[a][2])
        for b in range(a+1,len(K)):
            if abs(K[a][1]-K[b][1])<0.667: C[K[a][0]][K[b][0]]+=1; C[K[b][0]][K[a][0]]+=1
mx=[]
for t,row in seen:
    K=sorted((nx,i) for i,(nx,px) in row.items() if px>=MINPX); b=0; bi=[]
    for a_ in range(len(K)):
        w=[i for nx,i in K if K[a_][0]<=nx<K[a_][0]+0.667]
        if len(w)>b: b=len(w); bi=w
    mx.append((b,t,bi))
mx.sort(reverse=True); print('most people known within one third at once:',[(b,t,len(bi)) for b,t,bi in mx[:5]], 'who', [ (i,R[i]['take'][:6],round(R[i]['x'])) for i in mx[0][2]])
def clash(A): return sum(C[i][j] for i in range(N) for j in range(i+1,N) if A[i]==A[j])
def frames(A):
    n=0
    for t,row in seen:
        K=[(i,nx) for i,(nx,px) in row.items() if px>=MINPX]
        if any(A[K[a][0]]==A[K[b][0]] and abs(K[a][1]-K[b][1])<0.667 for a in range(len(K)) for b in range(a+1,len(K))): n+=1
    return n
men,women='cdg','abef'; cur=[r['who'][3] for r in R]
def soft(A):
    s=0
    for i,r in enumerate(R):
        if r['take']=='Checkout_Gesture' and A[i]=='c': s+=6            # a seller does not wear a bag across the chest
        if r['take'] in ('Stand_and_Chat','Listening_Gesture') and A[i] not in men: s+=20      # the motorbike taxi men
        if r['take']=='Checkout_Gesture' and A[i]=='a': s+=1.5          # her hair loose to the waist over a pan
    W_=[i for i,r in enumerate(R) if r['path']]
    for a,b in PAIRS: s+=8 if (A[a] in men)==(A[b] in men) else 0
    return s
# the couples: walkers whose lines start within two metres of one another
P_=[i for i,r in enumerate(R) if r['path']]; PAIRS=[(a,b) for a in P_ for b in P_ if a<b and abs(R[a]['path'][0][0]-R[b]['path'][0][0])<4 and abs(R[a]['path'][0][1]-R[b]['path'][0][1])<0.6]
print('people',N,'seen large at some moment',sum(1 for v in big if v>0),'couples',PAIRS); print('as cast: clash samples',clash(cur),'frames with a twin in one third',frames(cur),'of',len(seen))
random.seed(55700); best=None
for run in range(int(sys.argv[2]) if len(sys.argv)>2 else 24):
    A=cur[:] if run==0 else [random.choice('abcdefg') for _ in R]; e=clash(A)*3+soft(A); T=60.0
    for k in range(120000):
        i=random.randrange(N); o=A[i]
        if random.random()<0.4:
            j=random.randrange(N); d0=sum(C[i][m]*(A[m]==A[i]) for m in range(N) if m!=i)+sum(C[j][m]*(A[m]==A[j]) for m in range(N) if m!=j); s0=soft(A); A[i],A[j]=A[j],A[i]; d1=sum(C[i][m]*(A[m]==A[i]) for m in range(N) if m!=i)+sum(C[j][m]*(A[m]==A[j]) for m in range(N) if m!=j); de=(d1-d0)*3+soft(A)-s0
            if de<=0 or random.random()<math.exp(-de/T): e+=de
            else: A[i],A[j]=A[j],A[i]
        else:
            n=random.choice('abcdefg')
            if n==o: continue
            d0=sum(C[i][m] for m in range(N) if m!=i and A[m]==o); d1=sum(C[i][m] for m in range(N) if m!=i and A[m]==n); s0=soft(A); A[i]=n; de=(d1-d0)*3+soft(A)-s0
            if de<=0 or random.random()<math.exp(-de/T): e+=de
            else: A[i]=o
        T=max(0.05,T*0.9999)
    v=(clash(A),soft(A))
    if best is None or (v[0]*3+v[1])<(best[0][0]*3+best[0][1]): best=(v,A[:]); 
A=best[1]; print('solved: clash samples',best[0][0],'soft',best[0][1],'frames with a twin in one third',frames(A),'of',len(seen)); import collections; print('bodies',dict(collections.Counter(A)))
left=[(i,j,C[i][j]) for i in range(N) for j in range(i+1,N) if A[i]==A[j] and C[i][j]]; print('left:',[(i,j,A[i],c,round(big[i]),round(big[j])) for i,j,c in left])
json.dump({'A':A,'C':C,'big':big},open(W+'cast.json','w')); print(''.join(A))
