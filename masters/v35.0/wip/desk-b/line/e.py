import subprocess, numpy as np, sys
V='/home/user/Encounters/masters/v33.0/voices/raw/'; SR=44100
def pcm(p,sr=SR): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
def f0(x,t,sr=SR,lo=120,hi=500,w=0.035):
    i=int((t-w/2)*sr); s=x[max(0,i):i+int(w*sr)]; s=s-s.mean()
    if len(s)<int(w*sr)*0.9 or np.sqrt((s*s).mean())<1e-3: return 0,0
    s=s*np.hanning(len(s)); r=np.correlate(s,s,'full')[len(s)-1:]; W=np.hanning(len(s)); q=np.correlate(W,W,'full')[len(s)-1:]; r=r/np.maximum(q,1e-3*q[0]); a,b=int(sr/hi),int(sr/lo); k=a+np.argmax(r[a:b]); return sr/k, r[k]/r[0]
if __name__=='__main__':
    t=sys.argv[1]; a,b=float(sys.argv[2]),float(sys.argv[3]); x=pcm(V+f'ch55b7_{t}.mp3'); pk=np.abs(x).max(); out=[]
    for u in np.arange(a,b,0.01):
        s=x[int(u*SR):int((u+0.01)*SR)]; e=20*np.log10(np.sqrt((s*s).mean())/pk+1e-9); z=((s[1:]*s[:-1])<0).sum()/0.01; F,c=f0(x,u+0.005); out.append('%.2f %5.1f z%4d %s'%(u,e,z,'%3d %.2f'%(F,c) if c>0.6 else '  -'))
    n=(len(out)+2)//3
    for i in range(n): print('   |   '.join(out[j] for j in range(i,len(out),n)))
