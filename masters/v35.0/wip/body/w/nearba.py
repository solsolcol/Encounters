import sys; sys.path.insert(0,'.'); import glb,view,numpy as np,cv2
S='/tmp/claude-0/s/917798009212/scratchpad/ag/body/'
rows=[]
for k,t in [('p54meiling','Talk_with_Right_Hand_Open'),('p53desmond','Stand_and_Chat'),('p54ryan','Stand_and_Chat'),('p54benny','Talk_with_Hands_Open'),('p54lily','Talk_with_Right_Hand_Open'),('p54rose','Talk_with_Right_Hand_Open'),('p54jason','Talk_with_Hands_Open'),('p53pim','Stand_and_Chat')]:
    M0=glb.load(S+'tree/assets/'+k+'.glb'); M1=glb.load(S+'cloth/'+k+'.glb'); N=glb.load(S+'arms2/'+k+'.glb'); a,b=view.img_of(M0),view.img_of(M1); r=[]
    for az,el,at,off,sp in ((20,14,'neck',(0,-.05,0),.36),(50,0,'LeftArm',(-.02,-.12,0),.44),(-50,0,'RightArm',(.02,-.12,0),.44)):
        for m,x in ((M0,a),(M1,b)): r.append(view.shot(m,t,1.6,az,at,sp,off=off,el=el,by=N,W=400,H=400,tex=x))
    im=np.concatenate(r,1); cv2.putText(im,k+' (near body) today | new',(6,16),0,.45,(255,255,255),1,cv2.LINE_AA); rows.append(im)
cv2.imwrite('nearba.jpg',np.concatenate(rows,0),[1,90])
