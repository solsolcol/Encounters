# sync.py <video>: from the finished file: the frame each knock's picture starts on against the moment its sound starts; the cut against the bell; the caption's first frame against his voice
import subprocess, sys, numpy as np
from scipy.signal import butter, sosfilt
f=sys.argv[1]; W,H=780,1688
def fr(a,n): r=subprocess.run(['ffmpeg','-v','error','-ss','%.4f'%(a/30-0.001),'-i',f,'-frames:v',str(n),'-vf','format=gray','-f','rawvideo','-'],capture_output=True).stdout; return np.frombuffer(r,np.uint8).reshape(-1,H,W).astype(int)
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','1','-ar','48000','-'],capture_output=True).stdout,np.float32); hp=sosfilt(butter(2,900,'high',fs=48000,output='sos'),a)
def onset(t0,t1,x=hp):
    e=np.array([np.abs(x[i:i+48]).max() for i in range(int(t0*48000),int(t1*48000),48)]); fl=e[:80].max(); k=next((k for k in range(80,len(e)) if e[k]>3*fl+0.004),None); return None if k is None else t0+k/1000
for n,k,lo in (('first knock',4.20,121),('second knock',5.90,172),('third knock',7.40,217)):
    v=fr(lo,14); m=[(np.abs(v[i]-v[i-1])[570:1120,120:590]>10).mean() for i in range(1,14)]; b=np.median(m[:4]); g=next(lo+1+i for i,x in enumerate(m) if x>1.5*b); s=onset(k-0.12,k+0.2); print('%s: picture from frame %d, sound from %.3f s = frame %d (%+.0f ms)'%(n,g,s,int(s*30+1e-6),(s-g/30)*1000))
v=fr(1420,8); print('cut: brightness of frames 1420 to 1427',v[:,190:1500].mean((1,2)).round(0).tolist()); e=[np.abs(a[int((47.40+k*.005)*48000):int((47.405+k*.005)*48000)]).max() for k in range(24)]; k=next(k for k in range(6,24) if e[k]>1.35*np.median(e[:6])); print("the bell from %.3f s, first black frame on screen at %.3f s (%+.0f ms)"%(47.40+k*.005,1424/30,(47.40+k*.005-1424/30)*1000))
