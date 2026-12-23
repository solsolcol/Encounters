import sys, numpy as np; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'; sys.path.insert(0,S)
from fdraw import Face; from PIL import Image
R='/home/user/Encounters/masters/v33.0/src/people/face-zavier/'; lm=np.load(R+'lm3d.npy'); rows=[]
for sh in (R+'tex5.png',sys.argv[1]):
    F=Face(R+'rig.npz',sh); C=lm[152]-np.array([0,F.SC,0])+np.array([0,-0.062,-0.055]); rows.append(np.hstack([F.draw({},y,p,C+np.array(o),30,12,asp=0.95,mode='light')[0] for y,p,o in ((0,0,(-0.02,0,0)),(0,6,(0.02,0,0)),(65,0,(-0.03,0,0)),(-65,0,(0.03,0,0)))]))
I=np.vstack(rows); Image.fromarray((np.clip(I,0,1)*255).astype(np.uint8)).save(S+sys.argv[2]); print(I.shape)
