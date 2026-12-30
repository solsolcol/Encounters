# a sheet of spectrograms with their loudness under them, to see what a take holds (a session has no ears)
import sys, os, subprocess
import numpy as np, cv2
from scipy.signal import stft
SR=24000
def dec(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(r,np.float32).astype(np.float64)
def panel(p,W=1800,H=300):
    x=dec(p); n=len(x); hop=max(1,n//W); f,t,Z=stft(x,SR,nperseg=512,noverlap=512-min(256,max(32,hop)),boundary=None)
    S=20*np.log10(np.abs(Z)+1e-7); top=S.max(); S=np.clip((S-(top-70))/70,0,1)
    # log frequency 80 Hz to 12 kHz
    fr=np.geomspace(80,11800,H); idx=np.searchsorted(f,fr).clip(0,len(f)-1); I=S[idx][::-1]
    I=cv2.resize((I*255).astype(np.uint8),(W,H),interpolation=cv2.INTER_AREA); I=cv2.applyColorMap(I,cv2.COLORMAP_INFERNO)
    k=int(0.02*SR); m=len(x)//k; e=20*np.log10(np.sqrt((x[:m*k].reshape(m,k)**2).mean(1))+1e-7) if m else np.zeros(1)
    E=np.full((70,W,3),24,np.uint8); pts=[(int(i*W/len(e)),int(69-np.clip((v+80)/80,0,1)*68)) for i,v in enumerate(e)]
    for a,b in zip(pts,pts[1:]): cv2.line(E,a,b,(90,220,120),1,cv2.LINE_AA)
    L=n/SR
    for s in range(0,int(L)+1,5):
        X=int(s/L*W); cv2.line(E,(X,0),(X,6),(200,200,200),1); cv2.putText(E,str(s),(X+2,16),cv2.FONT_HERSHEY_SIMPLEX,0.38,(200,200,200),1,cv2.LINE_AA)
    B=np.full((22,W,3),40,np.uint8); cv2.putText(B,'%s  %.2f s'%(os.path.basename(p),L),(6,16),cv2.FONT_HERSHEY_SIMPLEX,0.5,(255,255,255),1,cv2.LINE_AA)
    return np.vstack([B,I,E])
out,cols=sys.argv[1],int(sys.argv[2]); P=[panel(p) for p in sys.argv[3:]]
while len(P)%cols: P.append(np.zeros_like(P[0]))
rows=[np.hstack(P[i:i+cols]) for i in range(0,len(P),cols)]; cv2.imwrite(out,np.vstack(rows)); print(out,np.vstack(rows).shape)
