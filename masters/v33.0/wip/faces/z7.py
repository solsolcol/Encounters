import sys, numpy as np; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'; sys.path.insert(0,S); import edraw; from PIL import Image
R='/home/user/Encounters/masters/v33.0/src/people/face-cheryl/'; lm=np.load(R+'lm3d.npy'); F=edraw.E(S+'rig/her-b6',S+sys.argv[1]); C0=lm[473]-np.array([0,F.SC,0])+np.array([0,-0.006,0]); F.crop(C0,0.085,0.03,0.045); rows=[]
for m in ('light','paint'): rows.append(np.hstack([F.draw({'blink':0.0},-y,0,C0,20,16,asp=0.75,mode=m) for y in (45,20,0)]))
Image.fromarray((np.clip(np.vstack(rows),0,1)*255).astype(np.uint8)).save(S+'z7.png'); print(np.vstack(rows).shape)
