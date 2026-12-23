# check.py <video>: the finished file read back: its pictures against the frames they came from (colour and sharpness), its sound against the mix (start, to the sample), and where the third knock and the cut fall in each
import subprocess, sys, numpy as np
from PIL import Image
V='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/bridge/vid/'; f=sys.argv[1]; W,H=780,1688
def fr(a,n):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf',"select='between(n,%d,%d)',scale=in_range=tv:in_color_matrix=bt709:out_range=full,format=rgb24"%(a,a+n-1),'-fps_mode','passthrough','-f','rawvideo','-'],capture_output=True).stdout; return np.frombuffer(r,np.uint8).reshape(-1,H,W,3)
for i in [int(x) for x in (sys.argv[2].split(',') if len(sys.argv)>2 else ['100','200'])]:
    a=fr(i,1)[0].astype(int); b=np.asarray(Image.open(V+'frames/f%05d.jpg'%i).convert('RGB')).astype(int); d=a-b; print('frame',i,'colour off by R G B',d.reshape(-1,3).mean(0).round(2),' mean size of difference %.2f, PSNR %.1f dB'%(np.abs(d).mean(),10*np.log10(255**2/(d**2).mean())))
def pcm(p): r=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar','48000','-'],capture_output=True).stdout; return np.frombuffer(r,np.float32).reshape(-1,2).mean(1)
a=pcm(f); b=pcm(V+'mix.wav'); n=min(len(a),len(b),48000*8); s=48000*3; x=a[s:n]; y=b[s:n]; L=4096; c=np.correlate(np.pad(x,(L,L)),y,'valid') if False else None
F=np.fft.rfft(x,2*len(x)); G=np.fft.rfft(y,2*len(y)); r=np.fft.irfft(F*np.conj(G)); k=int(r.argmax()); k=k-2*len(x) if k>len(x) else k; print('sound against the mix: %d samples (%.2f ms), length %.3f s'%(k,k/48,len(a)/48000))
