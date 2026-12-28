# read.py · WHAT THE LIBRARY OF PEOPLE DOES TO A CHAPTER, IN NUMBERS (src/people; 25 Dec 2026)
#   python3 tools/people/read.py turn <lab.json> <film> <who> <from> <to> [every nth frame]     how somebody comes round and walks, today's against laid: the way he faces, his knees, how far apart the balls of his feet stand and how high each is, his hands aside of his hips (his left, his right) and ahead of them, how high the hips are
#   python3 tools/people/read.py worse <before.json> <after.json>     two motion checks of one chapter (OUT=<file> QUICK=1 PLAIN=1 CH=<key> [TRY=people] node tools/filmcheck/filmcheck.mjs): faults by kind, and everybody who is thrown further or oftener in the second than in the first, joint by joint
import collections,json,math,sys
def turn(p,F,n,a,b,ev=3):
    J=json.load(open(p)); R=[q for q in J['films'][F]['R'] if float(a)-1e-6<=q['t']<=float(b)+1e-6]
    for st in ('raw','laid'):
        print('-- as the chapter leaves him' if st=='raw' else '-- as he is drawn')
        for i,q in enumerate(R):
            X=(q[st] or {}).get(n)
            if i%int(ev) or not X: continue
            g=X['g']; f=(math.sin(g[3]),math.cos(g[3])); s=(math.cos(g[3]),-math.sin(g[3])); h=X['hips']; rel=lambda p:((p[0]-h[0])*s[0]+(p[2]-h[2])*s[1],(p[0]-h[0])*f[0]+(p[2]-h[2])*f[1]); L=X['leg']; T=[l[0] for l in L]; H=X['hands'] or [h,h]; hd=[rel(p) for p in H]
            print('%.2f face %4d | knees %4.0f %4.0f | apart %3.0f cm, up %4.1f %4.1f | hands aside %3.0f %3.0f ahead %4.0f %4.0f high %3.0f %3.0f | hips %.1f'%(q['t'],round(math.degrees(g[3]))%360,L[0][2],L[1][2],100*math.hypot(T[0][0]-T[1][0],T[0][2]-T[1][2]),100*(T[0][1]-g[1]),100*(T[1][1]-g[1]),100*hd[0][0],-100*hd[1][0],100*hd[0][1],100*hd[1][1],100*(H[0][1]-g[1]),100*(H[1][1]-g[1]),100*(h[1]-g[1])))
def worse(A,B):
    J=[json.load(open(p)) for p in (A,B)]; K=[collections.Counter(q['kind'] for d in j['films'].values() for q in d.get('faults') or []) for j in J]; print(sum(K[0].values()),'>',sum(K[1].values()),'|',' '.join('%s %d>%d'%(k,K[0][k],K[1][k]) for k in sorted(set(K[0])|set(K[1])) if K[0][k]!=K[1][k]))
    def rows(j):
        D=collections.defaultdict(lambda:[0,0,[]])
        for f,d in j['films'].items():
            for q in d.get('faults') or []:
                if q['kind'] in ('snap','buzz','spin'): k=(f,q['who'],q['kind']+' '+(str(q.get('note','')).split() or [''])[0]); D[k][0]=max(D[k][0],q['worst']); D[k][1]+=q.get('n') or 1; D[k][2].append('%.2f-%.2f x%s %.0f'%(q['t0'],q['t1'],q.get('n'),q['worst']))
        return D
    a,b=rows(J[0]),rows(J[1]); out=collections.defaultdict(list); better=0
    for k in set(a)|set(b):
        x,y=a.get(k,[0,0,[]]),b.get(k,[0,0,[]])
        if y[0]>1.25*x[0]+8 or y[1]>x[1]+3: out[k[:2]].append((x[0]-y[0],'%s %.0f x%d > %.0f x%d (%s)'%(k[2],x[0],x[1],y[0],y[1],', '.join(y[2][:4]))))
        better+=x[0]>1.25*y[0]+8 or x[1]>y[1]+3
    print('joints better %d, worse %d'%(better,sum(map(len,out.values()))))
    for k in sorted(out,key=lambda k:min(out[k])): print('  ',*k,'|',' ; '.join(s for _,s in sorted(out[k])[:4])[:400])
{'turn':turn,'worse':worse}[sys.argv[1]](*sys.argv[2:])
