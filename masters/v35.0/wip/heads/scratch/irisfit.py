# irisfit.py : the painted iris of all eighteen eyes: its middle and its radius, from where its dark meets the white to the left and to the right
import cv2,numpy as np,json; from scipy import ndimage as ND
from scipy.optimize import least_squares
H='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/pic/'; R=[]; O={}
for w in ('ryan','lily','rose','benny','jason','meiling','desmond','mala','ravi'):
    for s in ('-1','1'):
        a=cv2.imread(H+'ey-%s%s.png'%(w,s))[:720]; g=cv2.GaussianBlur(a.astype(np.float32).mean(2),(0,0),5); at=lambda x,y: ND.map_coordinates(g,[(9-y)*40,(x+15)*40],order=1,mode='nearest')
        best=None
        for cx in np.arange(-1.5,1.6,.25):
            for cy in np.arange(-2,2.6,.25):
                for r in np.arange(4,7.1,.25):
                    t=np.radians(np.r_[np.arange(-42,26,4),np.arange(154,222,4)]); i=at(cx+(r-.6)*np.cos(t),cy+(r-.6)*np.sin(t)); o=at(cx+(r+.6)*np.cos(t),cy+(r+.6)*np.sin(t)); d=np.clip(o-i,-20,45); v=d.mean()+.35*np.minimum(d[:17].mean(),d[17:].mean())-0.6*abs(r-5.6)
                    if best is None or v>best[0]: best=(v,cx,cy,r)
        v,cx,cy,r=best; O[w+s]=[round(float(cx),2),round(float(cy),2),round(float(r),2)]; print(w,s,'middle %.2f %.2f radius %.2f, how sharp %.0f'%(cx,cy,r,v)); cv2.circle(a,(int((cx+15)*40),int((9-cy)*40)),int(r*40),(0,255,0),2); cv2.putText(a,'%s %s r %.2f'%(w,s,r),(10,60),0,.9,(0,255,0),2); R.append(cv2.resize(a,(600,360),interpolation=cv2.INTER_AREA))
json.dump(O,open('/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/iris.json','w')); z=np.zeros_like(R[0]); R+=[z,z]; cv2.imwrite(H+'iris18.png',np.vstack([np.hstack(R[i:i+4]) for i in range(0,20,4)]))
