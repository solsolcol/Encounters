# the join tried: where the breath is quiet on both sides, a whole number of the faces' own frames out (28 of 1/30 s = 41,160 samples)
import numpy as np, subprocess, sys
from e import pcm, f0, SR, V
x=pcm(V+'ch55b7_d.mp3'); a,b=float(sys.argv[1]),float(sys.argv[1])+28/30; h=float(sys.argv[2]) if len(sys.argv)>2 else .006
A,B,H=round(a*SR),round(b*SR),round(h*SR); w=0.5-0.5*np.cos(np.pi*(np.arange(2*H)+.5)/(2*H)); y=np.concatenate([x[:A-H],x[A-H:A+H]*(1-w)+x[B-H:B+H]*w,x[B+H:]]); print('out',(B-A),'samples',round((B-A)/SR,5),'s; length',round(len(x)/SR,3),'->',round(len(y)/SR,3))
pk=np.abs(x).max(); st=np.abs(np.diff(y)); J=slice(A-3*H,A+3*H); near=np.r_[A-20*H:A-3*H]; print('largest step from one sample to the next at the join %.1f dB, in the two silences beside it %.1f and %.1f dB, in the whole line %.1f dB (over the peak)'%tuple(20*np.log10(q/pk+1e-9) for q in (st[J].max(),np.abs(np.diff(x[A-3*H-1:A+3*H])).max(),np.abs(np.diff(x[B-3*H-1:B+3*H])).max(),st.max())))
rms=lambda s:20*np.log10(np.sqrt((s*s).mean())/pk+1e-9); print('level either side of the join: %.1f and %.1f dB'%(rms(x[A-2*H:A]),rms(x[B:B+2*H])))
import json; T=[(u,)+f0(y,u) for u in np.arange(a-.16,a+.26,.01)]; print('pitch over the join:',' '.join('%.2f:%d'%(u,F) for u,F,c in T if c>.8))
sil=[u for u in np.arange(a-.12,a+.12,.005) if rms(y[int(u*SR):int((u+.005)*SR)])<-40]; print('the stop before "calling": %.0f ms (%.3f to %.3f)'%((sil[-1]+.005-sil[0])*1000,sil[0],sil[-1]+.005))
z=(np.clip(y,-1,1)*32767).astype('<i2').tobytes(); subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(SR),'-ac','1','-i','-','joined.wav'],input=z); np.save('y.npy',y)
