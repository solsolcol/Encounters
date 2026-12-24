# ham.py <who> <choice.json> : EVERY LINE MEASURED on the head itself, calm lines and upset ones apart, beside Until Dawn's own numbers (docs/research/V34.0-FACES-STATE.md section 4) and the same person's raw talk
import sys; sys.path.insert(0,'.'); from strip3 import *; from scipy.signal import find_peaks, savgol_filter
R={'brows':[9,107,336,105,334,70,300,66,296,69,299,108,337],'lower lids':[145,374,153,380,144,373,110,339],'cheeks':[205,425,50,280,118,347,101,330],'wings':[129,358,49,279,48,278],'upper lip':[0,37,267,39,269,164],'lower lip':[17,84,314,152],'corners':[61,291]}
UD={'brows':(1.4,1.7),'lower lids':(1.2,1.4),'cheeks':(1.8,2.3),'wings':(2.1,2.4),'upper lip':(3.4,4.2),'lower lip':(4.6,8.0),'corners':(5.1,5.1)}
UPSET={'frightened','terrified','near tears','hurt','sick'}
class Marks:
    def __init__(s,who):                                        # where each of the 478 places sits on the new head (Cheryl), or the shipped head's own list (the men, until theirs are made)
        M=json.load(open('/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/alive/%s.json'%who)); s.rest=np.array(M['rest']); s.new=os.path.exists('/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/hero/drop/hero-%s-shape.pkl'%who)
        if s.new:
            d=doll(who); K=D2.K; A=s.rest[[33,133,362,263,61,291,1,152,107,336,70,300]]; B=d.P[[K.LM68[q] for q in (36,39,42,45,48,54,30,8,21,22,17,26)]]; ca,cb=A.mean(0),B.mean(0); U,Z,Vt=np.linalg.svd((B-cb).T@(A-ca)); Q=U@np.diag([1,1,np.sign(np.linalg.det(U@Vt))])@Vt; sc=(Z*[1,1,np.sign(np.linalg.det(U@Vt))]).sum()/((A-ca)**2).sum(); G=(s.rest[:468]-ca)@Q.T*sc+cb; from scipy.spatial import cKDTree; a,b=K.RNG['face']; s.ix=a+cKDTree(d.P[a:b]).query(G)[1]; s.ix[13]=K.LM68[62]; s.ix[14]=K.LM68[66]; s.mm=1000*d.u; s.d=d; s.P0=d.P[s.ix]*s.mm; s.fit=float(np.linalg.norm(d.P[s.ix]-G,axis=1).mean()*s.mm)
            s.D={k:v[s.ix]*s.mm for k,v in d.D.items()}
        else: s.names=M['names']; s.D=np.array(M['move']); s.P0=s.rest[:468]; s.fit=0
    def go(s,N,O,blinks=False):                                 # (time, 468, 3) in mm from rest
        X=np.zeros((len(O),468,3)); ix={n:i for i,n in enumerate(N)}
        if s.new:
            Wt=[s.d.weights({n:O[t,i] for n,i in ix.items() if blinks or not n.startswith('eyeBlink')}) for t in range(len(O))]
            for k in s.D:
                w=np.array([q.get(k,0) for q in Wt]); X+=w[:,None,None]*s.D[k] if w.max()>1e-4 else 0
        else:
            for i,n in enumerate(s.names):
                j=ix.get(n,ix.get(re.sub('(Left|Right)$','',n) if n.startswith(('browInnerUp','cheekPuff')) else n)); X+=O[:,j][:,None,None]*s.D[i][:468] if j is not None else 0
        return X
def ev(a,p):
    a=savgol_filter(a,7,2); return sum(len(find_peaks(g*a,prominence=p,distance=4)[0]) for g in(1,-1))
def lines(who,mj):
    M=json.load(open(mj)); mk=Marks(who); L={}
    for k,m in M.items():
        N,O,tk=full(k,m); t=tk['t']; X=mk.go(N,O); b=O[:,N.index('eyeBlinkLeft')]; H=tk['H']; f=[x for x,l in NOTE.get(k,{}).get('f',[])]; L[k]=dict(X=X,t=t,b=b,H=H,f=f,O=O,N=N,m=m,tk=tk,up=bool(set(f)&UPSET))
    return L,mk
def show(L,mk,name):
    if not L: return
    I=[(q['X'][(q['t']>=-.1)&(q['t']<=q['m']['dur']+.1)],q) for q in L.values()]; T=sum(len(x) for x,_ in I)/30; Z=np.concatenate([x for x,_ in I]); u=1 if 'upset' in name else 0
    print('\n%s: %d lines, %.0f s'%(name,len(I),T)); print('  how far at the 95th, mm (Until Dawn): '+', '.join('%s %.1f (%.1f)'%(k,np.percentile(np.linalg.norm(Z[:,l][:,:,:2],axis=2).mean(1),95),UD[k][u]) for k,l in R.items()))
    c=dict(bi=[.5*(x[:,107,1]+x[:,336,1]) for x,_ in I],bo=[.5*(x[:,105,1]+x[:,334,1]) for x,_ in I],ck=[.5*(x[:,205,1]+x[:,425,1]) for x,_ in I],co=[.5*(x[:,61,1]+x[:,291,1]) for x,_ in I],kn=[np.linalg.norm(mk.P0[107]+x[:,107]-mk.P0[336]-x[:,336],axis=1) for x,_ in I]); per=lambda a,p:sum(ev(x,p) for x in a)/T*10; mv=lambda a:100*np.mean(np.concatenate([np.abs(np.gradient(savgol_filter(x,7,2)))*30>1 for x in a]))
    ud=[('5.5','5.7','5.2','9.8','12.6'),('14.4','14.4','10.5','14.2','21')][u]; print('  moves in ten seconds (Until Dawn): inner brow %.1f (%s), outer %.1f (%s), knit %.1f (%s), cheeks %.1f (%s), corners %.1f (%s); on the move brows %.0f %% (68), cheeks %.0f (71), corners %.0f (87)'%(per(c['bi'],1),ud[0],per(c['bo'],1),ud[1],per(c['kn'],1),ud[2],per(c['ck'],1),ud[3],per(c['co'],1.5),ud[4],mv(c['bi']),mv(c['ck']),mv(c['co'])))
    gap=mk.P0[159,1]-mk.P0[145,1]; op=[]; one=[]; bl=0; h=[]; sm=[]
    for x,q in I:
        s=(q['t']>=-.1)&(q['t']<=q['m']['dur']+.1); g=.5*((x[:,159,1]-x[:,145,1])+(x[:,386,1]-x[:,374,1]))+gap; b=q['b'][s]; op.append((g/gap)[b<.05]); one.append(np.abs(x[:,61,1]-x[:,291,1])); bl+=len([e for e in q['tk']['blink'] if 0<=e[0]<=q['m']['dur']]); h.append(q['H'][s]); sm.append(.5*(x[:,61,1]+x[:,291,1]))
    op=np.concatenate(op); one=np.concatenate(one); h=np.concatenate(h); sm=np.concatenate(sm); print('  eyes open, share of her own rest: middle %.0f %%, least twentieth %.0f %%, under 80 %% for %.0f %% of the time | one corner by itself: 95th %.1f mm | corners over rest: middle %+.1f, 95th %+.1f mm | blinks %.0f a minute | head, 95th: nod %.1f turn %.1f tilt %.1f degrees'%(100*np.median(op),100*np.percentile(op,5),100*np.mean(op<.8),np.percentile(one,95),np.median(sm),np.percentile(sm,95),bl/T*60,*[np.percentile(np.abs(h[:,i]),95) for i in range(3)])); lg=Z[:,13,1]-Z[:,14,1]+(mk.P0[13,1]-mk.P0[14,1]); print('  lips apart: middle %.1f, widest twentieth %.1f mm (Until Dawn %s)'%(np.median(lg),np.percentile(lg,95),('10.8','18.2')[u]))
if __name__=='__main__':
    L,mk=lines(sys.argv[1],sys.argv[2]); print(sys.argv[1],'marks laid within %.1f mm'%mk.fit); show({k:q for k,q in L.items() if not q['up'] and not k.startswith('zv55v') and 'possessed' not in q['f']},mk,sys.argv[1]+' calm'); show({k:q for k,q in L.items() if q['up']},mk,sys.argv[1]+' upset')
