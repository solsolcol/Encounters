# levels of a sound file as a phone plays it (two 150 Hz high-passes), full band, loudest 50 ms, first sound, length
import subprocess, sys, os
import numpy as np
from scipy.signal import butter, sosfilt
SR=48000; SOS=butter(2,150,'high',fs=SR,output='sos')
def dec(p, ch=2):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac',str(ch),'-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(r,np.float32).reshape(-1,ch).astype(np.float64)
db=lambda v:20*np.log10(np.sqrt(v)+1e-12)
def read(p):
    x=dec(p); y=sosfilt(SOS,sosfilt(SOS,x,axis=0),axis=0); m=(y**2).mean(1); f=(x**2).mean(1)
    k=2400; c=np.cumsum(np.concatenate([[0],m])); n=max(1,len(m)-k); e=(c[k:k+n]-c[:n])/k if len(m)>k else np.array([m.mean()])
    q=np.array([db(m[i:i+SR].mean()) for i in range(0,max(1,len(m)-SR//2),SR)])
    loud=db(e.max()); at=int(np.argmax(e))/SR; on=int(np.argmax(e>e.max()*10**(-2.0)))/SR
    return dict(secs=len(x)/SR, full=db(f.mean()), phone=db(m.mean()), loud=loud, at=at, on=on, peak=20*np.log10(np.abs(x).max()+1e-12), swing=float(q.max()-q.min()) if len(q)>2 else 0)
if __name__=='__main__':
    print('%-22s %6s %6s %6s %6s %6s %6s %6s %6s'%('file','secs','peak','full','phone','loud50','at','on','swing'))
    for p in sys.argv[1:]:
        r=read(p); print('%-22s %6.2f %6.1f %6.1f %6.1f %6.1f %6.2f %6.2f %6.1f'%(os.path.basename(p)[:22],r['secs'],r['peak'],r['full'],r['phone'],r['loud'],r['at'],r['on'],r['swing']))
