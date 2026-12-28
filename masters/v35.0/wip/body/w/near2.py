"""near2.py <out> <W> <H> key:by:take:t:az:el:at:ox,oy,oz:span ... : today | cloth2 | <dir of T> side by side, very near"""
import sys,os; sys.path.insert(0,'.'); import glb,view,numpy as np,cv2
S='/tmp/claude-0/s/917798009212/scratchpad/ag/body/'; out,W,H=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); D=os.environ.get('T','tree/assets,cloth2,t1').split(','); rows=[]
for q in sys.argv[4:]:
    k,by,t,tt,az,el,at,off,sp=q.split(':'); N=glb.load(S+'arms2/'+by+'.glb'); r=[]
    for d in D:
        M=glb.load(S+d+'/'+k+'.glb'); im=view.shot(M,t,float(tt),float(az),at,float(sp),off=[float(x) for x in off.split(',')],el=float(el),by=N,W=W,H=H,fov=14,tex=view.img_of(M)); cv2.putText(im,f'{k} {az} {d}',(6,18),0,.5,(255,255,255),1,cv2.LINE_AA); r.append(im)
    rows.append(np.concatenate(r,1))
cv2.imwrite(out,np.concatenate(rows,0),[1,92])
