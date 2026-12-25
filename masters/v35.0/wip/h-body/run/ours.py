# ours.py <json> : the performers' measures (res/more.py) read on our own people over every film; cuts, walks and turns of the whole body left out
import json,sys,numpy as np
from scipy.ndimage import gaussian_filter1d
from scipy.signal import find_peaks
J=json.load(open(sys.argv[1]))['bodies']; G=lambda x,s=2.5: gaussian_filter1d(x,s,axis=0,mode='nearest')
skip=('knockH','knockBP','mirrorHeld','mirrorBx','endAx','endAp','endBx','endBp','endCx','endCp','endDx','endDp') if len(sys.argv)<3 else ()
def runs(R):                                                     # stretches of one shot in which the person stands or sits: at least 1.5 s
    o=[];a=0
    for i in range(1,len(R)+1):
        cut=i==len(R) or R[i][0]-R[i-1][0]>.2 or R[i][0]<R[i-1][0]-1e-6 or R[i][1]!=R[i-1][1] or np.hypot(R[i][4][0]-R[i-1][4][0],R[i][4][2]-R[i-1][4][2])>.008 or abs((R[i][4][3]-R[i-1][4][3]+540)%360-180)>.5
        if cut:
            if i-a>=45: o.append(R[a:i])
            a=i
    return o
T={};N={};V={};E={};SH={}
for f,F in J.items():
    if f in skip or not F['who']: continue
    for w,R in F['who'].items():
        for Q in runs(R):
            t=np.array([r[0] for r in Q]); car=f=='open' and any('Sit' in (r[2] or '') or 'Ride' in (r[2] or '') for r in Q) ; sit=bool(__import__('re').search('sit|chair|doze|drive|seat|ride',(Q[len(Q)//2][2] or ''),2)); kind=(w[3:],'sits' if sit else 'stands'); g=np.arange(t[0],t[-1],1/30); at=lambda i,j: np.interp(g,t,[ (r[i][j] if r[i] else 0) for r in Q])
            if len(g)<40: continue
            hr=G(at(8,0)); ch=G(at(6,0)); hp=G(at(5,0)); nd=G(at(8,1)); cb=G(at(6,1)); v=np.gradient(hr)*30
            for sig,cs,out in ((hr,ch,T),(nd,cb,N)):
                vv=np.gradient(sig)*30; pk,_=find_peaks(np.abs(vv),height=10,distance=12)
                for p in pk:
                    sg=np.sign(vv[p]);a=p
                    while a>0 and vv[a]*sg>max(3,.08*abs(vv[p])): a-=1
                    b=p
                    while b<len(vv)-1 and vv[b]*sg>max(3,.08*abs(vv[p])): b+=1
                    A=(sig[b]-sig[a])*sg
                    if A<5: continue
                    out.setdefault(kind,[]).append((A,(cs[min(len(cs)-1,b+12)]-cs[a])*sg,(hp[min(len(cs)-1,b+12)]-hp[a])*sg,f,round(float(g[p]),1)))
            sp=np.sqrt((np.gradient(G(at(6,0),1.5))*30)**2+(np.gradient(G(at(6,1),1.5))*30)**2+(np.gradient(G(at(6,2),1.5))*30)**2); talk=np.interp(g,t,[1.0 if r[3] else 0 for r in Q])>.5
            V.setdefault(kind,[]).append((sp,talk,np.abs(np.gradient(G(at(8,0),1.5))*30))); E.setdefault(kind,[]).append((at(11,0),at(12,0),talk)); SH.setdefault(kind,[]).append((at(9,1)-at(9,1).mean(),at(10,1)-at(10,1).mean()))
for name,Q,bins in (('turn',T,((6,12),(12,20),(20,35),(35,200))),('nod',N,((5,9),(9,15),(15,40)))):
    for k in sorted(Q):
        for lo,hi in bins:
            z=[x for x in Q[k] if lo<=x[0]<hi]
            if z: print('%-5s %-8s %-7s %3d-%-3d n %4d  chest\'s share %.2f  hips\' share %.2f'%(name,*k,lo,hi,len(z),np.median([x[1]/x[0] for x in z]),np.median([x[2]/x[0] for x in z])))
def closed(b,k):
    d=np.diff(np.concatenate([[0],b.astype(int),[0]])); a=np.flatnonzero(d==1); e=np.flatnonzero(d==-1); return [(x,y) for x,y in zip(a,e) if y-x>=k]
print()
for k in sorted(V):
    sp=np.concatenate([x[0] for x in V[k]]); t=np.concatenate([x[1] for x in V[k]]); hv=np.concatenate([x[2] for x in V[k]])
    for nm,m in (('talking',t),('silent',~t)):
        if m.sum()<60: continue
        q=sp[m]; B=closed(q>12,2); print('%-8s %-7s %-8s %5.0f s  chest deg/s %s  still %.2f  bursts over 12: %.1f a minute, %.2f s | head %s still %.2f'%(*k,nm,m.sum()/30,np.round(np.percentile(q,[25,50,90,98]),1),(q<2).mean(),len(B)/(len(q)/1800),np.median([(b-a)/30 for a,b in B]) if B else 0,np.round(np.percentile(hv[m],[25,50,90,98]),1),(hv[m]<2).mean()))
print()
for k in sorted(E):
    L=np.concatenate([x[0] for x in E[k]]); R_=np.concatenate([x[1] for x in E[k]]); t=np.concatenate([x[2] for x in E[k]]); s=np.concatenate([np.concatenate(x) for x in SH[k]]); print('%-8s %-7s elbows (180 = straight): left %s right %s; both over 168: %.0f %% of the time, while talking %.0f %% | shoulder height goes %s cm about its middle (5, 95 in a hundred)'%(*k,np.round(np.percentile(L,[10,50,90])),np.round(np.percentile(R_,[10,50,90])),100*((L>168)&(R_>168)).mean(),100*((L>168)&(R_>168))[t].mean() if t.any() else 0,np.round(np.percentile(s,[5,95]),2)))
big=sorted([(x[0],x[1]/x[0],k,x[3],x[4]) for k in T for x in T[k] if x[0]>22],reverse=True)[:26]; print('\nthe biggest turns of a head:',' | '.join('%s %s %.1f: %.0f deg, chest %.2f'%(b[2][0],b[3],b[4],b[0],b[1]) for b in big))
