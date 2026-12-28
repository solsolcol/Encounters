# whoholds.py <dir> [how many roads] : the shortest roads from the page's roots to the things still there (weak edges left out); each road's first holder is then taken away and the next shortest looked for
import json,sys,collections
D=sys.argv[1]; many=int(sys.argv[2]) if len(sys.argv)>2 else 4
H=json.load(open(D+'/heap.json')); ids=json.load(open(D+'/ids.json')); S=H['snapshot']['meta']; nf=S['node_fields']; ef=S['edge_fields']; N=H['nodes']; E=H['edges']; T=H['strings']; nl=len(nf); el=len(ef); nt=S['node_types'][0]; et=S['edge_types'][0]
iT,iN,iI,iS,iC=(nf.index(x) for x in('type','name','id','self_size','edge_count')); eT,eN,eTo=(ef.index(x) for x in('type','name_or_index','to_node'))
cnt=len(N)//nl; first=[0]*(cnt+1); a=0
for i in range(cnt): first[i]=a; a+=N[i*nl+iC]
first[cnt]=a; byid={N[i*nl+iI]:i for i in range(cnt)}
name=lambda i: '%s %s'%(nt[N[i*nl+iT]],T[N[i*nl+iN]][:60]); weak=et.index('weak'); short=[k for k,x in enumerate(et) if x in('element','hidden')]
def road(goal,ban):
    par={0:None}; q=collections.deque([0])
    while q:
        u=q.popleft()
        if u==goal:
            o=[]; 
            while par[u] is not None: v,e=par[u]; o.append((v,e,u)); u=v
            return o[::-1]
        for e in range(first[u],first[u+1]):
            t=E[e*el+eT]
            if t==weak: continue
            v=E[e*el+eTo]//nl
            if v in par or (u,v) in ban: continue
            nm=E[e*el+eN]; s=str(nm) if t in short else T[nm]
            if 'WeakRef' in name(u) or s=='__refs' : continue
            if ' / part of key' in s or 'part of key' in s: continue
            par[v]=(u,s); q.append(v)
    return None
for k,i in ids.items():
    if i not in byid and int(i) not in byid: print(k,'not in the picture'); continue
    g=byid[int(i)]; ban=set(); print('==',k,name(g))
    for r in range(many):
        w=road(g,ban)
        if not w: print('   no other road'); break
        print('   '+'  >  '.join('%s[%s]'%(name(v)[:44],e[:40]) for v,e,u in w[1:])); ban.add((w[-1][0],w[-1][2]))
