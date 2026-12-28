import subprocess,sys,cv2,numpy as np,os
H='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/'; W=dict(ryan='p54ryanhf',lily='p53lilyhf',rose='p54rosehf',benny='p54bennyhf',jason='p54jasonhf',meiling='p54meilinghf',desmond='p53desmondhf',mala='p4malahf',ravi='p4ravihf')
def one(a):
    w,s=a; f=H+('final3/' if w=='ryan' else 'final/')+W[w]+'.glb'; o=H+'pic/ey-%s%s.png'%(w,s); subprocess.run([sys.executable,H+'scratch/eye.py',w,f,o,s,'0,0'],check=True,capture_output=True); return o
from concurrent.futures import ThreadPoolExecutor
one(('ryan','-1'))
for w in W:
    if not os.path.exists(H+'scratch/eye/'+w+'.pos'): one((w,'-1'))
with ThreadPoolExecutor(2) as ex: L=list(ex.map(one,[(w,s) for w in W for s in ('-1','1')]))
R=[cv2.resize(cv2.imread(p),(600,360),interpolation=cv2.INTER_AREA) for p in L]
cv2.imwrite(H+'pic/eyes18.png',np.vstack([np.hstack(R[i:i+4]) for i in range(0,16,4)]+[np.hstack(R[16:18]+[np.zeros_like(R[0])]*2)]))
