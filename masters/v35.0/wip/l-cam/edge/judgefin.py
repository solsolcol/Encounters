# judgefin.py <out folder> <name>=<still>:<t1>,<t2>,<t3> ... : a folder for a blind judge: each pair's stills (as it is, and with the outline kept) X and Y by lot, whole and at their own size; the key one folder up
import sys,os,random,shutil,json,secrets
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam/s13/fin/'; O=sys.argv[1]; os.makedirs(O,exist_ok=True); r=random.Random(secrets.randbits(64)); A=sys.argv[2:]; r.shuffle(A); K={}
for n,a in enumerate(A,1):
    q,ts=a.split(':'); d='%s/%02d'%(O,n); os.makedirs(d,exist_ok=True); new=r.choice('XY'); K['%02d'%n]=dict(moment=q,new=new)
    for i,t in enumerate(ts.split(','),1):
        for w,side in ((1,'Y' if new=='X' else 'X'),(2,new)): shutil.copy('%s%s-%s-%d.png'%(S,q,t,w),'%s/%s%d.png'%(d,side,i))
json.dump(K,open(O.rstrip('/')+'-key.json','w'),indent=1); print(len(A),'pairs')
