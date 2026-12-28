import sys; from cmp import *
M=glb.load(A+'p53lilyh.glb'); N=glb.load(A+'p54lily.glb'); M['tex']=view.img_of(M); X,a=soft.points(M); D=soft.dense(M); z=soft.trunkzone(M,D,X); V=[('today',M)]
for s in (.012,.02,.03,.045):
    w,j=soft.four(soft.smooth(D,X,a,z,s,step=.0055 if s<.03 else .008),M['joints']); V.append((f'{s*100:.1f}cm',wear(M,w,j)))
sheet('c2.jpg',V,N,[('Talk_with_Right_Hand_Open',1.6)],[(-35,'RightArm',(.03,-.12,0),.24),(-5,'RightArm',(.03,-.12,0),.24),(-75,'RightArm',(.03,-.12,0),.24)],W=520,H=520)
