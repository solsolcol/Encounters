import sys,numpy as np; sys.path.insert(0,'.'); from view import *; from PIL import Image
D='raw'; M=dict(np.load(D+'/mesh.npz')); A=np.asarray(Image.open('w-p55cherylh/sheet-new.png').convert('RGB')).astype(np.float32)
v=view(M,70,10,(0.07,0.89,0.01),120,8); a=paint(M,v,A); S=v['S']; L=a@np.array([.299,.587,.114]); t=v['tri'].reshape(S,S); C=M['P'][M['T']].mean(1)
import cv2
hair=cv2.blur((L<74).astype(np.float32),(61,61))>0.93; m=(L>100)&hair&(t>=0); n,lb,st,ce=cv2.connectedComponentsWithStats(m.astype(np.uint8)); print(n-1,'bright spots inside dark hair')
for i in range(1,n):
    x,y,w,h,ar=st[i]; cx,cy=ce[i].astype(int); tt=np.unique(t[y:y+h,x:x+w][lb[y:y+h,x:x+w]==i]); print('at pixel',cx,cy,'size',w,h,'triangles',tt[:6],'place',C[tt[0]].round(3),'colour',a[lb==i].mean(0).round(),'uv',(M['UV'][M['T'][tt[0]]]*2048).round(1).tolist(),'area mm2',round(float(np.linalg.norm(np.cross(M['P'][M['T'][tt[0],1]]-M['P'][M['T'][tt[0],0]],M['P'][M['T'][tt[0],2]]-M['P'][M['T'][tt[0],0]]))*830*830/2),2))
Image.fromarray(a.astype(np.uint8)).save('sp.png')
