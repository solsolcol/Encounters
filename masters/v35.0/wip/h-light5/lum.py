# lum.py : linear light in named boxes of a trial's pictures
import cv2,sys,numpy as np,glob
W='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-light5/hr3/pr/'
def lin(a,r): x0,y0,x1,y1=r; p=a[y0:y1,x0:x1].reshape(-1,3)[:,::-1]/255.; l=np.where(p<=.04045,p/12.92,((p+.055)/1.055)**2.4)@[.2126,.7152,.0722]; return np.percentile(l,[10,50,90]).round(4)
B={'his trousers':(1008,620,1052,740),'his jacket':(1000,480,1060,560),'his hair':(1008,418,1044,445),'her trousers':(875,610,930,740),'wall':(700,300,800,400)}
for s in ['was','t1','t2','t3']:
    a=cv2.imread(W+'endC-144.00-%s.jpg'%s); print(s,{k:list(map(float,lin(a,r))) for k,r in B.items()})
