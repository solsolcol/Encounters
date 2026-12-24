# shipnum.py <raw/new> [kind] [each]: what the shipped heads do, in Until Dawn's units, calm lines and upset ones apart
import sys,json,numpy as np; sys.path.insert(0,'.'); from shipped import *; from scipy.signal import find_peaks,savgol_filter
UD={'brows':(1.4,1.7),'lower lids':(1.2,1.4),'cheeks':(1.8,2.3),'wings':(2.1,2.4),'upper lip':(3.4,4.2),'lower lip':(4.6,8.0),'corners':(5.1,5.1)}; HOT={'frightened','terrified','near tears','hurt','sick'}
def load(p): I=json.load(open(p+'.json')); B=np.fromfile(p+'.bin',np.float32).reshape(-1,76); o=[]; a=0
def rows(p):
    I=json.load(open(p+'.json')); B=np.fromfile(p+'.bin',np.float32).reshape(-1,76); a=0; o=[]
    for q in I: o.append(dict(q,W=B[a:a+q['n'],:73],H=B[a:a+q['n'],73:])); a+=q['n']
    return o
HEADS={w:Head(w) for w in HD}; REST={'cheryl':{'mouthFrownLeft':.42,'mouthFrownRight':.42},'zavier':{},'clerk':{}}
def ev(a,p):
    if len(a)<9: return 0
    a=savgol_filter(a,7,2); return sum(len(find_peaks(g*a,prominence=p,distance=4)[0]) for g in(1,-1))
def show(Q,name,u):
    if not Q: return
    h=HEADS[Q[0]['w']]; ib=h.names.index('blink'); r0=np.zeros(73)
    for n,v in REST[Q[0]['w']].items(): r0[h.names.index(n)]=v
    X=[]; B=[]; T=0
    for q in Q: s=slice(15,q['n']-27); W=q['W'][s].copy(); B.append(W[:,ib].copy()); X.append(h.go(W*np.where(np.arange(73)==ib,0,1)-r0)); T+=len(W)/30
    Z=np.concatenate(X); b=np.concatenate(B); per=lambda f,p:sum(ev(f(x),p) for x in X)/T*10; mv=lambda f:100*np.mean(np.concatenate([np.abs(np.gradient(savgol_filter(f(x),7,2)))*30>1 for x in X])); m=lambda a,c:(lambda x:.5*(x[:,a,1]+x[:,c,1])); g=.5*(h.rest[159,1]-h.rest[145,1]+h.rest[386,1]-h.rest[374,1]); kn=lambda x:np.linalg.norm(h.rest[107]+x[:,107]-h.rest[336]-x[:,336],axis=1); ud=[('5.5','5.7','5.2','9.8','12.6','68, 71, 87'),('14.4','14.4','10.5','14.2','21','68, 71, 87')][u] if 'heard' not in name else ('3.6','3.6','2.2','1.6','4.0','40, 37, 61')
    print('%s: %d, %.0f s'%(name,len(Q),T)); print('  how far, middle / 95th mm (Until Dawn 95th): '+', '.join('%s %.1f / %.1f (%.1f)'%(k,*np.percentile(np.linalg.norm(Z[:,l][:,:,:2],axis=2).mean(1),(50,95)),UD[k][u]) for k,l in R.items()))
    print('  moves in ten seconds: inner brow %.1f (%s), outer %.1f (%s), knit %.1f (%s), cheeks %.1f (%s), corners %.1f (%s); on the move brows %.0f %%, cheeks %.0f, corners %.0f (%s)'%(per(m(107,336),1),ud[0],per(m(105,334),1),ud[1],per(kn,1),ud[2],per(m(205,425),1),ud[3],per(m(61,291),1.5),ud[4],mv(m(107,336)),mv(m(205,425)),mv(m(61,291)),ud[5]))
    op=((g+.5*(Z[:,159,1]-Z[:,145,1]+Z[:,386,1]-Z[:,374,1]))/g)*(1-b); bl=np.convolve((b>.5).astype(float),np.ones(19),'same')>0; o=op[~bl]; co=m(61,291)(Z); one=np.abs(Z[:,61,1]-Z[:,291,1]); lg=Z[:,13,1]-Z[:,14,1]; H=np.concatenate([q['H'][15:q['n']-27] for q in Q])
    print('  eyes open: middle %.0f %%, a twentieth under %.0f %%, under 80 %% for %.1f %% of the time | corners over her rest: 5th %+.1f middle %+.1f 95th %+.1f mm, one side alone 95th %.1f | lips apart: middle %.1f widest twentieth %.1f (%s) | blinks %.0f a minute | head 95th: nod %.1f turn %.1f tilt %.1f'%(100*np.median(o),100*np.percentile(o,5),100*np.mean(o<.8),*np.percentile(co,(5,50,95)),np.percentile(one,95),np.median(lg),np.percentile(lg,95),('10.8','18.2')[u],np.sum((b[1:]>.5)&(b[:-1]<=.5))/T*60,*np.percentile(np.abs(H),95,axis=0)))
if __name__=='__main__':
    from act2 import NOTE; A=rows(sys.argv[1]); kind=sys.argv[2] if len(sys.argv)>2 else 'said'
    for w in ('cheryl','zavier','clerk'):
        Q=[q for q in A if q['w']==w and q['kind']==kind]; f=lambda q:{x for x,l in NOTE.get(q['k'],{}).get('f',[])}; pos=lambda q:'possessed' in f(q)
        if kind=='said': show([q for q in Q if not f(q)&HOT and not pos(q)],w+' calm',0); show([q for q in Q if f(q)&HOT],w+' upset',1)
        else: show(Q,w+' heard',0)
