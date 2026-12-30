import sys; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/rv'); from rv import *
O={'desmond':'p53desmondhf','lily':'p53lilyhf','rose':'p54rosehf','benny':'p54bennyhf','jason':'p54jasonhf','meiling':'p54meilinghf','mala':'p4malahf','ravi':'p4ravihf','ryan':'p54ryanhf'}
R=[]
for w,f in O.items():
    h=Head('/tmp/op/%s.glb'%f)
    for y in (-50,50):
        p,n,pid,fr,z=see(h,{'jawOpen':.45},y,raw=True,half=(34,26),k=8); m=n.index('mouth'); fa=n.index('face'); bo=[i for i,a in enumerate(n) if a not in('mouth','face')][0]
        # inside the lips' opening: the bounding box of what is seen of the mouth
        ys,xs=np.where(pid==m); x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max(); q=p.copy(); q[(pid==fa)&~fr]=(255,0,255); q[(pid==bo)&fr]=(0,255,255); q[(pid==bo)&~fr]=(255,255,0)
        b=slice(max(0,y0-20),y1+20),slice(max(0,x0-60),x1+60); c=lambda a: int(a[b].sum()); print(w,y,'seen near the mouth: the face from behind %d, the body from the front %d, from behind %d (of 64 a square millimetre)'%(c((pid==fa)&~fr),c((pid==bo)&fr),c((pid==bo)&~fr))); R.append(np.hstack([p,q]))
cv2.imwrite('/tmp/claude-0/s/917798009212/scratchpad/ag/heads/pic/rv2.png',cv2.resize(np.vstack([np.hstack(R[i:i+2]) for i in range(0,10,2)]),None,fx=.9,fy=.9,interpolation=cv2.INTER_AREA)); cv2.imwrite('/tmp/claude-0/s/917798009212/scratchpad/ag/heads/pic/rv3.png',cv2.resize(np.vstack([np.hstack(R[i:i+2]) for i in range(10,18,2)]),None,fx=.9,fy=.9,interpolation=cv2.INTER_AREA))
