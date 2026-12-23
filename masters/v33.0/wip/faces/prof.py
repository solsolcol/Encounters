# prof.py <old rig> <new rig> <out> [mode] [who] [sides: r,l]: an eye from the side: 90, 70, 45, 20, 0 degrees; old above new, for each side asked
import sys, numpy as np; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'; sys.path.insert(0,S)
from fdraw import Face; from PIL import Image
who=sys.argv[5] if len(sys.argv)>5 else 'zavier'; R='/home/user/Encounters/masters/v33.0/src/people/face-%s/'%who; sh=R+('tex5.png' if who=='zavier' else 'tex2.png'); lm=np.load(R+('lm3d-tall.npy' if who=='zavier' else 'lm3d.npy')); mode=sys.argv[4] if len(sys.argv)>4 else 'light'; sides=sys.argv[6] if len(sys.argv)>6 else 'r,l'; rows={}; 
for rg in sys.argv[1:3]:
    F=Face(rg,sh); D0=dict(F.D); P=(D0['f_pos'])*F.SC
    for nm in sides.split(','):
        iris,sg=((468,1),(473,-1))[nm=='l']; C=lm[iris]-np.array([0,F.SC,0])+np.array([0,0.002,0]); d=np.abs(P-C); k=(d[:,0]<0.085)&(d[:,1]<0.024)&(P[:,2]>C[2]-0.045); t=D0['f_ix']; t=t[k[t].all(1)]; v=np.unique(t); r=np.full(len(P),-1); r[v]=np.arange(len(v)); F.D=dict(D0,f_pos=D0['f_pos'][v],f_nor=D0['f_nor'][v],f_uv=D0['f_uv'][v],f_ix=r[t],f_m=D0['f_m'][v]); 
        rows.setdefault(nm,[]).append(np.hstack([F.draw({},sg*a,0,C,20,12,asp=0.8,mode=mode,key=(0.35,0.45,0.85))[0] for a in (90,70,45,20,0)])); F.D=D0
I=np.vstack([q for nm in sides.split(',') for q in rows[nm]]); Image.fromarray((np.clip(I,0,1)*255).astype(np.uint8)).save(S+sys.argv[3]); print(I.shape)
