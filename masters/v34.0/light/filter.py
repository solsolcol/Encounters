# filter.py <out .bin/.json> <place>=<picture .npy> ... : each place's all-round picture (Blender's, true light) made what a surface of four roughnesses gives back of it: a table of directions a place, 96 x 48 for the smoothest, half as many each step rougher.
# (across: from straight behind round by the left, the middle straight ahead (-z), the right (+x) at three quarters; down: from straight up to straight down)
import sys,json,numpy as np
OUT=sys.argv[1]; LV=[(96,48,0.030),(48,24,0.12),(24,12,0.30),(16,8,0.64)]; meta=[]; blob=b''
def dirs(w,h):
    u=(np.arange(w)+.5)/w; v=(np.arange(h)+.5)/h; a=(u-.5)*2*np.pi; e=(.5-v)*np.pi; A,E=np.meshgrid(a,e); return np.stack([np.cos(E)*np.sin(A),np.sin(E),-np.cos(E)*np.cos(A)],-1).astype('f4'),np.cos(E).astype('f4')
for q in sys.argv[2:]:
    p,f=q.split('=',1); I=np.load(f).astype('f4'); H,W=I.shape[:2]; I=np.minimum(I,24.0)                     # (one lamp's own bulb may not set a whole cheek alight)
    k=W//128; S=I[:H//k*k,:W//k*k].reshape(H//k,k,W//k,k,3).mean((1,3)); d,c=dirs(S.shape[1],S.shape[0]); d=d.reshape(-1,3); w=c.reshape(-1); L=S.reshape(-1,3); mean=(L*w[:,None]).sum(0)/w.sum(); tops=[]; rows=[]
    for (ow,oh,al) in LV:
        o,_=dirs(ow,oh); o=o.reshape(-1,3); R=np.zeros((len(o),3),'f4')
        for i in range(0,len(o),256):
            nl=np.clip(o[i:i+256]@d.T,-1,1); nh=np.sqrt(np.clip((1+nl)/2,0,1)); a2=al*al; D=a2/np.maximum(((nh*nh)*(a2-1)+1)**2,1e-9); m=np.clip(nl,0,1)*D*w[None]; m/=np.maximum(m.sum(1,keepdims=True),1e-9); R[i:i+256]=m@L
        t=float(np.cbrt(R.max())); tops.append(round(t,5)); rows.append(np.round(np.cbrt(R)/t*255).astype('u1'))
    b=np.concatenate(rows).tobytes(); meta.append({'place':p,'tops':tops,'mean':[round(float(x),5) for x in mean],'at':len(blob),'n':len(b)//3}); blob+=b; print(p,'mean',mean.round(3),'tops',[round(t**3,2) for t in tops])
open(OUT+'.bin','wb').write(blob); json.dump({'levels':[[a,b] for a,b,_ in LV],'places':meta},open(OUT+'.json','w')); print(len(blob),'bytes')
