import json,numpy as np,sys
H0='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/'
def load(n):
    J=json.load(open(H0+'scratch/c-%s.json'%n)); P=np.array(J['P']).reshape(-1,3); T={k:np.array(v).reshape(-1,3) for k,v in J['T'].items()}
    ix=np.fromfile(H0+'dump/%s/face_ix.bin'%n,np.uint32).reshape(-1,3); lp=np.fromfile(H0+'dump/%s/lid_pos.bin'%n,np.float32).reshape(-1,3); return P,T,ix,lp
def loop(P,ix,T):
    key=np.round(P*1e5).astype(np.int64); u,inv=np.unique(key,axis=0,return_inverse=True); inv=inv.reshape(-1); t=inv[ix]; e=np.sort(np.concatenate([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]),axis=1); ue,c=np.unique(e,axis=0,return_counts=True); b=ue[c==1]
    first=np.zeros(len(u),int); first[inv]=np.arange(len(P)); return b,first,inv
for n in sys.argv[1:]:
    P,T,ix,lp=load(n); b,first,inv=loop(P,ix,T); vs=np.unique(b); Q=P[first[vs]]; jo=T['jawOpen'][first[vs]]; sm=T['mouthSmileLeft'][first[vs]]+T['mouthSmileRight'][first[vs]]
    cx=np.median(lp[:,0]); near=(np.abs(Q[:,0]-cx)<0.045)&(np.linalg.norm(jo,axis=1)>1e-4)
    # the mouth's own loop: boundary vertices in front, near the smile's height
    y0=np.average(P[:,1],weights=np.linalg.norm(T['mouthSmileLeft']+T['mouthSmileRight'],axis=1)**3)
    m=near&(np.abs(Q[:,1]-y0)<0.03); q=Q[m]; ids=first[vs][m]
    ex=lp[lp[:,0]>cx]; ey=lp[lp[:,0]<=cx]; roll=(ex[:,1].mean()-ey[:,1].mean())/(ex[:,0].mean()-ey[:,0].mean())
    print(n,'the opening of the lips: %d points, x %.1f..%.1f y %.1f..%.1f mm; the eyes lean %.2f deg, their middle x %.1f'%(len(q),q[:,0].min()*1e3,q[:,0].max()*1e3,q[:,1].min()*1e3,q[:,1].max()*1e3,np.degrees(np.arctan(roll)),0.5e3*(ex[:,0].mean()+ey[:,0].mean())))
    def at(made):
        mv=np.zeros((len(ids),3))
        for k,(a,b2) in made.items(): mv-=a*T[k+'Left'][ids]+b2*T[k+'Right'][ids]
        r=q+mv; lo=r[:,0]<np.percentile(r[:,0],3)+0.0008; hi=r[:,0]>np.percentile(r[:,0],97)-0.0008; L=r[hi].mean(0); R=r[lo].mean(0); mid=r[np.abs(r[:,0]-0.5*(L[0]+R[0]))<0.004].mean(0); f=lambda c:(c[1]-mid[1]-roll*(c[0]-mid[0]))*1e3; return f(L),f(R)
    l,r=at({}); print('   as made: the left corner %+.2f mm over the middle of the lips, the right %+.2f'%(l,r))
    for a in (0.2,0.36,0.46,0.58,0.62,0.7,0.8,0.9): print('   left %.2f: %+.2f | right '%(a,at({'mouthSmile':(a,0.0)})[0])+'  '.join('%.2f: %+.2f'%(b2,at({'mouthSmile':(a,b2)})[1]) for b2 in (0,0.24,0.27,0.4,0.5,0.6,0.7,0.8)) if a==0.2 else '   left %.2f: %+.2f'%(a,at({'mouthSmile':(a,0.0)})[0]))
