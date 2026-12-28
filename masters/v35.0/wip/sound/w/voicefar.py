import sys,subprocess,numpy as np
from scipy.signal import csd,welch,correlate
def rd(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar','48000','-'],capture_output=True).stdout; return np.frombuffer(r,np.float32)
rec=rd(sys.argv[1]); raw=rd(sys.argv[2]); at=float(sys.argv[3]); a=int((at-1.2)*48000); seg=rec[a:a+len(raw)+int(3*48000)]
c=correlate(seg,raw,mode='valid',method='fft'); i=int(np.argmax(np.abs(c))); x=seg[i:i+len(raw)]; print('found at %.3f s'%(at-1.2+i/48000))
f,Pxy=csd(raw,x,48000,nperseg=1024); f,Pxx=welch(raw,48000,nperseg=1024); f,Pyy=welch(x,48000,nperseg=1024); H=np.abs(Pxy)/Pxx; coh=np.abs(Pxy)**2/(Pxx*Pyy)
for lo,hi in ((100,250),(250,500),(500,1000),(1000,2000),(2000,4000),(4000,7000),(7000,12000)):
    m=(f>=lo)&(f<hi); print('%5d-%5d Hz  %6.1f dB   alike %.2f'%(lo,hi,20*np.log10((H[m]*Pxx[m]).sum()/Pxx[m].sum()+1e-9),(coh[m]*Pxx[m]).sum()/Pxx[m].sum()))
