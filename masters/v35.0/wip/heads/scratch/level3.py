import json,numpy as np,sys
H0='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/'
def load(n):
    J=json.load(open(H0+'scratch/c-%s.json'%n)); P=np.array(J['P']).reshape(-1,3); T={k:np.array(v).reshape(-1,3) for k,v in J['T'].items()}
    lp=np.fromfile(H0+'dump/%s/lid_pos.bin'%n,np.float32).reshape(-1,3); return P,T,lp
for n in sys.argv[1:]:
    P,T,lp=load(n); jo=T['jawOpen']; key=np.round(P*2e3).astype(np.int64); u,inv=np.unique(key,axis=0,return_inverse=True); inv=inv.reshape(-1); o=np.argsort(inv,kind='stable'); s=inv[o]; st=np.flatnonzero(np.r_[True,s[1:]!=s[:-1]]); en=np.r_[st[1:],len(s)]
    ids=[]
    for a,b in zip(st,en):
        if b-a<2: continue
        g=o[a:b]; y=jo[g,1]
        if y.max()-y.min()>0.0006: ids.append((g[np.argmax(y)],g[np.argmin(y)]))
    ids=np.array(ids); q=P[ids[:,0]]; ex=lp[lp[:,0]>np.median(lp[:,0])]; ey=lp[lp[:,0]<=np.median(lp[:,0])]; cx=0.5*(ex[:,0].mean()+ey[:,0].mean()); roll=(ex[:,1].mean()-ey[:,1].mean())/(ex[:,0].mean()-ey[:,0].mean())
    print(n,'the lips part at %d places, x %.1f..%.1f y %.1f..%.1f mm; the eyes lean %.2f deg, their middle x %.1f'%(len(q),q[:,0].min()*1e3,q[:,0].max()*1e3,q[:,1].min()*1e3,q[:,1].max()*1e3,np.degrees(np.arctan(roll)),cx*1e3))
    k0=ids.reshape(-1)
    def at(made,which):
        mv=np.zeros((len(k0),3))
        for k,(a,b2) in made.items(): mv-=a*T[k+'Left'][k0]+b2*T[k+'Right'][k0]
        r=P[k0]+mv; x=P[k0][:,0]; hi=x>x.max()-0.004; lo=x<x.min()+0.004; md=np.abs(x-0.5*(x.max()+x.min()))<0.004; f=lambda c:(c[1]-r[md].mean(0)[1]-roll*(c[0]-r[md].mean(0)[0]))*1e3
        return f(r[hi].mean(0)) if which=='L' else f(r[lo].mean(0))
    print('   as made: left corner %+.2f mm over the middle of the lips, right %+.2f'%(at({},'L'),at({},'R')))
    V=(0,0.2,0.24,0.3,0.36,0.46,0.54,0.58,0.62,0.7,0.8,0.9)
    print('   left  '+'  '.join('%.2f:%+.2f'%(a,at({'mouthSmile':(a,0)},'L')) for a in V)); print('   right '+'  '.join('%.2f:%+.2f'%(a,at({'mouthSmile':(0,a)},'R')) for a in V))
