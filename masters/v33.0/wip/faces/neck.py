import sys, numpy as np; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'; sys.path.insert(0,S)
from fdraw import Face; from PIL import Image
R='/home/user/Encounters/masters/v33.0/src/people/face-zavier/'; F=Face(R+'rig.npz',R+'tex5.png'); lm=np.load(R+'lm3d.npy'); C=lm[152]-np.array([0,F.SC,0])+np.array([0,-0.075,-0.045])
rows=[np.hstack([F.draw({},y,p,C,75,6,asp=0.75,mode=m)[0] for y,p in ((0,0),(40,0),(-40,0))]) for m in ('paint','light')]; I=np.vstack(rows); Image.fromarray((np.clip(I,0,1)*255).astype(np.uint8)).save(S+'nk0.png'); print(I.shape)
