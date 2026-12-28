# facecol.py <x0> <x1> <y0> <y1> <today's> <file> ...: the skin inside this box (chosen on today's picture): its hue, its strength, its light, in each picture; the difference from today's point by point
import sys,cv2,numpy as np; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam/run'); from skin import hsv
x0,x1,y0,y1=map(int,sys.argv[1:5]); L=lambda f: cv2.GaussianBlur(cv2.imread(f),(0,0),1.5)[y0:y1,x0:x1,::-1]/255.0
a=L(sys.argv[5]); h,s,v=hsv(a); m=(h>4)&(h<40)&(s>0.18)&(s<0.75)&(v>0.12)
for f in sys.argv[5:]:
    b=L(f); H,S,V=hsv(b); lum=(b@np.array([0.2126,0.7152,0.0722])); l0=(a@np.array([0.2126,0.7152,0.0722])); dh=(H-h+180)%360-180
    print('%-34s hue %.1f (%+.2f, farthest twentieth %+.2f)  strength %.3f (%+.3f)  light %.3f (%+.1f %%)  of %d points'%(f.split('/')[-1][:-4],np.median(H[m]),np.median(dh[m]),np.percentile(np.abs(dh[m]),95),np.median(S[m]),np.median((S-s)[m]),np.median(lum[m]),100*np.median((lum/l0-1)[m]),m.sum()))
