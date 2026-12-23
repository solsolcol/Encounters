# paint alone beside paint and light, at the inner corner, 45 degrees, three quarters shut and shut
import sys, numpy as np; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'; sys.path.insert(0,S); import edraw; from PIL import Image
R='/home/user/Encounters/masters/v33.0/src/people/face-zavier/'; lm=np.load(R+'lm3d-tall.npy'); F=edraw.E(S+'rig/him-b3',S+'him10.png'); C0=lm[468]-np.array([0,F.SC,0])+np.array([0,0.001,0]); F.crop(C0,0.085,0.022,0.045); a=np.radians(45); C=C0+np.array([np.cos(a),0,-np.sin(a)])*0.012; rows=[]
for b in (0.75,1.0): rows.append(np.hstack([F.draw({'blink':b},45,0,C,8,40,asp=0.75,mode=m) for m in ('light','paint')]))
Image.fromarray((np.clip(np.vstack(rows),0,1)*255).astype(np.uint8)).save(S+'z3.png')
