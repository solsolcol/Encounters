# two.py <out.png> <x0> <x1> <y0> <y1> <yaw,...> <file.glb> ... : files side by side, whole body pieces, the same place seen the same way (their own millimetres by the head bone's height)
import sys,os,json,subprocess,numpy as np,cv2; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair'); from draw import raster,shade; TD='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/tree/tools/face'
def get(glb):
    glb=os.path.abspath(glb); D='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/dump5/'+os.path.basename(os.path.dirname(glb))+'-'+os.path.basename(glb)[:-4]+'/'
    if not os.path.exists(D+'raw.json') or os.path.getmtime(glb)>os.path.getmtime(D+'raw.json'):
        os.makedirs(D,exist_ok=True); g=glb
        if b'"name":"fxd"' in open(glb,'rb').read(3000000): g=D+'open.glb'; subprocess.run(['node',TD+'/listpack.mjs',glb,g,'--open'],env={**os.environ,'ENC_DEPS':'/home/user/deps'},stdout=subprocess.DEVNULL,check=True)
        subprocess.run(['node','facedump.mjs',g,D],cwd='/home/user/deps',stdout=subprocess.DEVNULL,check=True); subprocess.run(['node',TD+'/faceraw.mjs',g,D],stdout=subprocess.DEVNULL,check=True)
    X=json.load(open(D+'raw.json')); raw=open(D+'raw.bin','rb').read(); SC=json.load(open(D+'index.json'))['scale']*1000; g=lambda k,c: (lambda t,o,n: np.frombuffer(raw,np.float32 if t=='f' else np.uint32,n,o).reshape(-1,c).copy())(*X['arrays'][k]); V=[];N=[];U=[];T=[];o=0
    for p in ('body','face'):
        if p+'_pos' in X['arrays']: v=g(p+'_pos',3)*SC; V.append(v); N.append(g(p+'_nor',3)); U.append(g(p+'_uv',2)); T.append(g(p+'_ix',3).astype(int)+o); o+=len(v)
    return np.vstack(V),np.vstack(N),np.vstack(U),np.vstack(T),cv2.imdecode(np.frombuffer(open(D+'sheet.img','rb').read(),np.uint8),1),SC
if __name__=='__main__':
    x0,x1,y0,y1=map(float,sys.argv[2:6]); K=min(40,760/(x1-x0)); R=[]
    for yaw in [float(a) for a in sys.argv[6].split(',')]:
        r=[]
        for f in sys.argv[7:]:
            V,N,U,T,S,SC=get(f); a=np.radians(yaw); Ry=np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]]).T; C=np.array([(x0+x1)/2,(y0+y1)/2,40.0]); v=(V-C)@Ry+C; n=N@Ry; n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9; k=(v[T][:,:,0].max(1)>x0)&(v[T][:,:,0].min(1)<x1)&(v[T][:,:,1].max(1)>y0)&(v[T][:,:,1].min(1)<y1)&(v[T][:,:,2].max(1)>-150); t=T[k]; Z,I,B=raster(v,t,K,x0,x1,y0,y1); r.append(shade(n,t,I,B,S=S,U=U,L=(-0.3,0.55,0.6)))
            if os.environ.get('SHAPE'): r.append(shade(n,t,I,B,L=(-0.3,0.55,0.6)))
        R.append(np.hstack(r))
    cv2.imwrite(sys.argv[1],np.vstack(R)); print(np.vstack(R).shape,'scales')
