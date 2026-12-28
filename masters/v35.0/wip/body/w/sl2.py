import sys; sys.path.insert(0,'.'); import glb,inv,view,slice as sl,numpy as np,cv2
S='/tmp/claude-0/s/917798009212/scratchpad/ag/body/'; rows=[]
for k,t,tt,b in (('p53desmond','Idle_3',3.7,'RightHand'),('p53pim','Idle_3',4.6,'RightHand'),('p53desmond','Stand_and_Chat',3.7,'LeftHand')):
    row=[]
    for d in ('tree/assets/','fin/'):
        M=glb.load(S+d+k+'.glb'); B,G=glb.pose(M,t,tt); X=glb.skin(M,B); J=M['joints']; col=sl.vcol(M); l,f=view.frame(G,M)
        for dy in (.02,-.04,-.09): a=G[J.index(b)][:3,3]; c=a+np.array([0,dy,0]); im=sl.pic(M,X,np.array([0,1.,0]),c[1],c,l,-f,.26,col=col,W=430,H=430); cv2.putText(im,f'{k[3:]} {t[:10]} {dy*100:.0f}cm '+('today' if d[0]=='t' else 'new'),(6,16),0,.42,(0,0,0),1,cv2.LINE_AA); row.append(im)
    rows.append(np.concatenate(row,1))
cv2.imwrite('sl2.png',np.concatenate(rows,0))
