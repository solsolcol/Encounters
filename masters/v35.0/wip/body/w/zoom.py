import sys; sys.path.insert(0,'.'); import glb,view,numpy as np,cv2
S='/tmp/claude-0/s/917798009212/scratchpad/ag/body/'
def z(out,items,W=560,H=520,cols=2):
    C=[]
    for k,by,t,tt,az,el,at,off,sp in items:
        M0=glb.load(S+'tree/assets/'+k+'.glb'); M1=glb.load(S+'cloth/'+k+'.glb'); N=glb.load(S+'arms2/'+by+'.glb'); r=[view.shot(m,t,tt,az,at,sp,off=off,el=el,by=N,W=W,H=H,tex=view.img_of(m)) for m in (M0,M1)]; im=np.concatenate(r+[np.full((H,6,3),255,np.uint8)],1); cv2.putText(im,f'{k} {t} {tt} az{az} today | new',(6,16),0,.45,(255,255,255),1,cv2.LINE_AA); C.append(im)
    while len(C)%cols: C.append(np.zeros_like(C[0]))
    cv2.imwrite(out,np.concatenate([np.concatenate(C[i:i+cols],1) for i in range(0,len(C),cols)],0),[1,92])
if __name__=='__main__':
    T='Talk_with_Hands_Open'
    z('z1.jpg',[('p54jasonh','p54jason',T,1.6,50,0,'LeftForeArm',(0,.06,0),.26),('p54jason','p54jason',T,1.6,50,0,'LeftForeArm',(0,.06,0),.26),('p54jasonh','p54jason',T,1.6,-50,0,'RightForeArm',(0,.06,0),.26),('p54bennyh','p54benny','Hands_Pockets',1.6,10,15,'neck',(0,-.06,0.03),.22),('p53desmondh','p54desmond','Hands_Pockets',1.6,20,15,'neck',(0,-.04,0.03),.22),('p54ryanh','p54ryan','Stand_and_Chat',1.6,60,-5,'LeftForeArm',(0,.08,0),.24)])
