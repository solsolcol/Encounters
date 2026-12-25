# judge3.py <out folder> <seed> <old:new:screen> ... : pairs by lot for a fresh judge, each picture whole at its own size: pairNN_X.jpg, pairNN_Y.jpg (and once turned about, a repeat, to prove the judge); the key apart
import sys,os,random,json,shutil
out,seed,*S=sys.argv[1:]; random.seed(int(seed)); shutil.rmtree(out,ignore_errors=True); os.makedirs(out); P=[]
for s in S:
    a,b,scr,only=(s.split(':')+[''])[:4]
    for f in sorted(os.listdir('s/'+a)):
        if not f.endswith('-0.jpg'): continue
        m=f[:-6]
        if only and m not in only.split(','): continue
        if os.path.exists('s/%s/%s'%(b,f)): P.append((scr,m,'s/%s/%s'%(a,f),'s/%s/%s'%(b,f)))
random.shuffle(P); K=[]
for i,(scr,m,o,n) in enumerate(P,1):
    new=random.choice('XY'); old='Y' if new=='X' else 'X'; shutil.copy(o,'%s/pair%02d_%s.jpg'%(out,i,old)); shutil.copy(n,'%s/pair%02d_%s.jpg'%(out,i,new)); K.append(dict(pair=i,screen=scr,moment=m,new=new))
json.dump(K,open(out+'.key.json','w'),indent=0); print(len(K),'pairs')
