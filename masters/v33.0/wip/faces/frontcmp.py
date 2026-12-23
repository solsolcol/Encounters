# the front view, old file against new, straight on: the paint alone (no light), then with the file's own light: how many pixels differ, by how much, and how far the painted eye's outline has moved
import sys, numpy as np; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'; sys.path.insert(0,S)
import edraw; from PIL import Image
who,old,new,out=sys.argv[1:5]; R='/home/user/Encounters/masters/v33.0/src/people/face-%s/'%who; sheet=R+('tex5.png' if who=='zavier' else 'tex2.png'); sheet2=sys.argv[5] if len(sys.argv)>5 else sheet; lm=np.load(R+('lm3d-tall.npy' if who=='zavier' else 'lm3d.npy')); C=(lm[468]+lm[473])/2-np.array([0,float(np.load(old+'/rig.npz',allow_pickle=True)['sc']),0]); im={}
for n,(rd,sh) in dict(old=(old,sheet),new=(new,sheet2)).items():
    F=edraw.E(rd,sh); F.crop(C,0.085,0.03,0.05)
    for m,l in (('paint',False),('paint',True),('light',True)): im[n,m,l]=F.draw({},0,0,C,50,10,asp=0.36,mode=m,ss=1,lash=l)
for m,l in (('paint',False),('paint',True),('light',True)):
    d=np.abs(im['old',m,l]-im['new',m,l]).max(2)*255; print(m,'with lashes' if l else 'skin and eye only','| pixels',d.size,'| differing by more than 2 of 255:',round(100*(d>2).mean(),2),'%, more than 10:',round(100*(d>10).mean(),2),'%, more than 30:',round(100*(d>30).mean(),2),'%; the mean',d.mean().round(2),'the most',d.max().round(0))
I=np.vstack([im['old','light',True],im['new','light',True],np.repeat(np.abs(im['old','light',True]-im['new','light',True]).max(2)[...,None],3,2)*4]); Image.fromarray((np.clip(I,0,1)*255).astype(np.uint8)).save(S+out); print(I.shape)
