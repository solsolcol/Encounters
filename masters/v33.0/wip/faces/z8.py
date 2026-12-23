import sys, numpy as np; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'; sys.path.insert(0,S); import edraw; from PIL import Image
R='/home/user/Encounters/masters/v33.0/src/people/face-cheryl/'; lm=np.load(R+'lm3d.npy'); rows=[]
for r in ('her-b7','her-b8'):
    F=edraw.E(S+'rig/'+r,S+'her2.png'); C0=lm[473]-np.array([0,F.SC,0])+np.array([0,-0.010,0]); F.crop(C0,0.085,0.045,0.06); rows.append(np.hstack([F.draw({'blink':0.0},-y,0,C0,25,12.8,asp=0.75,key=k) for y,k in ((80,(-0.5,0.55,0.6)),(45,(-0.4,0.5,0.75)),(0,(0.35,0.45,0.85)))]))
Image.fromarray((np.clip(np.vstack(rows),0,1)*255).astype(np.uint8)).save(S+'z8.png'); print(np.vstack(rows).shape)
