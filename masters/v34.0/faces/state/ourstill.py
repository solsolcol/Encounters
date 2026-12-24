import sys, json, numpy as np, cv2
sys.path.insert(0,'/home/user/Encounters/tools/face'); import facedraw as FD
J=json.load(open('ours.json')); N=J['names']; I={n:i for i,n in enumerate(N)}; best=(-1,)
for fn,q in J['films'].items():
    if 'cheryl' not in q['who']: continue
    z=q['who']['cheryl']; V=np.array(z['V']); T=np.array(z['TALK'])>0; s=V[:,I['worry']]+V[:,I['browUp']]+V[:,I['lidUp']]+0.6*V[:,I['jaw']]-2*V[:,I['blink']]; s[~T]=-9; k=int(s.argmax())
    if s[k]>best[0]: best=(float(s[k]),fn,k/30,V[k])
print(best[:3],{n:round(float(v),2) for n,v in zip(N,best[3])})
h=FD.Head('dump-cheryl'); f=h.P['face']; lx=f['m'][:,FD.MORPHS.index('lookX'),0]; k=np.abs(lx)>0.92*np.abs(lx).max(); e=f['pos'][k]*h.SC; C=np.array([e[:,0].mean(),e[:,1].mean()-0.028,e[:,2].mean()])
im,_=h.draw({n:float(x) for n,x in zip(N,best[3]) if abs(x)>1e-4},0,C,200,3.9,asp=1.25,mode='light',ss=2); im=(np.clip(im,0,1)*255).astype(np.uint8); print(im.shape); cv2.imwrite('look/our-peak.png',cv2.cvtColor(im,cv2.COLOR_RGB2BGR))
