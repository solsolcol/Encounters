import sys; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/lens/w'); from simsight import *
F=[W+'was/C@eyes53/phone/04-eyes--1.jpg',W+'was/D@eyes53/phone/04-eyes--1.jpg',W+'was/C@eyes53/desk/04-eyes--1.jpg']
def crop(f):
    im=cv2.imread(f); H=im.shape[0]; return im[int(H*0.112):int(H*0.876)] if im.shape[1]<im.shape[0] else im[int(H*0.112):int(H*0.885)]
def one(f,kP,kC,kR,t,O,h):
    q,vL,G=run(crop(f),kP,kC,kR,t=t,O=O,pr=2 if im_is_phone(f) else 1); return cv2.resize(q,None,fx=h/q.shape[0],fy=h/q.shape[0],interpolation=cv2.INTER_AREA)
im_is_phone=lambda f:'phone' in f
O={'g0':0.30,'c0':0.12,'c1':1.35,'des':0.80,'t0':0.55,'cd':0.18,'p0':0.18,'p1':1.45,'n1':0.34,'n2':0.10,'f1':0.8,'f2':1.9}
rows=[np.hstack([one(f,*k,t,O,700) for f in F]) for k,t in (((0,0,0),3),((0.55,0.5,0),3),((0.3,0.5,0.45),21))]
w=min(r.shape[1] for r in rows); cv2.imwrite(W+'sim2.jpg',np.vstack([r[:,:w] for r in rows]),[1,93]); print(w)
