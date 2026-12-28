"""sidev.py <out> <dir a> <dir b> <az> <full:near:take:t> ... : whole figures from one side, before | after"""
import sys; sys.path.insert(0,'.'); import glb,view,numpy as np,cv2,os
S='/tmp/claude-0/s/917798009212/scratchpad/ag/body/'; out,da,db,az=sys.argv[1:5]; row=[]
for q in sys.argv[5:]:
    k,by,take,t=q.split(':'); M=glb.load(S+'tree/assets/'+k+'.glb'); tx=view.img_of(M)
    for d in (da,db):
        f=S+d+'/'+by+'.glb'; N=glb.load(f if os.path.exists(f) else S+'tree/assets/'+by+'.glb'); im=view.shot(M,take,float(t),float(az),'whole',1.86,by=N,W=430,H=980,tex=tx,fov=20); cv2.putText(im,f'{by} {take[:16]} {t} {d.split("/")[-1]}',(6,18),0,.45,(255,255,255),1,cv2.LINE_AA); row.append(im)
cv2.imwrite(out,np.concatenate(row,1),[1,92])
