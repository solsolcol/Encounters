# zoomb.py <rig> <who> <r|l> <sheet> <out> "<b,b,..>" "<yaw:dx:dy:hw:K,...>": parts of the blink drawn close
import sys, numpy as np; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'; sys.path.insert(0,S); import edraw; from PIL import Image
rd,who,sd,sheet,out=sys.argv[1:6]; R='/home/user/Encounters/masters/v33.0/src/people/face-%s/'%who; lm=np.load(R+('lm3d-tall.npy' if who=='zavier' else 'lm3d.npy')); iris,sg=((468,1),(473,-1))[sd=='l']; F=edraw.E(rd,sheet); C0=lm[iris]-np.array([0,F.SC,0])+np.array([0,0.001,0]); F.crop(C0,0.085,0.022,0.045); rows=[]
for b in [float(q) for q in sys.argv[6].split(',')]:
    r=[]
    for v in sys.argv[7].split(','):
        y,dx,dy,hw,K=[float(q) for q in v.split(':')]; a=np.radians(sg*y); right=np.array([np.cos(a),0,-np.sin(a)]); C=C0+right*dx/1000*sg+np.array([0,dy/1000,0]); r.append(F.draw({'blink':b},sg*y,0,C,hw,K,asp=0.75))
    rows.append(np.hstack(r))
I=np.vstack(rows); Image.fromarray((np.clip(I,0,1)*255).astype(np.uint8)).save(out); print(I.shape)
