from draw import *
b=All('../tree/assets/pho.glb'); f=b.P['1']; p=f['pos']; top=p[p[:,1]>0.72]; print('head box',top.min(0),top.max(0),'mm',b.mm)
at=np.array([0,0.86,0.02]); 
for n,kw in (('front',dict(yaw=0)),('q',dict(yaw=40)),('side',dict(yaw=88)),('q2',dict(yaw=-40))):
    cv2.imwrite(n+'.png',see(b,at=at,half=(110,140),k=5,lit=False,**kw))
print(ls:=[len(b.P['1']['im']),b.P['1']['im'].shape])
