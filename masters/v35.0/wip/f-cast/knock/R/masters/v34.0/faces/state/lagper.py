import numpy as np, subprocess, sys, warnings; warnings.filterwarnings('ignore')
import stats as Z; from scipy.signal import butter, sosfiltfilt
raw=subprocess.run(['ffmpeg','-v','error','-i','../vid/int10.m4a','-ac','1','-ar','16000','-f','s16le','-'],stdout=subprocess.PIPE).stdout; x=np.frombuffer(raw,np.int16).astype(np.float32)/32768; x=sosfiltfilt(butter(3,[300,3000],'band',fs=16000,output='sos'),x)
E=np.array([np.sqrt((x[int(i/100*16000):int(i/100*16000)+480]**2).mean()+1e-12) for i in range(int(len(x)/160)-4)]); DB=np.convolve(20*np.log10(E),np.ones(9)/9,'same')
C=[int(v) for v in sys.argv[1].split(',')]
for p in sys.argv[2:]:
    d=np.load(p); q=Z.load(p); c=Z.chans(q); f=q['fps']; g=Z.smooth(c['gap'],5); a=float(d['a']); o=[]
    for ms in range(-6000,6001,33):
        k=np.round((a+ms/1000+np.arange(len(g))/f)*100).astype(int); m=(k>=0)&(k<len(DB)); o.append((np.corrcoef(DB[k[m]],g[m])[0,1],ms))
    o=np.array(o); top=o[np.argsort(-o[:,0])[:1]][0]; print(q['name'].ljust(13),'own best %.2f at %d'%tuple(top),'|',' '.join('%d: %.2f'%(z,o[np.argmin(np.abs(o[:,1]-z)),0]) for z in C))
