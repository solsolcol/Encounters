import sys, numpy as np; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'; sys.path.insert(0,S)
from fdraw import Face; from PIL import Image
R='/home/user/Encounters/masters/v33.0/src/people/face-zavier/'; lm=np.load(R+'lm3d.npy'); new=sys.argv[1]; out=sys.argv[2]; what=sys.argv[3]
rows=[]
for sh in (R+'tex5.png',new):
    F=Face(R+'rig.npz',sh); C=lm[2]-np.array([0,F.SC,0])
    if what=='nose': rows.append(np.hstack([F.draw({},y,p,C+np.array([0,0.006,0]),24,13,asp=0.75,mode=m)[0] for y,p,m in ((0,0,'light'),(0,-25,'light'),(35,-10,'light'),(-35,-10,'light'))]))
    else:
        C=lm[152]-np.array([0,F.SC,0])+np.array([0,-0.075,-0.045]); rows.append(np.hstack([F.draw({},y,p,C,62,8,asp=0.6,mode='light')[0] for y,p in ((0,0),(38,0))]))
I=np.vstack(rows); Image.fromarray((np.clip(I,0,1)*255).astype(np.uint8)).save(S+out); print(I.shape)
