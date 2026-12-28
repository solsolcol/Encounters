import subprocess,numpy as np
from scipy.signal import butter,sosfilt
S='/tmp/claude-0/s/917798009212/scratchpad/ag/sound/'
def rd(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar','48000','-'],capture_output=True).stdout; return np.frombuffer(r,np.float32).reshape(-1,2)
a,b=rd(S+'OUT/opening-before.mp3'),rd(S+'OUT/opening-after.mp3'); print('%.2f %.2f s, peaks %.2f %.2f dBFS'%(len(a)/48000,len(b)/48000,20*np.log10(np.abs(a).max()),20*np.log10(np.abs(b).max())))
sos=butter(2,150,'hp',fs=48000,output='sos'); f=lambda x: sosfilt(sos,sosfilt(sos,x,axis=0),axis=0); A,B=f(a),f(b); m=min(len(A),len(B))//48000
lv=lambda X,s:10*np.log10((X[s*48000:(s+1)*48000]**2).mean()+1e-12)
print(' '.join('%d:%.0f/%.0f'%(s,lv(A,s),lv(B,s)) for s in range(m)))
