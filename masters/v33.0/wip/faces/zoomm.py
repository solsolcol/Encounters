import sys, numpy as np; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'; sys.path.insert(0,S)
from fdraw import Face; from PIL import Image
R='/home/user/Encounters/masters/v33.0/src/people/face-cheryl/'; F=Face(sys.argv[1],R+'tex2.png'); lm=np.load(R+'lm3d.npy'); C=(lm[13]+lm[14])/2-np.array([0,F.SC,0])+np.array([-0.005,0.001,0]); k={'jaw':.35,'round':.7}
I=np.vstack([np.hstack([F.draw(k,0,0,C,9,50,asp=0.6,mode=m,pieces=p)[0] for m,p in (('light','bfm'),('light','m'))]),np.hstack([F.draw({'jaw':.35},0,0,C,9,50,asp=0.6,mode=m,pieces=p)[0] for m,p in (('light','bfm'),('light','m'))])]); Image.fromarray((np.clip(I,0,1)*255).astype(np.uint8)).save(S+sys.argv[2]); print(I.shape)
