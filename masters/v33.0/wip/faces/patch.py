# how light the skin past his outer corners is painted, against his temple and cheek: straight on, by place (mm out from the painted corner; mm up)
import sys, numpy as np, cv2; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'; sys.path.insert(0,S+'face'); import lidatlas as LA
from PIL import Image
R='/home/user/Encounters/masters/v33.0/src/people/face-zavier/'; D=np.load(R+'full-tall.npz',allow_pickle=True); LM=np.load(R+'lm3d-tall.npy'); SC=.87; P=SC*(D['pos'].astype(float)+np.array([0,1,0])); E=np.load(S+'far/eyes.npz',allow_pickle=True)['eyes']; T=np.asarray(Image.open(sys.argv[1]).convert('RGB'),np.float32)/255
front=(P[:,2]>LM[[33,263],2].min()-.035)&(D['nor'][:,2]>-.2); x0,x1,y0,y1=LM[234,0]+.01,LM[454,0]-.01,LM[33,1]-.04,LM[33,1]+.03; K=5000; W,H=int((x1-x0)*K),int((y1-y0)*K); im,H0=LA.flat(dict(pos=P,uv=D['uv'],ix=D['ix'],front=front,rect=np.array([x0,x1,y0,y1])),T,W,H); lin=np.where(im>.04045,((im+.055)/1.055)**2.4,im/12.92); L=lin@[.2126,.7152,.0722]
def at(x,y,r=.0008): i,j=int((x-x0)*K),int((y1-y)*K); q=int(r*K); return float(np.median(L[j-q:j+q+1,i-q:i+q+1]))
for e in E:
    sg=e['s']; xo=e['xb'] if sg>0 else e['xa']; yo=(np.interp(xo,e['ex'],e['ey'])+np.interp(xo,e['bx'],e['by']))/2; ref=np.median([at(xo+sg*d,yo-.022) for d in (-.004,0,.004)]); tem=np.median([at(xo+sg*d,yo+h) for d in (.012,.014) for h in (-.002,.002)]); print('eye',sg,'cheek',round(ref,3),'temple',round(tem/ref,2))
    for h in (.006,.004,.002,0,-.002,-.004,-.006,-.008): print('  up %4.0f mm: '%(h*1000)+' '.join('%4.0f:%.2f'%(d*1000,at(xo+sg*d,yo+h)/ref) for d in (-.004,-.002,0,.001,.002,.003,.004,.005,.006,.007,.008,.010)))
