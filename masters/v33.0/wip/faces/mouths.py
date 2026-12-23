# the open mouth, before and after, drawn whole: a face's old rig and new rig, a row each
import sys, numpy as np; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'; sys.path.insert(0,S)
from fdraw import Face; from PIL import Image
who,old,new,out=sys.argv[1:5]; R='/home/user/Encounters/masters/v33.0/src/people/face-%s/'%who; sheet=R+('tex5.png' if who=='zavier' else 'tex2.png'); lm=np.load(R+'lm3d.npy'); rows=[]
for rg in (old,new):
    F=Face(rg,sheet); C=(lm[13]+lm[14])/2-np.array([0,F.SC,0])+np.array([0,-0.004,0])
    rows.append(np.hstack([F.draw(k,y,p,C,34,10.5,asp=0.72,mode='light')[0] for k,y,p in (({'jaw':0.10},0,0),({'jaw':0.30},0,0),({'jaw':0.45,'wide':0.4},0,0),({'jaw':0.35,'round':0.7},0,0),({'jaw':0.35},40,-5),({'jaw':0.35},-40,5))]))
I=np.vstack(rows); Image.fromarray((np.clip(I,0,1)*255).astype(np.uint8)).save(S+out); print(I.shape)
