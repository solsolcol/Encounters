# stats.py: numbers out of the measured faces, the same for the game footage and for ours. All lengths in mm on a face whose eyes' outer corners stand 88 mm apart (a real adult's), in the head's own frame.
import numpy as np, json, sys, glob, os
from scipy.signal import find_peaks, medfilt, savgol_filter
D=os.path.dirname(os.path.abspath(__file__))
def load(p):
    d=np.load(p); P=d['P'].astype(float); ok=d['ok'].astype(bool); n=[str(x) for x in d['names']]; S=d['S'].astype(float); fps=float(d['fps'])
    for A in (P.reshape(len(P),-1),S):                       # short losses filled, long ones left out
        for c in range(A.shape[1]):
            b=np.isnan(A[:,c]); 
            if b.any() and not b.all(): A[b,c]=np.interp(np.flatnonzero(b),np.flatnonzero(~b),A[~b,c])
    # the head's own frame, from the points that hardly move with the face: eye corners, nose bridge, temples, forehead
    R=[33,133,362,263,168,6,197,195,10,151,9,234,454,127,356,8]; X=P.copy(); ref=np.median(P[:,R],0); ref=ref-ref.mean(0); Q=[]; ang=[]
    for f in range(len(P)):
        a=P[f,R]; m=a.mean(0); U,s,Vt=np.linalg.svd((a-m).T@ref); d_=np.sign(np.linalg.det(Vt.T@U.T)); r=Vt.T@np.diag([1,1,d_])@U.T; k=(s*[1,1,d_]).sum()/((a-m)**2).sum(); X[f]=((P[f]-m)*k)@r.T
    w=np.linalg.norm(X[:,33]-X[:,263],axis=1); X=X*(88/np.median(w))
    M=d['M'].astype(float); yaw=np.degrees(np.arctan2(M[:,0,2],M[:,2,2])); pit=np.degrees(np.arcsin(np.clip(-M[:,1,2],-1,1))); rol=np.degrees(np.arctan2(M[:,1,0],M[:,1,1]))
    for a in (yaw,pit,rol):
        b=np.isnan(a); 
        if b.any() and not b.all(): a[b]=np.interp(np.flatnonzero(b),np.flatnonzero(~b),a[~b])
    return dict(X=X,S=S,n=n,fps=fps,ok=ok,yaw=yaw,pit=pit,rol=rol,name=os.path.basename(p)[:-4],W=d['W'] if 'W' in d else None)
def chans(q):
    X,S,n=q['X'],q['S'],q['n']; y=lambda i:-X[:,i,1]; sc=lambda k:S[:,n.index(k)]
    eye=lambda a,b:(X[:,a]+X[:,b])/2; er=eye(33,133); el=eye(362,263)
    c={}
    c['lidR']=(np.linalg.norm(X[:,159]-X[:,145],axis=1)+np.linalg.norm(X[:,158]-X[:,153],axis=1))/2; c['lidL']=(np.linalg.norm(X[:,386]-X[:,374],axis=1)+np.linalg.norm(X[:,385]-X[:,380],axis=1))/2
    c['browInR']=-(X[:,[107,55]].mean(1)[:,1]-er[:,1]); c['browInL']=-(X[:,[336,285]].mean(1)[:,1]-el[:,1]); c['browOutR']=-(X[:,[105,63,70]].mean(1)[:,1]-er[:,1]); c['browOutL']=-(X[:,[334,293,300]].mean(1)[:,1]-el[:,1])
    c['knit']=np.linalg.norm(X[:,107]-X[:,336],axis=1)
    c['gap']=np.linalg.norm(X[:,13]-X[:,14],axis=1); c['width']=np.linalg.norm(X[:,61]-X[:,291],axis=1); c['chin']=np.linalg.norm(X[:,152]-X[:,168],axis=1)
    c['cornR']=-(X[:,61,1]-er[:,1]); c['cornL']=-(X[:,291,1]-el[:,1]); c['noseUpL']=np.linalg.norm(X[:,2]-X[:,0],axis=1); c['ala']=np.linalg.norm(X[:,129]-X[:,358],axis=1)
    c['cheekR']=-(X[:,205,1]-er[:,1]); c['cheekL']=-(X[:,425,1]-el[:,1])
    ir=lambda i,a,b:((X[:,i,0]-(X[:,a,0]+X[:,b,0])/2)); 
    gx=(ir(468,33,133)+ir(473,362,263))/2; gy=-((X[:,468,1]-er[:,1])+(X[:,473,1]-el[:,1]))/2; c['gazeX']=np.degrees(np.arcsin(np.clip(gx/12.0,-1,1))); c['gazeY']=np.degrees(np.arcsin(np.clip(gy/12.0,-1,1)))
    return c
def noise(a): return float(np.median(np.abs(np.diff(a,2)))/1.65)              # what the instrument itself jitters, a frame
def smooth(a,k=5): return savgol_filter(a,k,2)
def blinks(c,fps):
    a=np.minimum(medfilt(c['lidR'],3),medfilt(c['lidL'],3)); a=(c['lidR']+c['lidL'])/2; base=np.array([np.percentile(a[max(0,i-45):i+46],75) for i in range(len(a))]); r=a/base; pk,_=find_peaks(-r,height=-0.55,distance=5); out=[]
    for p in pk:
        i=p
        while i>0 and r[i-1]<0.9 and r[i-1]>=r[i]-0.03 and p-i<12: i-=1
        j=p
        while j<len(r)-1 and r[j+1]<0.9 and r[j+1]>=r[j]-0.03 and j-p<20: j+=1
        lo=np.flatnonzero(r[max(0,i-1):j+2]<0.5); out.append((p/fps,(p-i+1)/fps,len(lo)/fps,(j-p+1)/fps,float(r[p])))
    return out
def events(a,fps,prom):                                      # rises and falls of at least `prom` mm: size, time up, time down
    s=smooth(a,7); out=[]
    for sg in (1,-1):
        pk,pr=find_peaks(sg*s,prominence=prom,distance=4)
        for p,l,r,h in zip(pk,pr['left_bases'],pr['right_bases'],pr['prominences']):
            b=sg*s; i=p
            while i>l and b[i]>b[p]-0.9*h: i-=1
            j=p
            while j<r and b[j]>b[p]-0.9*h: j+=1
            out.append((p/fps,sg*float(h),(p-i)/fps,(j-p)/fps))
    return sorted(out)
def looks(gx,gy,fps,deg):                                    # gaze changes: at least `deg` within a tenth of a second or so, then a hold
    x,y=medfilt(gx,3),medfilt(gy,3); k=max(2,int(round(0.1*fps))); n=len(x); out=[]; i=k
    while i<n:
        d=np.hypot(x[i]-x[i-k],y[i]-y[i-k])
        if d>deg:
            j=i
            while j+1<n and np.hypot(x[j+1]-x[j-k+1],y[j+1]-y[j-k+1])>=np.hypot(x[j]-x[j-k],y[j]-y[j-k]): j+=1
            out.append((j/fps,float(np.hypot(x[j]-x[j-k],y[j]-y[j-k])))); i=j+k
        else: i+=1
    return out
if __name__=='__main__':
    for p in sys.argv[1:]:
        q=load(p); c=chans(q); f=q['fps']; T=len(q['yaw'])/f; b=blinks(c,f); print('==',q['name'],round(T,1),'s'); print(' noise mm: '+' '.join(f"{k} {noise(v):.2f}" for k,v in c.items()))
        print(' range 5-95 mm: '+' '.join(f"{k} {np.percentile(v,95)-np.percentile(v,5):.1f}" for k,v in c.items())); print(' blinks',len(b),'per min',round(len(b)/T*60,1),[tuple(round(z,2) for z in x) for x in b[:8]])
        for k in ('browInR','browOutR','browInL'): e=events(c[k],f,1.0); print(' ',k,'events',len(e),'per 10 s',round(len(e)/T*10,1),[tuple(round(z,2) for z in x) for x in e[:5]])
        l=looks(c['gazeX'],c['gazeY'],f,4); print('  looks',len(l),'per min',round(len(l)/T*60,1),[tuple(round(z,1) for z in x) for x in l[:8]]); print('  head yaw/pit/rol range',[round(np.percentile(q[k],95)-np.percentile(q[k],5),1) for k in ('yaw','pit','rol')],'speed med/95 deg/s',[tuple(np.round(np.percentile(np.abs(np.diff(smooth(q[k],7)))*f,(50,95)),1)) for k in ('yaw','pit','rol')])
