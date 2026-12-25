import sys,numpy as np; exec(open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two/ray.py').read().split("P,I=load('w55tuk')")[0])
P,I=load('w55tuk'); print('box',P.min(0).round(2),P.max(0).round(2))
# the file's nose is at x- ; vehicle z = file x, vehicle x = -file z or +file z
v=np.stack([P[:,2],P[:,1],P[:,0]],1)
for sx in (1,-1):
    m=(np.abs(v[:,0]*sx-0.40)<0.14)&(v[:,1]>0.98)&(v[:,1]<1.25)&(v[:,2]>-0.95)&(v[:,2]<-0.45); q=v[m]; print('grip side',sx,len(q)); 
    for a in np.arange(0.26,0.56,0.04):
        k=np.abs(q[:,0]*sx-a)<0.02; 
        if k.sum(): print('   |x| %.2f  y %.3f..%.3f  z %.3f..%.3f  n %d'%(a,q[k,1].min(),q[k,1].max(),q[k,2].min(),q[k,2].max(),k.sum()))
print('windscreen: first surface from the front, z at (x,y)')
for y in (1.02,1.05,1.08,1.12,1.2,1.3,1.4,1.5,1.54,1.57,1.6):
    print(y,[(x,hits(P,I,(y,x),0,0)[:3].tolist()) for x in (-0.31,-0.28,-0.2,0,0.2,0.3,0.33)])
