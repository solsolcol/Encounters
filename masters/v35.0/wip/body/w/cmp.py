import sys,time; sys.path.insert(0,'.'); import glb,view,inv,soft,numpy as np,cv2
A='/tmp/claude-0/s/917798009212/scratchpad/ag/body/tree/assets/'
def wear(M,w,j): N=dict(M); N['w']=w; N['j']=j; return N
def sheet(out,vers,by,poses,views,W=470,H=560,mode='paint'):
    rows=[]
    for take,t in poses:
        for vw in views:
            az,at,off,sp=vw; row=[]
            for nm,M in vers:
                im=view.shot(M,take,t,az,at,sp,off=off,by=by,W=W,H=H,mode=mode,tex=M['tex']); cv2.putText(im,f'{nm} {take[:14] if take else "as modelled"} {t} az{az}',(6,16),0,.45,(255,255,255),1,cv2.LINE_AA); row.append(im)
            rows.append(np.concatenate(row,1))
    n=len(rows); half=(n+1)//2; 
    if n>3: rows+= [np.zeros_like(rows[0])]*(half*2-n); im=np.concatenate([np.concatenate(rows[:half],0),np.full((half*H,10,3),255,np.uint8),np.concatenate(rows[half:],0)],1)
    else: im=np.concatenate(rows,0)
    cv2.imwrite(out,im,[1,92]); print(out,im.shape)
PITS=[(35,'LeftArm',(-.05,-.11,0),.42),(-35,'RightArm',(.05,-.11,0),.42)]
if __name__=='__main__':
    M=glb.load(A+'p53lilyh.glb'); N=glb.load(A+'p54lily.glb'); M['tex']=view.img_of(M); X,a=soft.points(M); D=soft.dense(M); z=soft.trunkzone(M,D,X); V=[('today',M)]
    for s in (.02,.03): t0=time.time(); w,j=soft.four(soft.smooth(D,X,a,z,s),M['joints']); print(s,time.time()-t0); V.append((f'{s*100:.0f}cm',wear(M,w,j)))
    sheet('c1.jpg',V,N,[('Talk_with_Right_Hand_Open',1.6)],PITS+[(20,'neck',(0,-.06,0),.36),(180,'Spine',(0,.02,0),.5)])
    np.save('lilyh_z.npy',z)
