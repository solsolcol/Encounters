import sys; sys.path.insert(0,'/home/user/Encounters/tools/face'); import numpy as np, facedraw as FD; from PIL import Image
W='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-surface/proof/'
for who in ('zav','her','clerk'):
    H=FD.Head(W+who); q=H.P['face']; P=q['pos']*H.SC*1000; m=np.abs(q['m'][:,H.names.index('lookX'),0]); top=m>m.max()*0.92; mid=P[top][:,0].mean()
    for sd,nm in ((-1,'right eye'),(1,'left eye')):
        k=top&((P[:,0]-mid)*sd>0); c=P[k].mean(0); K=20.0; im,info=H.draw({},0,c/1000,18,K,asp=1.0,mode='paint',ss=1,lash=False); h,w=im.shape[:2]; Y,X=np.mgrid[:h,:w]; r=np.hypot(X-w/2+.5,Y-h/2+.5)/K; lin=np.where(im>0.04045,((im+.055)/1.055)**2.4,im/12.92); L=lin@[.2126,.7152,.0722]; low=(Y>h/2-0.5*K)                # the lower half: the lamp's painted spark is in the upper
        prof=[float(np.median(L[(r>a)&(r<=a+.5)&low])) for a in np.arange(0,8,.5)]; print(who,nm,'light by distance from the iris middle, 0.5 mm steps x1000:',[round(v*1000,1) for v in prof])
