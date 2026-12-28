import sys,subprocess,numpy as np
from scipy.signal import butter,sosfilt
def rd(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar','48000','-'],capture_output=True).stdout; return np.frombuffer(r,np.float32).reshape(-1,2)
sos=butter(2,150,'hp',fs=48000,output='sos'); f=lambda x: sosfilt(sos,sosfilt(sos,x,axis=0),axis=0)
a,b=f(rd(sys.argv[1])),f(rd(sys.argv[2]))
def env(x,h=480): n=len(x)//h; return np.sqrt((x[:n*h]**2).reshape(n,-1).mean(1)+1e-12)
ea,eb=np.log(env(a)+1e-5),np.log(env(b)+1e-5); best=(-9,0)
for lag in range(-100,600):
    x=ea[max(0,lag):]; y=eb[max(0,-lag):]; n=min(len(x),len(y)); 
    if n<500: continue
    c=np.corrcoef(x[:n],y[:n])[0,1]
    if c>best[0]: best=(c,lag)
lag=best[1]*480; print('alike %.3f, the first is %.2f s ahead'%(best[0],best[1]/100)); A=a[max(0,lag):]; B=b[max(0,-lag):]; n=min(len(A),len(B)); db=lambda x:10*np.log10((x**2).mean()+1e-12)
row=[]; 
for s in range(0,n//48000): row.append((s,db(A[s*48000:(s+1)*48000]),db(B[s*48000:(s+1)*48000])))
d=np.array([r[1]-r[2] for r in row]); print('second by second, first less second: median %.1f dB, tenth %.1f, ninetieth %.1f'%(np.median(d),np.percentile(d,10),np.percentile(d,90))); print(' '.join('%d:%.0f/%.0f'%r for r in row))
