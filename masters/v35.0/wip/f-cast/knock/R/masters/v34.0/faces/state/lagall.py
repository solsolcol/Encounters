import numpy as np, subprocess, sys, warnings; warnings.filterwarnings('ignore')
import stats as Z; from scipy.signal import butter, sosfiltfilt
raw=subprocess.run(['ffmpeg','-v','error','-i','../vid/int10.m4a','-ac','1','-ar','16000','-f','s16le','-'],stdout=subprocess.PIPE).stdout; x=np.frombuffer(raw,np.int16).astype(np.float32)/32768; x=sosfiltfilt(butter(3,[200,3500],'band',fs=16000,output='sos'),x)
E=np.array([np.sqrt((x[int(i/100*16000):int(i/100*16000)+480]**2).mean()+1e-12) for i in range(int(len(x)/160)-4)]); DB=np.convolve(20*np.log10(E),np.ones(5)/5,'same'); G=[]
for p in sys.argv[1:]:
    d=np.load(p); q=Z.load(p); c=Z.chans(q); f=q['fps']; g=Z.smooth(c['gap'],5); v=np.abs(np.gradient(g)); G.append((float(d['a']),f,g,q['name']))
R=[]
for ms in range(-12000,12001,33):
    s=w=0
    for a,f,g,nm in G:
        k=np.round((a+ms/1000+np.arange(len(g))/f)*100).astype(int); m=(k>=0)&(k<len(DB))
        if m.sum()<60: continue
        s+=np.corrcoef(DB[k[m]],g[m])[0,1]*m.sum(); w+=m.sum()
    R.append((s/w,ms))
R=np.array(R); o=np.argsort(-R[:,0])[:6]; print('best offsets (r, ms):',[(round(R[i,0],3),int(R[i,1])) for i in o]); print('spread of r over all offsets: mean %.3f sd %.3f'%(R[:,0].mean(),R[:,0].std()))
