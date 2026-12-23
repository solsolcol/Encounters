# cuts through each eye: the foremost skin along a level line and an upright one through the pupil, and where the nose's root, brow, cheek and outer corner stand (mm, against the eye's own front)
import sys, numpy as np
npz,lmf,SC=sys.argv[1],sys.argv[2],float(sys.argv[3]); D=np.load(npz,allow_pickle=True); LM=np.load(lmf); P=SC*(D['pos'].astype(float)+np.array([0,1,0])); ix=D['ix']; tri=P[ix]
def zat(x,y):
    a=tri[:,:,:2]; q=np.array([x,y]); m=np.where((a.min(1)<=q).all(1)&(a.max(1)>=q).all(1)&(tri[:,:,2].max(1)>LM[:468,2].min()-0.03))[0]; best=-9
    for t in m:
        A,B,C=a[t]; d=(B[0]-A[0])*(C[1]-A[1])-(C[0]-A[0])*(B[1]-A[1])
        if abs(d)<1e-14: continue
        u=((q[0]-A[0])*(C[1]-A[1])-(C[0]-A[0])*(q[1]-A[1]))/d; v=((B[0]-A[0])*(q[1]-A[1])-(q[0]-A[0])*(B[1]-A[1]))/d
        if u>=-1e-6 and v>=-1e-6 and u+v<=1+1e-6: best=max(best,tri[t,0,2]+u*(tri[t,1,2]-tri[t,0,2])+v*(tri[t,2,2]-tri[t,0,2]))
    return best
for nm,iris,oc,ic,s in (('his right (picture left)',468,33,133,-1),('his left',473,263,362,1)):
    c=LM[iris]; z0=zat(c[0],c[1]); xs=np.arange(-26,27,2.0); out=[zat(c[0]+s*x/1000,c[1]) for x in xs]; ys=np.arange(-20,31,2.0); up=[zat(c[0],c[1]+y/1000) for y in ys]
    print('==',nm,'| pupil at x %.1f; the surface there z %.1f mm; inner corner at %.1f, outer at %.1f along (toward the ear +)'%(c[0]*1000,z0*1000,s*(LM[ic,0]-c[0])*1000,s*(LM[oc,0]-c[0])*1000))
    print(' level cut (toward the ear +): '+' '.join('%d:%.1f'%(x,(z-z0)*1000) for x,z in zip(xs,out)))
    print(' upright cut (up +):           '+' '.join('%d:%.1f'%(y,(z-z0)*1000) for y,z in zip(ys,up)))
    print(' against the pupil: outer corner %.1f, inner corner %.1f, nose root (landmark 168) %.1f, glabella (9) %.1f, brow over the pupil %.1f, cheek 20 mm under %.1f'%tuple((z-z0)*1000 for z in (zat(*LM[oc,:2]),zat(*LM[ic,:2]),zat(*LM[168,:2]),zat(*LM[9,:2]),max(up),up[0])))
