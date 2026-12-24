# accents2.py : the shots that carry their own sound (hill3.mp4): is the jaw on the voice (the clock's check), and do head and brows move on its loud peaks?
import numpy as np, subprocess, sys, warnings; warnings.filterwarnings('ignore')
import stats as Z, table as TB; from scipy.signal import find_peaks, butter, sosfiltfilt
raw=subprocess.run(['ffmpeg','-v','error','-i','../vid/hill3.mp4','-vn','-ac','1','-ar','16000','-f','s16le','-'],stdout=subprocess.PIPE).stdout; x=np.frombuffer(raw,np.int16).astype(np.float32)/32768; x=sosfiltfilt(butter(3,[200,3500],'band',fs=16000,output='sos'),x)
E=np.array([np.sqrt((x[int(i/100*16000):int(i/100*16000)+480]**2).mean()+1e-12) for i in range(int(len(x)/160)-4)]); DB=np.convolve(20*np.log10(E),np.ones(7)/7,'same'); G=[]
for p in sys.argv[1:]:
    d=np.load(p); q=Z.load(p); c=Z.chans(q); f=q['fps']; ok=q['ok']; g=Z.smooth(c['gap'],5); a=float(d['a']); G.append((a,f,g,ok,q,c))
R=[]
for ms in range(-1500,1501,33):
    s=w=0
    for a,f,g,ok,_,_ in G: k=np.round((a+ms/1000+np.arange(len(g))/f)*100).astype(int); m=ok&(k<len(DB)); s+=np.corrcoef(DB[k[m]],g[m])[0,1]*m.sum(); w+=m.sum()
    R.append((s/w,ms))
R.sort(reverse=True); print('jaw against loudness: best',[(round(float(a),2),b) for a,b in R[:4]],'at 0',round(float([a for a,b in R if abs(b)<17][0]),2))
