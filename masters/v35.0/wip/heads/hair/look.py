# look.py <head.glb> <out.png> <x0> <x1> <y0> <y1> [yaw ...] : a piece of a head near, its shape and its paint
import sys,os,json,subprocess,numpy as np,cv2; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair'); from load import Head; from draw import raster,shade
glb=os.path.abspath(sys.argv[1]); D='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/dump5/'+os.path.basename(os.path.dirname(glb))+'-'+os.path.basename(glb)[:-4]+'/'; TD='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/tree/tools/face'
if not os.path.exists(D+'raw.json') or os.path.getmtime(glb)>os.path.getmtime(D+'raw.json'):
    os.makedirs(D,exist_ok=True); g=glb
    if b'"name":"fxd"' in open(glb,'rb').read(3000000): g=D+'open.glb'; subprocess.run(['node',TD+'/listpack.mjs',glb,g,'--open'],env={**os.environ,'ENC_DEPS':'/home/user/deps'},stdout=subprocess.DEVNULL,check=True)
    subprocess.run(['node','facedump.mjs',g,D],cwd='/home/user/deps',stdout=subprocess.DEVNULL,check=True); subprocess.run(['node',TD+'/faceraw.mjs',g,D],stdout=subprocess.DEVNULL,check=True)
h=Head('x',D); q=h.P['face']; V,N,U,T=q['pos'],q['nor'],q['uv'],q['ix'].astype(int);
if os.environ.get('BOTH'): b=h.P['body']; V,N,U,T=np.vstack([b['pos'],V]),np.vstack([b['nor'],N]),np.vstack([b['uv'],U]),np.vstack([b['ix'].astype(int),T+len(b['pos'])])
L=h.P['lid']['pos']; print('scale %.1f'%h.SC,'eyes y %.1f'%np.median(L[:,1]),'mouth',h.P['mouth']['pos'].min(0).round(1),h.P['mouth']['pos'].max(0).round(1),'face',V.min(0).round(0),V.max(0).round(0))
x0,x1,y0,y1=map(float,sys.argv[3:7]); K=min(40,900/(x1-x0)); R=[]
for yaw in [float(a) for a in sys.argv[7:]] or [0]:
    a=np.radians(yaw); Ry=np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]]).T; C=np.array([(x0+x1)/2,(y0+y1)/2,np.median(V[(V[:,0]>x0)&(V[:,0]<x1)&(V[:,1]>y0)&(V[:,1]<y1),2])]); v=(V-C)@Ry+C; n=N@Ry; k=(v[T][:,:,0].max(1)>x0)&(v[T][:,:,0].min(1)<x1)&(v[T][:,:,1].max(1)>y0)&(v[T][:,:,1].min(1)<y1); t=T[k]; Z,I,B=raster(v,t,K,x0,x1,y0,y1); R.append(np.hstack([shade(n,t,I,B,L=(-0.3,0.55,0.6)),shade(n,t,I,B,S=h.sheet,U=U,L=(-0.3,0.55,0.6))]))
im=np.vstack(R)
for gx in np.arange(np.ceil(x0/5)*5,x1,5): cv2.putText(im,'%d'%gx,(int((gx-x0)*K),12),0,0.4,(0,255,255),1); cv2.line(im,(int((gx-x0)*K),14),(int((gx-x0)*K),20),(0,255,255),1)
for gy in np.arange(np.ceil(y0/5)*5,y1,5): cv2.putText(im,'%d'%gy,(0,int((y1-gy)*K)),0,0.4,(0,255,255),1)
cv2.imwrite(sys.argv[2],im); print(im.shape)
