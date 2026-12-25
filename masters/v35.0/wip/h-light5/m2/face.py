# face.py <job> <base set> <set> ... : how bright the people are, was against each set: the pixels that differ between them are the people; the 85th, the middle and the 15th of a hundred, linear light, over 0.02 of their own paint
import sys,glob,os,cv2,numpy as np
J='/root/h-light/see/'+sys.argv[1]+'/'; bs=sys.argv[2]; S=sys.argv[3:]
lin=lambda a:np.where(a<=0.04045,a/12.92,((a+0.055)/1.055)**2.4)
def lum(p): q=lin(p[...,::-1].astype(np.float32)/255); return q@np.array([.2126,.7152,.0722],np.float32)
for d in ('ph','dk'):
    for f in sorted(glob.glob(J+d+'/*-'+bs+'.jpg')):
        n=os.path.basename(f)[:-len(bs)-5]; A=cv2.imread(f); L=lum(A); row=[]
        P=[cv2.imread(J+d+'/'+n+'-'+s+'.jpg') for s in S]; m=np.zeros(L.shape,bool)
        for p in P: m|=(np.abs(p.astype(int)-A.astype(int)).max(2)>14)
        m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8))>0
        hsv=cv2.cvtColor(A,cv2.COLOR_BGR2HSV); sk=m&(hsv[...,0]<16)&(hsv[...,1]>40)&(hsv[...,1]<170)&(hsv[...,2]>70)      # skin, by today's paint
        q=lambda l,k:' '.join('%.3f'%np.percentile(l[k],c) for c in (90,50,10)) if k.sum()>400 else '-'
        print(d,n,'px',int(sk.sum()),'| was',q(L,sk),'|',' | '.join(s+' '+q(lum(p),sk) for s,p in zip(S,P)))
