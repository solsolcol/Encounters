# beatget.py: BEAT's recordings of feelings (30 people, two a feeling, 60 pictures a second on Apple's own shapes; Liu et al. 2022, Apache-2.0), one at a time and unhurried, each kept as whole numbers at 30 a second
import json,time,os,subprocess,re,numpy as np
S=[s['rfilename'] for s in json.load(open('beat-list.json'))['siblings'] if s['rfilename'].endswith('.json')]; W=[]
for n in (103,81,73,95,65,87,111,1,104,82,74,96,66,88,112): W+=[s for s in S if re.search(r'/\d+_[a-z]+_0_%d_%d\.json$'%(n,n),s)]
B='https://huggingface.co/datasets/haiyangliu0/BEAT/resolve/main/'; t0=time.time(); k=0
for s in W:
    o='beat/'+s.split('/')[-1][:-5]+'.npz'
    if os.path.exists(o): continue
    for tr in range(6):
        r=subprocess.run(['curl','-sS','-L','-m','60','-o','beat/x.json','-w','%{http_code}',B+s],capture_output=True,text=True)
        if r.stdout.strip()=='200': break
        print('wait',r.stdout,s,flush=True); time.sleep(45*(tr+1))
    else: continue
    try: D=json.load(open('beat/x.json'))
    except Exception as e: print('bad',s,e,flush=True); continue
    A=np.array([f['weights'] for f in D['frames']],np.float32); np.savez_compressed(o,w=np.round(np.clip(A[::2],0,1)*255).astype(np.uint8),names=np.array(D['names'])); k+=1
    if k%20==0: print(k,'of',len(W),'%.0f s'%(time.time()-t0),flush=True)
    time.sleep(1.2)
print('DONE',k)
