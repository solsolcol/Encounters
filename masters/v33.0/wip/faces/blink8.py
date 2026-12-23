# the blink in eight steps, open to shut, at 90, 70, 45 and 0 degrees: one row a step. blink8.py <rig dir> <who> <r|l> <sheet> <out> [steps]
import sys, numpy as np; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'; sys.path.insert(0,S); import edraw; from PIL import Image, ImageDraw
rd,who,sd,sheet,out=sys.argv[1:6]; R='/home/user/Encounters/masters/v33.0/src/people/face-%s/'%who; lm=np.load(R+('lm3d-tall.npy' if who=='zavier' else 'lm3d.npy')); iris,sg=((468,1),(473,-1))[sd=='l']; F=edraw.E(rd,sheet); C=lm[iris]-np.array([0,F.SC,0])+np.array([0,0.001,0]); F.crop(C,0.085,0.022,0.045); rows=[]
for b in ([float(q) for q in sys.argv[6].split(',')] if len(sys.argv)>6 else [i/8 for i in range(9)]):
    r=np.hstack([F.draw({'blink':b},sg*a,0,C,18,13,asp=0.62) for a in (90,70,45,0)]); im=Image.fromarray((np.clip(r,0,1)*255).astype(np.uint8)); ImageDraw.Draw(im).text((8,6),'%d/8'%round(b*8) if abs(b*8-round(b*8))<1e-6 else '%.2f'%b,fill=(255,255,255)); rows.append(np.asarray(im)); print(b,flush=True)
Image.fromarray(np.vstack(rows)).save(out); print(np.vstack(rows).shape)
