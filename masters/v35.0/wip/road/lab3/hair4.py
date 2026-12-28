"""hair4.py <folder> <set> <set> : his hair at four moments: without the light, DIR3's o6, and two sets; pic/<folder>.jpg"""
import sys
from PIL import Image, ImageDraw, ImageFilter
import numpy as np
N=sys.argv[1]; S=sys.argv[2:4]; R='/tmp/claude-0/s/917798009212/scratchpad/ag/road/pic/'; D=R+N+'/'; Q='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/w/o6/'
C={'06.10':(0,250,600,770),'14.30':(120,560,720,1080),'20.60':(80,560,680,1080),'31.00':(0,600,600,1120)}
o=Image.new('RGB',(4*604,4*524),(60,60,60)); d=ImageDraw.Draw(o)
for r,t in enumerate(C):
    q={'06.10':'6.1','14.30':'14.3','20.60':'20.6','31.00':'31.0'}[t]
    for c,(n,f) in enumerate([('without',Q+'f-%s-o4.png'%q),('o6',Q+'f-%s-o6.png'%q)]+[(s,D+'h%s@%s.p.jpg'%(t,s)) for s in S]):
        im=Image.open(f).convert('RGB').crop(C[t]); o.paste(im,(c*604,r*524)); d.text((c*604+6,r*524+4),t+' '+n,fill=(255,255,0))
        A=np.asarray(im).astype(float); L=A@np.array([.2126,.7152,.0722]); B=np.asarray(Image.fromarray(np.clip(L,0,255).astype('uint8')).filter(ImageFilter.MedianFilter(9))).astype(float); H=B<34; H[int(H.shape[0]*.75):]=False; print(t,n,'10/50/90:',np.percentile(L[H],[10,50,90]).round(1),'mean colour',A[H].mean(0).round(1))
o.save(R+N+'.jpg',quality=92)
