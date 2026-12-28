import sys, os, subprocess, numpy as np
from scipy.signal import butter, sosfilt, find_peaks
SR=48000; SOS=butter(2,250,'high',fs=SR,output='sos')
def dec(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,np.float32).astype(np.float64)
for p in sys.argv[1:]:
    x=sosfilt(SOS,dec(p)); h=240; m=len(x)//h; e=np.sqrt((x[:m*h].reshape(m,h)**2).mean(1)); L=20*np.log10(e+1e-7)
    base=np.percentile(L,30); d=L-np.maximum.reduce([np.roll(L,k) for k in (2,3,4,5,6)]); d[:7]=0
    pk,_=find_peaks(L,height=L.max()-22,distance=int(0.22/0.005)); out=[]
    for i in pk:
        j=i
        while j>0 and L[j-1]>base+4 and L[j-1]>L[i]-18 and i-j<16: j-=1
        out.append('%.3f/%.0f'%(j*0.005,L[i]))
    print('%-16s floor %.0f top %.0f | %s'%(os.path.basename(p),base,L.max(),' '.join(out)))
