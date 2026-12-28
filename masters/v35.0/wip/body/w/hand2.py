"""hand2.py <out> <W> <H> <span> full:near:take:t:az:el:joint ... : a hand near, today | new (each with its own near body's take)"""
import sys,os; sys.path.insert(0,'.'); import glb,view,numpy as np,cv2
S='/tmp/claude-0/s/917798009212/scratchpad/ag/body/'; out,W,H,sp=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),float(sys.argv[4]); C=[]; cols=int(os.environ.get('COLS','2')); NEW=os.environ.get('NEW','fin')
for q in sys.argv[5:]:
    k,by,t,tt,az,el,at=q.split(':'); r=[]
    for d in ('tree/assets',NEW):
        N=glb.load(S+d+'/'+by+'.glb'); p=S+d+'/'+k+'.glb'; M=glb.load(p if os.path.exists(p) else S+'fin/'+k+'.glb' if os.path.exists(S+'fin/'+k+'.glb') else S+'tree/assets/'+k+'.glb'); im=view.shot(M,t,float(tt),float(az),at,sp,el=float(el),by=N,W=W,H=H,fov=20,tex=view.img_of(M)); cv2.putText(im,f'{by} {t[:14]} {tt} az{az} '+('today' if d!=NEW else 'new'),(6,16),0,.45,(255,255,255),1,cv2.LINE_AA); r.append(im)
    C.append(np.concatenate(r+[np.full((H,6,3),255,np.uint8)],1))
while len(C)%cols: C.append(np.zeros_like(C[0]))
cv2.imwrite(out,np.concatenate([np.concatenate(C[i:i+cols],1) for i in range(0,len(C),cols)],0),[1,92])
