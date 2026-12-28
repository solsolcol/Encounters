# feel.py <out.png> <glb> [<glb> ...] : his eyes in a strong feeling, lit as the chip lights them (the file's own light, moved by its movements)
import sys,json,subprocess,os,numpy as np,cv2; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair'); from load import Head; from draw import raster,shade
B=lambda n,v:{n+'Left':v,n+'Right':v}; F={'anger':{**B('browDown',.9),**B('eyeSquint',.5),**B('noseSneer',.5),'jawOpen':.15},'uneasy':{**B('browInnerUp',.5),**B('browDown',.35),**B('eyeWide',.4)},'half shut':{'blink':.5}}
rows=[]
for glb in sys.argv[2:]:
    D='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/dump5/'+os.path.basename(os.path.dirname(os.path.abspath(glb)))+'-'+os.path.basename(glb)[:-4]+'/'; os.makedirs(D,exist_ok=True)
    subprocess.run(['node','facedump.mjs',os.path.abspath(glb),D],cwd='/home/user/deps',stdout=subprocess.DEVNULL); subprocess.run(['node','/tmp/claude-0/s/917798009212/scratchpad/ag/heads/tree/tools/face/faceraw.mjs',os.path.abspath(glb),D],stdout=subprocess.DEVNULL)
    h=Head('ryan',D); q=h.P['face']; V=q['pos']; T=q['ix'].astype(int); nor=q['nor']; g0=h.g('face_g0',3); names=h.X['pieces']['face']['names']; turn=h.X['pieces']['face']['turn']; r=[]
    for f,K in F.items():
        d=np.zeros_like(V); l=np.zeros_like(V)
        for n,v in K.items(): i=names.index(n); d+=h.g('face_t%d'%i,3)*v*h.SC; l+=h.g('face_n%d'%i,3)*v*turn.get(n,1)
        x=l+g0; x/=np.sqrt(np.maximum((x**2).sum(1,keepdims=True),0.04)); a=nor+x-g0; a/=np.linalg.norm(a,axis=1,keepdims=True)+1e-9
        for yaw,x0,x1 in ((0,-62,-14),(-50,-70,-22)):
            Q=V+d; NN=a
            if yaw: c=np.array([-36,726,60]); t=np.radians(yaw); R=np.array([[np.cos(t),0,np.sin(t)],[0,1,0],[-np.sin(t),0,np.cos(t)]]).T; Q=(Q-c)@R+c; NN=a@R; x0,x1=-60,-12
            k=(Q[T][:,:,1].max(1)>706)&(Q[T][:,:,1].min(1)<752)&(Q[T][:,:,0].max(1)>x0)&(Q[T][:,:,0].min(1)<x1); t_=T[k]; Z,I,Bb=raster(Q,t_,12,x0,x1,708,750); r.append(np.vstack([shade(NN,t_,I,Bb,L=(-0.5,0.6,0.6)),shade(NN,t_,I,Bb,S=h.sheet,U=q['uv'],L=(-0.5,0.6,0.6))]))
    rows.append(np.hstack(r))
o=np.vstack(rows); cv2.imwrite(sys.argv[1],o); print(o.shape)
