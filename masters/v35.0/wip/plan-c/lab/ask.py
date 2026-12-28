import json,sys,time,os
# ask.py <lab> <name> <js> [out.jpg] [wait ms]
L,n,js=sys.argv[1:4]; o=sys.argv[4] if len(sys.argv)>4 else ''; w=int(sys.argv[5]) if len(sys.argv)>5 else 0
q={'js':js}
if o: q['out']=o
if w: q['wait']=w
open(f'{L}/in/{n}.tmp','w').write(json.dumps(q)); os.rename(f'{L}/in/{n}.tmp',f'{L}/in/{n}.json'); t=time.time()
while time.time()-t<100:
    if os.path.exists(f'{L}/out/{n}.txt'): print(n, open(f'{L}/out/{n}.txt').read()[:700]); os.remove(f'{L}/out/{n}.txt'); break
    time.sleep(0.3)
else: print(n,'still at it')
