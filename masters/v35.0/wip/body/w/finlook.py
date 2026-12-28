import sys; sys.path.insert(0,'.'); import glb,view,numpy as np,cv2
S='/tmp/claude-0/s/917798009212/scratchpad/ag/body/'; which=sys.argv[1]; rows=[]
P=[('p53lilyh','p54lily','Talk_with_Right_Hand_Open'),('p53desmondh','p53desmond','Stand_and_Chat'),('p53pimh','p53pim','Stand_and_Chat'),('p54ryanh','p54ryan','Stand_and_Chat'),('p54jasonh','p54jason','Talk_with_Hands_Open'),('p54bennyh','p54benny','Talk_with_Hands_Open'),('p54roseh','p54rose','Talk_with_Right_Hand_Open'),('p54meilingh','p54meiling','Talk_with_Right_Hand_Open')]
for k,by,t in P:
    N=glb.load(S+'fin2/'+by+'.glb'); M=glb.load(S+'fin2/'+(k if which!='near' else by)+'.glb'); tx=view.img_of(M); r=[]
    if which in ('collar','near'): L=[(az,16,'neck',(0,-.02,0),.27) for az in (-55,0,55,180)]
    else: L=[(60,-8,'LeftForeArm',(0,.07,0),.3),(-60,-8,'RightForeArm',(0,.07,0),.3),(150,-8,'LeftForeArm',(0,.07,0),.3),(-150,-8,'RightForeArm',(0,.07,0),.3)]
    for az,el,at,off,sp in L: r.append(view.shot(M,t,2.0,az,at,sp,off=off,el=el,by=N,W=560,H=420,fov=14,tex=tx))
    im=np.concatenate(r,1); cv2.putText(im,k if which!='near' else by,(6,18),0,.55,(255,255,255),1,cv2.LINE_AA); rows.append(im)
cv2.imwrite(which+'1.jpg',np.concatenate(rows[:4],0),[1,90]); cv2.imwrite(which+'2.jpg',np.concatenate(rows[4:],0),[1,90])
