# ask.py <lab> <json> : one request to the small page, its answer
import sys, json, time, os
L='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/bridge/'+sys.argv[1]
n='%d'%(time.time()*1000); open(L+'/in/.t','w').write(sys.argv[2]); os.rename(L+'/in/.t', L+'/in/'+n+'.json')
T=float(sys.argv[3]) if len(sys.argv)>3 else 120; t0=time.time()
while time.time()-t0<T:
    p=L+'/out/'+n+'.txt'
    if os.path.exists(p): time.sleep(0.05); print(open(p).read()[:1500]); break
    time.sleep(0.1)
else: print('no answer in', T)
