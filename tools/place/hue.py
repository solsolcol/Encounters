#!/usr/bin/env python3
"""hue.py <pictures>/s <his>/s [how many] · HAS THE COLOUR OF A SHOT GONE FROM HIS (2 Jan 2027, Chad's R360: "Some chapters look completely off from what i intended")? Of every moment photographed (tools/place/see.mjs, small, a folder a chapter) the same moment of his own game of 26 December: how far its colour, never mind its brightness, has moved on the
   whole (Lab, a and b), which way (red +, yellow +), how much lighter, and how much of the picture has moved by more than twelve. The furthest first. Over 6 is looked at beside his: a place made again may well hold other things, but his own surfaces keep their colours. Found with it on its first morning: the medium's red earth gone mauve under a blue sky, a bedroom
   lit yellow that is blue and grey, a flat's ceiling pink from its altar: 70 of 967 moments further from his than the build before, which no check of brightness had seen. What must be turned, and by how much: tools/place/tint.py."""
import cv2,glob,os,sys,numpy as np,re
A,B=sys.argv[1],sys.argv[2]; R=[]
for f in sorted(glob.glob(A+'/*/*.jpg')):
    c,n=f.split('/')[-2:]; g=B+'/'+c+'/'+n
    if not os.path.exists(g): g=(glob.glob(B+'/'+c+'/'+re.sub(r'-\d\.jpg$','-*.jpg',n))+[''])[0]
    if not g: continue
    a=cv2.imread(f).astype(np.float32); b=cv2.imread(g).astype(np.float32)
    if a.shape!=b.shape: b=cv2.resize(b,(a.shape[1],a.shape[0]))
    lin=lambda v:(v/255)**2.2; a=lin(cv2.blur(a,(9,9))); b=lin(cv2.blur(b,(9,9))); m=(a.sum(2)>.03)&(b.sum(2)>.03)
    if m.mean()<.08: continue
    # by the light of each point: how far its colour (not its brightness) has gone, in a*b* of Lab, and the mean shift over the picture
    la=cv2.cvtColor((np.clip(a,0,1)**(1/2.2)).astype(np.float32),cv2.COLOR_BGR2LAB); lb=cv2.cvtColor((np.clip(b,0,1)**(1/2.2)).astype(np.float32),cv2.COLOR_BGR2LAB)
    d=(la-lb)[m]; s=d.mean(0); R.append((float(np.hypot(s[1],s[2])),s[1],s[2],s[0],float((np.hypot(d[:,1],d[:,2])>12).mean()),c+'/'+n))
R.sort(reverse=True); print(len(R),'pairs; mean shift over 6:',sum(r[0]>6 for r in R),'over 9:',sum(r[0]>9 for r in R))
for r in R[:int(sys.argv[3]) if len(sys.argv)>3 else 60]: print('%5.1f  red %+5.1f yellow %+5.1f light %+5.1f  %3.0f%%  %s'%(r[0],r[1],r[2],r[3],r[4]*100,r[5][:-4]))
