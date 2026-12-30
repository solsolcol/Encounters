import subprocess,numpy as np,sys
S='/tmp/claude-0/s/917798009212/scratchpad/ag/sound/'
def rd(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar','48000','-'],capture_output=True).stdout; return np.frombuffer(r,np.float32).reshape(-1,2)
def env(x,h=480): n=len(x)//h; return np.sqrt((x[:n*h]**2).reshape(n,-1).mean(1)+1e-12)
a,b=rd(S+'OUT/opening-before.mp3'),rd(S+'w/last/intro-phone.flac')
# the voices and the music are the same in both: line them up by the first line's envelope
ea,eb=np.log(env(a)+1e-4)[:1500],np.log(env(b)+1e-4); best=max(((np.corrcoef(ea[300:1300],eb[300+l:1300+l])[0,1],l) for l in range(-250,250)),key=lambda q:q[0]); l=best[1]; print('alike %.3f, the second begins %.2f s later'%(best[0],l/100))
if l>0: b=b[l*480:]
else: a=a[-l*480:]
n=int(87.5*48000); a,b=a[:n],b[:n]; print(len(a)/48000,len(b)/48000,'peaks %.2f %.2f dBFS'%(20*np.log10(np.abs(a).max()),20*np.log10(np.abs(b).max())))
for x,nm in ((b,'opening-after'),):
    p=subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','2','-ar','48000','-i','-','-map_metadata','-1','-c:a','libmp3lame','-b:a','192k','-ar','44100',S+'OUT/'+nm+'.mp3'],input=x.astype(np.float32).tobytes()); assert p.returncode==0
from scipy.signal import butter,sosfilt
sos=butter(2,150,'hp',fs=48000,output='sos'); f=lambda x: sosfilt(sos,sosfilt(sos,x,axis=0),axis=0)
A,B=f(a),f(b); m=min(len(A),len(B))//48000
print('second by second through a phone (before/after):',' '.join('%d:%.0f/%.0f'%(s,10*np.log10((A[s*48000:(s+1)*48000]**2).mean()+1e-12),10*np.log10((B[s*48000:(s+1)*48000]**2).mean()+1e-12)) for s in range(m)))
