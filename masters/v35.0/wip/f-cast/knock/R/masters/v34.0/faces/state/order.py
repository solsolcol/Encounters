# order.py <npz ...>: what goes with what. For each look (eyes gone 5 degrees or more): is there a blink on it, when does the head follow, and where do blinks fall; and how the brows, lids and lips come and go together
import numpy as np, sys, warnings; warnings.filterwarnings('ignore'); import stats as Z, table as T
lag=[]; bl_on=0; L=0; T_=0; B=0; b_near=0; hs_after=[]; hs_base=[]; cor={}
for p in sys.argv[1:]:
    q=Z.load(p); c=Z.chans(q); f=q['fps']; n=len(q['yaw']); T_+=n/f; b=Z.blinks(c,f); B+=len(b); nb=np.zeros(n,bool)
    for u in b: i=int(u[0]*f); nb[max(0,i-int(u[1]*f)-2):i+int(u[3]*f)+3]=True
    h=lambda a:np.interp(np.arange(n),np.flatnonzero(~nb),a[~nb]) if nb.any() and (~nb).sum()>3 else a
    y,pt=[Z.smooth(q[k],7) for k in ('yaw','pit')]; hs=np.hypot(np.gradient(y),np.gradient(pt))*f; gx=h(c['gazeX']); s_=min((np.std(np.diff(Z.smooth(gx+k*q['yaw'],7))),k) for k in (1,-1))[1]; wy_=h(c['gazeY']); lk=[x for x in Z.looks(gx,wy_,f,5)]; sp=Z.looks(gx+s_*q['yaw'],wy_,f,5); held=[x for x in lk if not any(abs(x[0]-z[0])<0.17 for z in sp)]; HELD=globals().setdefault('HELD_',[0]); HELD[0]+=len(held); lk=[x for x in lk if any(abs(x[0]-z[0])<0.17 for z in sp)]
    # looks hidden inside a blink: the eyes before it and after it differ
    hid=[]
    for u in b:
        i=int(u[0]*f); a,z=max(0,i-int(u[1]*f)-4),min(n-1,i+int(u[3]*f)+4)
        if abs(np.median(c['gazeX'][max(0,a-3):a+1])-np.median(c['gazeX'][z:z+4]))>5: hid.append(u[0])
    L+=len(lk)+len(hid); bl_on+=len(hid)
    for x in lk:
        i=int(x[0]*f); w=hs[max(0,i-6):min(n,i+15)]; 
        if len(w)>12: k=int(np.argmax(w))-min(6,i); hs_after.append(w.max()); lag.append(k/f) if w.max()>12 else None
    hs_base+=list(hs)
    ch={'brow in':h((c['browInR']+c['browInL'])/2),'brow out':h((c['browOutR']+c['browOutL'])/2),'lid':h((c['lidR']+c['lidL'])/2),'cheek':h((c['cheekR']+c['cheekL'])/2),'corner':h((c['cornR']+c['cornL'])/2),'jaw':h(c['gap']),'nostril':h(c['ala'])}; ch={k:Z.smooth(T.clean(v,q),7) for k,v in ch.items()}; ch['head']=hs
    K=list(ch); 
    for i in range(len(K)):
        for j in range(i+1,len(K)): cor.setdefault((K[i],K[j]),[]).append((n,np.corrcoef(ch[K[i]],ch[K[j]])[0,1]))
print('eyes held on one thing while the head turns under them:',HELD_[0]);print('seconds',round(T_,1),'looks seen',L,'of them inside a blink',bl_on,'| blinks',B,'of them carrying a look',bl_on)
print('head follows an eye move (its fastest moment after the eyes land), s:',np.round(np.percentile(lag,(10,25,50,75,90)),2),'| looks where the head moves over 12 deg/s:',len(lag),'of',len(hs_after),'; head speed there',np.round(np.median(hs_after),1),'against',np.round(np.median(hs_base),1))
for k,v in sorted(cor.items(),key=lambda z:-abs(sum(a*b for a,b in z[1])/sum(a for a,_ in z[1]))): print(' + '.join(k).ljust(20),'%.2f'%(sum(a*b for a,b in v)/sum(a for a,_ in v)),end=' | ')
print()
