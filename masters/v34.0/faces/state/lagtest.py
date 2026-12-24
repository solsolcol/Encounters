import numpy as np, subprocess, sys, warnings; warnings.filterwarnings('ignore')
import stats as Z, table as TB; from scipy.signal import butter, sosfiltfilt
raw=subprocess.run(['ffmpeg','-v','error','-i','../vid/int10.m4a','-ac','1','-ar','16000','-f','s16le','-'],stdout=subprocess.PIPE).stdout; x=np.frombuffer(raw,np.int16).astype(np.float32)/32768; x=sosfiltfilt(butter(3,[200,3500],'band',fs=16000,output='sos'),x); print('sound',round(len(x)/16000,1),'s')
for p in sys.argv[1:]:
    d=np.load(p); a=float(d['a']); q=Z.load(p); c=Z.chans(q); f=q['fps']; n=len(q['yaw']); g=Z.smooth(c['gap'],5); best=[]
    for ms in range(-1500,1501,33):
        t0=a+ms/1000; e=[]
        for i in range(n): k=int((t0+i/f)*16000); w=x[max(0,k-400):k+400]; e.append(np.sqrt((w**2).mean()+1e-12) if len(w) else 1e-6)
        db=np.convolve(20*np.log10(np.array(e)),np.ones(3)/3,'same'); best.append((np.corrcoef(db,g)[0,1],ms))
    best.sort(reverse=True); print(q['name'].ljust(14),'best',[(round(float(r),2),m) for r,m in best[:3]],'at 0:',round(float([r for r,m in best if abs(m)<=17][0]),2))
