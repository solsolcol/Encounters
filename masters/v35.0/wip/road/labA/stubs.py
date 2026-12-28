# where a tree's limbs end in a blunt stump: the bark's own skin walked from the trunk's foot outward; its farthest points are its limbs' ends; how thick each still is a hand's breadth before its end
import numpy as np, sys, heapq, json
D='/tmp/claude-0/s/917798009212/scratchpad/ag/road/pic/dump/'; out={}
for k in sys.argv[1:] or ['w54anghd','w54ang','w54rainhd','w54rain']:
    d=np.load(D+k+'.npz'); P=d['pos'].astype(float); I=d['idx'].astype(int); L=np.load(D+k+'-leaf.npy').astype(bool); span=(P.max(0)-P.min(0)); H=span[1]
    q=np.round((P-P.min(0))/span.max()*32767).astype(np.int64); key=q[:,0]*(1<<34)+q[:,1]*(1<<17)+q[:,2]; u,first,w=np.unique(key,return_index=True,return_inverse=True); V=P[first]; bark=np.zeros(len(u),bool); np.logical_or.at(bark,w,~L)
    T=w[I]; T=T[bark[T].all(1)]; adj=[[] for _ in range(len(u))]
    for a,b,c in T:
        for x,y in ((a,b),(b,c),(c,a)):
            l=np.linalg.norm(V[x]-V[y]); adj[x].append((y,l)); adj[y].append((x,l))
    used=np.unique(T); print(k,'height %.2f'%H,'bark corners',len(used),'triangles',len(T))
    # pieces: the biggest is the trunk with its limbs
    comp=-np.ones(len(u),int); cs=[]
    for s in used:
        if comp[s]>=0: continue
        st=[s]; comp[s]=len(cs); n=0
        while st:
            x=st.pop(); n+=1
            for y,_ in adj[x]:
                if comp[y]<0: comp[y]=len(cs); st.append(y)
        cs.append(n)
    big=[i for i,n in enumerate(cs) if n>60]; print('  pieces',len(cs),'of size',sorted(cs)[::-1][:8])
    E=[]
    for ci in big:
        vs=np.where(comp==ci)[0]; root=vs[np.argmin(V[vs,1])]; dist=np.full(len(u),np.inf); dist[root]=0; h=[(0,root)]
        while h:
            dd,x=heapq.heappop(h)
            if dd>dist[x]: continue
            for y,l in adj[x]:
                nd=dd+l
                if nd<dist[y]-1e-12: dist[y]=nd; heapq.heappush(h,(nd,y))
        # an end: no farther corner within a ball of 6 % of the height along the skin
        for x in vs:
            if dist[x]<0.12*H: continue
            ok=True; st=[(x,0.0)]; seen={x:0.0}
            while st and ok:
                y,a=st.pop()
                for z,l in adj[y]:
                    b=a+l
                    if b<0.05*H and seen.get(z,9e9)>b:
                        seen[z]=b
                        if dist[z]>dist[x]+1e-9: ok=False; break
                        st.append((z,b))
            if ok: E.append((x,ci,dist))
    R=[]
    for x,ci,dist in E:
        near=np.where((comp==ci)&(np.linalg.norm(V-V[x],axis=1)<0.07*H)&(dist>dist[x]-0.05*H))[0]
        if len(near)<8: continue
        # the limb's own line: from the middle of a ring farther in to the middle of the ring at the end
        ring=lambda a,b: near[(dist[near]<=dist[x]-a*H)&(dist[near]>dist[x]-b*H)]
        r0=ring(0.0,0.010); r1=ring(0.022,0.040)
        if len(r0)<3 or len(r1)<3: continue
        c0=V[r0].mean(0); c1=V[r1].mean(0); ax=c0-c1; ln=np.linalg.norm(ax)
        if ln<1e-6: continue
        ax/=ln; rad=lambda r,c: np.sqrt((((V[r]-c)-np.outer((V[r]-c)@ax,ax))**2).sum(1)).mean(); R.append(dict(at=V[x].round(4).tolist(),c=c0.round(4).tolist(),ax=ax.round(3).tolist(),r0=float(rad(r0,c0)),r1=float(rad(r1,c1)),n=len(near)))
    R.sort(key=lambda r:-r['r0']); out[k]=R; print('  ends',len(R),'| thickest at the very end, as a share of the height:',[round(r['r0']/H,4) for r in R[:14]])
json.dump(out,open(D+'stubs.json','w'))
