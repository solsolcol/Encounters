import sys,numpy as np; exec(open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two/ray.py').read().split("P,I=load('w55tuk')")[0])
P,I=load('w55tuk'); v=np.stack([-P[:,2],P[:,1],P[:,0]],1)
# connected pieces of the handlebar: everything behind the pane's plane by 4 cm and before z -0.5, y 1.0..1.25
pl=-0.966+0.42*(v[:,1]-1.12); m=(v[:,2]>pl+0.045)&(v[:,2]<-0.55)&(v[:,1]>1.0)&(v[:,1]<1.26)&(np.abs(v[:,0])<0.47)
q=v[m]
for a in np.arange(-0.46,0.47,0.04):
    k=np.abs(q[:,0]-a)<0.02
    if k.sum(): print('x %+.2f  y %.3f..%.3f  z %.3f..%.3f  n %d'%(a,q[k,1].min(),q[k,1].max(),q[k,2].min(),q[k,2].max(),k.sum()))
