import sys, numpy as np; sys.path.insert(0,'/home/user/Encounters/tools/face')
import facedraw as F
from PIL import Image
S,o1,o2,out=sys.argv[1:5]; SC=0.85; T=np.asarray(Image.open(S+'/tex.png').convert('RGB')).copy(); LM=np.load(S+'/lm3d.npy')
class H(F.Head):
    def __init__(s,ps): s.SC=1.0; s.T=T; s.lids=False; s.names=F.MORPHS; s.P={}; [s.P.__setitem__(k,dict(pos=(SC*(d['pos'].astype(float)+[0,1,0])).astype(np.float32),ix=np.ascontiguousarray(d['ix'].astype(np.int32)),nor=d['nor'].astype(np.float32),uv=d['uv'].astype(np.float32),m=None,mn=None)) for k,d in ps.items()]
a=np.load(o1,allow_pickle=True); b=np.load(o2,allow_pickle=True); C=np.array([0,LM[168,1]-0.012,0.05]); r=[]
for ps in ({'body':a,'face':b},{'body':a},{'body':b}): h=H(ps); r.append(np.hstack([h.draw({},y,C,85,4.6,asp=0.8,mode='light')[0] for y in (0,40,88)]))
Image.fromarray((np.clip(np.vstack(r),0,1)*255).astype(np.uint8)).save(out,quality=90)
