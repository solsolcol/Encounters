import json,numpy as np,sys
B='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/c-%s.json'
def load(n):
    J=json.load(open(B%n)); P=np.array(J['P']).reshape(-1,3); T={k:np.array(v).reshape(-1,3) for k,v in J['T'].items()}; return P,T
def corner(P,T,s):
    d=np.linalg.norm(T['mouthSmile'+s],axis=1); j=T['jawOpen'][:,1]
    m=d>0.85*d.max(); w=d*m; return (P*w[:,None]).sum(0)/w.sum(), w/w.sum()
def eyes(P,T):
    d=-T['blink'][:,1]; mid=np.median(P[d>0.6*d.max(),0]); o=[]
    for s in (1,-1):
        m=(d>0.5*d.max())&((P[:,0]-mid)*s>0); o.append((P[m]*d[m,None]).sum(0)/d[m].sum())
    return o,mid
for n in sys.argv[1:]:
    P,T=load(n); (eL,eR),mid=eyes(P,T); roll=(eL[1]-eR[1])/(eL[0]-eR[0]); L,wL=corner(P,T,'Left'); R,wR=corner(P,T,'Right')
    H=1000
    print(n,'eyes L',np.round(eL*H,1),'R',np.round(eR*H,1),'roll %.2f deg'%np.degrees(np.arctan(roll)),'corners L',np.round(L*H,1),'R',np.round(R*H,1))
    yl=lambda w,c,mv: (((P+mv)*w[:,None]).sum(0))
    def lev(made):
        mv=np.zeros_like(P)
        for k,(a,b) in made.items(): mv-=a*T[k+'Left']+b*T[k+'Right']
        l=yl(wL,L,mv); r=yl(wR,R,mv); return ((l[1]-r[1])-roll*(l[0]-r[0]))*H, l*H, r*H
    for made in json.loads(sys.stdin.readline()) if False else []: pass
    G={'as made':{}}
    for a in (0.2,0.3,0.4,0.5,0.6,0.7,0.8):
        for b in (0.2,0.3,0.4,0.5,0.6,0.7): G['%.2f %.2f'%(a,b)]={'mouthSmile':(a,b)}
    print('   as made: left corner over right %.2f mm'%lev({})[0]); row={}
    for k,m in G.items():
        if k=='as made': continue
        row.setdefault(k.split()[0],[]).append('%s:%+.2f'%(k.split()[1],lev(m)[0]))
    for a in row: print('   left',a,' right '+'  '.join(row[a]))
