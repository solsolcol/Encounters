# a level-by-level cut straight down through her pupils: the skin's height over the pupil's own, before (her maker's mesh) and now, mm
import sys, numpy as np; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'; from scipy.interpolate import LinearNDInterpolator
R='/home/user/Encounters/masters/v33.0/src/people/face-cheryl/'; lm=np.load(R+'lm3d.npy'); SC=.81; D=np.load(R+'full.npz',allow_pickle=True); O=SC*(D['pos'].astype(float)+np.array([0,1,0])); r=dict(np.load(S+'rig/'+sys.argv[1]+'/rig.npz',allow_pickle=True)); N=r['f_pos']*r['sc']+np.array([0,SC,0])
for nm,i in (('right',468),('left',473)):
    c=lm[i]
    def prof(P,x):
        k=(np.abs(P[:,0]-x)<.0022)&(np.abs(P[:,1]-c[1])<.03)&(P[:,2]>c[2]-.02); X=P[k]; ys=np.arange(.008,-.0185,-.0015); return [float(np.max(X[np.abs(X[:,1]-(c[1]+y))<.0008,2],initial=-9)-c[2])*1000 for y in ys],ys
    for dx in (0,.006,-.006):
        a,ys=prof(O,c[0]+dx); b,_=prof(N,c[0]+dx); print(nm,'at',dx*1000,'mm: up  '+' '.join('%5.1f'%(y*1000) for y in ys)); print('   maker  '+' '*6+' '.join('%5.1f'%q if q>-100 else '   . ' for q in a)); print('   now    '+' '*6+' '.join('%5.1f'%q if q>-100 else '   . ' for q in b))
