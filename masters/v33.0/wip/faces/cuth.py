import sys, numpy as np; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'
R='/home/user/Encounters/masters/v33.0/src/people/face-cheryl/'; lm=np.load(R+'lm3d.npy'); SC=.81; D=np.load(R+'full.npz',allow_pickle=True); O=SC*(D['pos'].astype(float)+np.array([0,1,0])); r=dict(np.load(S+'rig/'+sys.argv[1]+'/rig.npz',allow_pickle=True)); N=r['f_pos']*r['sc']+np.array([0,SC,0])
c=lm[473]; xs=np.arange(-.017,.0165,.0015)
for y in (-.0065,-.008,-.0095,-.011,-.0125):
    for nm,P in (('maker',O),('now',N)):
        X=P[(np.abs(P[:,1]-c[1]-y)<.0009)&(np.abs(P[:,0]-c[0])<.02)&(P[:,2]>c[2]-.02)]; print('%6.1f %-5s '%(y*1000,nm)+' '.join('%5.1f'%((np.max(X[np.abs(X[:,0]-c[0]-x)<.0009,2],initial=-9)-c[2])*1000) if (np.abs(X[:,0]-c[0]-x)<.0009).any() else '   . ' for x in xs))
print('x      '+' '*6+' '.join('%5.1f'%(x*1000) for x in xs))
